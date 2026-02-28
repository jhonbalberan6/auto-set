import { useState, useEffect, useCallback } from "react";
import { Analytics } from "@vercel/analytics/react";
import TopNavbar from "./components/TopNavbar";
import BottomNav from "./components/BottomNav";
import Dashboard from "./components/Dashboard";
import GoalSelection from "./components/GoalSelection";
import WarmupView from "./components/WarmupView";
import ActiveSetView from "./components/ActiveSetView";
import RestTimer from "./components/RestTimer";
import SummaryView from "./components/SummaryView";
import {
  GOALS,
  calculateNextSet,
  shouldEndSession,
} from "./engine/coachLogic";

const VIEWS = {
  DASHBOARD: "dashboard",
  GOAL: "goal",
  WARMUP: "warmup",
  ACTIVE_SET: "active-set",
  REST: "rest",
  SUMMARY: "summary",
};

const INITIAL_STATE = {
  exerciseId: null,
  exerciseName: null,
  goalId: null,
  setNum: 1,
  firstSetReps: 0,
  targetReps: "MAX",
  currentReps: 0,
  currentRir: 1,
  currentForm: 3,
  restEndTime: null,
  restNextTarget: null,
  restMsg: null,
  sessionStartTime: null,
  totalReps: 0,
  formScores: [],
};

let audioCtx = null;
let wakeLock = null;

function unlockAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  const buffer = audioCtx.createBuffer(1, 1, 22050);
  const source = audioCtx.createBufferSource();
  source.buffer = buffer;
  source.connect(audioCtx.destination);
  source.start(0);
}

function playBeep() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.type = "sine";
    osc.frequency.setValueAtTime(800, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + 0.5);
    osc.stop(audioCtx.currentTime + 0.5);
  } catch (e) {
    console.warn("Audio play failed", e);
  }
}

async function requestWakeLock() {
  try {
    if ("wakeLock" in navigator) {
      wakeLock = await navigator.wakeLock.request("screen");
    }
  } catch (err) {
    // ignore
  }
}

function releaseWakeLock() {
  if (wakeLock !== null) {
    wakeLock.release().then(() => {
      wakeLock = null;
    });
  }
}

function formatDuration(ms) {
  const secs = Math.floor(ms / 1000);
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}m ${s}s`;
}

export default function App() {
  const [view, setView] = useState(VIEWS.DASHBOARD);
  const [state, setState] = useState(INITIAL_STATE);
  const [restDisplay, setRestDisplay] = useState("0:00");
  const [restComplete, setRestComplete] = useState(false);
  const [showNextSetBtn, setShowNextSetBtn] = useState(false);

  // Timer tick
  useEffect(() => {
    if (view !== VIEWS.REST || !state.restEndTime) return;

    const tick = () => {
      const remainingMs = state.restEndTime - Date.now();
      const remainingSecs = Math.ceil(remainingMs / 1000);

      if (remainingSecs <= 0) {
        setRestDisplay("0:00");
        setRestComplete(true);
        setShowNextSetBtn(true);
        releaseWakeLock();
        playBeep();
      } else {
        const m = Math.floor(remainingSecs / 60);
        const s = remainingSecs % 60;
        setRestDisplay(`${m}:${s.toString().padStart(2, "0")}`);
      }
    };

    tick();
    const interval = setInterval(tick, 200);
    return () => clearInterval(interval);
  }, [view, state.restEndTime]);

  // Wake lock: re-request when tab becomes visible
  useEffect(() => {
    const handler = () => {
      if (document.visibilityState === "visible" && wakeLock === null && view === VIEWS.REST) {
        requestWakeLock();
      }
    };
    document.addEventListener("visibilitychange", handler);
    return () => document.removeEventListener("visibilitychange", handler);
  }, [view]);

  // Persist and restore state
  useEffect(() => {
    const saved = sessionStorage.getItem("cleanRepsState");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setState(parsed);
        setView(parsed.view || VIEWS.DASHBOARD);
        if (parsed.view === VIEWS.REST && parsed.restEndTime) {
          setRestComplete(false);
          setShowNextSetBtn(false);
          requestWakeLock();
        }
      } catch (e) {
        // ignore
      }
    }
  }, []);

  const saveState = useCallback((stateToSave, nextView) => {
    const toSave = { ...stateToSave, view: nextView ?? view };
    sessionStorage.setItem("cleanRepsState", JSON.stringify(toSave));
  }, [view]);

  const switchView = useCallback(
    (v, stateOverride) => {
      const toSave = stateOverride ?? state;
      setView(v);
      saveState(toSave, v);
      window.scrollTo(0, 0);
    },
    [state, saveState]
  );

  const resetApp = useCallback(() => {
    sessionStorage.removeItem("cleanRepsState");
    releaseWakeLock();
    setState(INITIAL_STATE);
    setView(VIEWS.DASHBOARD);
    setRestDisplay("0:00");
    setRestComplete(false);
    setShowNextSetBtn(false);
  }, []);

  const selectExercise = useCallback(
    (id, name) => {
      const next = { ...state, exerciseId: id, exerciseName: name };
      setState(next);
      switchView(VIEWS.GOAL, next);
    },
    [state, switchView]
  );

  const selectGoal = useCallback(
    (id) => {
      const next = { ...state, goalId: id };
      setState(next);
      switchView(VIEWS.WARMUP, next);
    },
    [state, switchView]
  );

  const startWorkout = useCallback(() => {
    const next = {
      ...state,
      setNum: 1,
      targetReps: "MAX",
      currentReps: 0,
      currentRir: 1,
      currentForm: 3,
      sessionStartTime: Date.now(),
      totalReps: 0,
      formScores: [],
    };
    setState(next);
    unlockAudioContext();
    switchView(VIEWS.ACTIVE_SET, next);
  }, [state, switchView]);

  const adj = useCallback(
    (field, amount) => {
      setState((prev) => {
        const next = { ...prev };
        if (field === "reps") {
          next.currentReps = Math.max(0, prev.currentReps + amount);
        } else if (field === "rir") {
          next.currentRir = Math.max(0, Math.min(10, prev.currentRir + amount));
        } else if (field === "form") {
          next.currentForm = Math.max(1, Math.min(5, prev.currentForm + amount));
        }
        sessionStorage.setItem("cleanRepsState", JSON.stringify({ ...next, view }));
        return next;
      });
    },
    [view]
  );

  const submitSet = useCallback(() => {
    const goalConfig = GOALS[state.goalId];
    const repsDone = state.currentReps;

    let next = { ...state };
    if (state.setNum === 1) next.firstSetReps = repsDone;
    next.totalReps += repsDone;
    next.formScores = [...next.formScores, state.currentForm];

    const endCheck = shouldEndSession(
      { ...next, currentReps: repsDone },
      goalConfig
    );
    if (endCheck.end) {
      const avgForm =
        next.formScores.length > 0
          ? next.formScores.reduce((a, b) => a + b, 0) / next.formScores.length
          : 0;
      const duration = next.sessionStartTime
        ? formatDuration(Date.now() - next.sessionStartTime)
        : "0:00";
      setState({
        ...next,
        summaryReason: endCheck.reason,
        summaryDetails: endCheck.details,
        summaryVolume: next.totalReps,
        summarySets: next.setNum,
        summaryForm: avgForm.toFixed(1),
        summaryDuration: duration,
      });
      switchView(VIEWS.SUMMARY);
      return;
    }

    const result = calculateNextSet(
      repsDone,
      state.currentRir,
      state.currentForm,
      goalConfig
    );
    next.restNextTarget = result.nextTarget;
    next.restMsg = result.msg;
    next.restEndTime = Date.now() + result.restSec * 1000;
    setState(next);
    saveState(next, null);

    setRestDisplay("0:00");
    setRestComplete(false);
    setShowNextSetBtn(false);
    requestWakeLock();
    switchView(VIEWS.REST);
  }, [state, saveState, switchView]);

  const adjustTimer = useCallback((seconds) => {
    setState((prev) => {
      if (!prev.restEndTime) return prev;
      return { ...prev, restEndTime: prev.restEndTime + seconds * 1000 };
    });
  }, []);

  const skipTimer = useCallback(() => {
    setState((prev) => {
      if (!prev.restEndTime) return prev;
      return { ...prev, restEndTime: Date.now() };
    });
  }, []);

  const startNextSet = useCallback(() => {
    setState((prev) => {
      const next = {
        ...prev,
        setNum: prev.setNum + 1,
        targetReps: prev.restNextTarget,
        currentReps: prev.restNextTarget,
        currentRir: 1,
        currentForm: 3,
        restEndTime: null,
        restNextTarget: null,
        restMsg: null,
      };
      setRestComplete(false);
      setShowNextSetBtn(false);
      switchView(VIEWS.ACTIVE_SET, next);
      return next;
    });
  }, [switchView]);

  const bottomNavView = view === VIEWS.DASHBOARD ? "dashboard" : view;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans touch-manipulation select-none antialiased pt-[60px] pb-[85px]">
      <TopNavbar onReset={resetApp} />

      <main className="max-w-[600px] mx-auto px-4">
        {view === VIEWS.DASHBOARD && (
          <Dashboard onSelectExercise={selectExercise} />
        )}

        {view === VIEWS.GOAL && (
          <GoalSelection
            exerciseName={state.exerciseName}
            onBack={() => switchView(VIEWS.DASHBOARD)}
            onSelectGoal={selectGoal}
          />
        )}

        {view === VIEWS.WARMUP && (
          <WarmupView onStartWorkout={startWorkout} />
        )}

        {view === VIEWS.ACTIVE_SET && (
          <ActiveSetView
            setNum={state.setNum}
            targetReps={state.targetReps}
            reps={state.currentReps}
            rir={state.currentRir}
            form={state.currentForm}
            onAdjReps={(d) => adj("reps", d)}
            onAdjRir={(d) => adj("rir", d)}
            onAdjForm={(d) => adj("form", d)}
            onSubmitSet={submitSet}
          />
        )}

        {view === VIEWS.REST && (
          <RestTimer
            displayTime={restDisplay}
            isComplete={restComplete}
            onAdjustTimer={adjustTimer}
            onSkip={skipTimer}
            onStartNextSet={startNextSet}
            analysisText={state.restMsg}
            nextTarget={
              state.restNextTarget != null
                ? `${state.restNextTarget} Reps`
                : "--"
            }
            showNextSetButton={showNextSetBtn}
          />
        )}

        {view === VIEWS.SUMMARY && (
          <SummaryView
            reason={state.summaryReason}
            details={state.summaryDetails}
            totalReps={state.summaryVolume}
            setsDone={state.summarySets}
            avgForm={state.summaryForm}
            duration={state.summaryDuration}
            onFinish={resetApp}
          />
        )}
      </main>

      <BottomNav activeView={bottomNavView} onNavigate={switchView} />
      <Analytics />
    </div>
  );
}
