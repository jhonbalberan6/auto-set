/**
 * Clean Reps - Coaching Engine
 * Math and logic for rest times, target reps, and session flow.
 */

export const GOALS = {
  strength: {
    name: "Strength & Power",
    rest_multiplier: 1.2,
    fatigue_threshold: 0.8,
    description: "High quality reps, longer rests, avoid failure.",
  },
  hypertrophy: {
    name: "Muscle Growth (Volume)",
    rest_multiplier: 1.0,
    fatigue_threshold: 0.6,
    description: "Push hard, accumulate maximum total reps.",
  },
  recovery: {
    name: "Active Recovery",
    rest_multiplier: 1.5,
    fatigue_threshold: 0.9,
    description: "Light flow, stop well before fatigue.",
  },
};

export const RIR_LABELS = {
  0: "0 left. Absolute failure.",
  1: "Maybe 1 more if forced.",
  2: "Could definitely do 2 more.",
  3: "Had 3+ left. Felt solid.",
  4: "4+ left. Barely broke a sweat.",
};

export const FORM_LABELS = {
  1: "Swinging wildly, total breakdown.",
  2: "Very sloppy, using momentum.",
  3: "Strict, but noticeably slower.",
  4: "Clean and controlled.",
  5: "Effortless and explosive.",
};

/**
 * Calculate next set parameters (rest time, target reps, coach message)
 * based on reps done, RIR, form quality, and goal config.
 */
export function calculateNextSet(reps, rir, form, goalConfig) {
  let baseRest = 0;
  let nextReps = reps;
  let message = "";

  if (form <= 2) {
    baseRest = 180;
    nextReps = Math.max(1, reps - 2);
    message =
      "Form broke down. Taking a longer breather to reset your nervous system for the next set.";
  } else if (rir === 0) {
    baseRest = 210;
    nextReps = Math.max(1, reps - 1);
    message =
      "Absolute failure achieved. Great intensity, but dropping a rep to maintain safety and form.";
  } else if (form === 3) {
    baseRest = 150;
    nextReps = Math.max(1, reps - 1);
    message =
      "Fatigue is setting in. Let's drop a rep to keep the movement pattern strict.";
  } else if (form === 4 || rir === 1) {
    baseRest = 120;
    nextReps = reps;
    message =
      "Perfect sweet spot. Effort and recovery are balanced. Repeat this exact set.";
  } else {
    baseRest = 90;
    nextReps = reps + 1;
    message =
      "Looking strong and moving fast. Let's push the volume slightly on this next one.";
  }

  let finalRest = Math.floor(baseRest * goalConfig.rest_multiplier);
  finalRest = Math.min(finalRest, 300);

  return { restSec: finalRest, nextTarget: nextReps, msg: message };
}

/**
 * Check if session should end (performance drop, form degradation, or max sets).
 */
export function shouldEndSession(state, goalConfig) {
  const { setNum, firstSetReps, currentForm, currentReps } = state;

  if (setNum >= 10) {
    return {
      end: true,
      reason: "Maximum Sets Reached",
      details:
        "Capping the workout at 10 sets to prevent extreme systemic fatigue. Great volume session.",
    };
  }

  if (currentForm <= 1 && setNum >= 3) {
    return {
      end: true,
      reason: "Form Degradation Detected",
      details:
        "Your stabilizers are heavily fatigued. Ending session early to prevent joint strain and enforce quality reps.",
    };
  }

  if (setNum >= 3 && firstSetReps > 0) {
    const fatigueRatio = currentReps / firstSetReps;
    let performanceDrop = false;

    if (firstSetReps < 5) {
      performanceDrop = firstSetReps - currentReps >= 2;
    } else {
      performanceDrop = fatigueRatio < goalConfig.fatigue_threshold;
    }

    if (performanceDrop) {
      return {
        end: true,
        reason: "Target Volume Reached",
        details:
          "You've hit the optimal fatigue drop-off point for your chosen goal. Additional sets will yield diminishing returns and require excessive recovery.",
      };
    }
  }

  return { end: false };
}
