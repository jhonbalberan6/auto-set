import { Minus, Plus, HelpCircle } from "lucide-react";
import { RIR_LABELS, FORM_LABELS } from "../engine/coachLogic";

function Stepper({ value, onDecrease, onIncrease }) {
  return (
    <div className="flex items-center bg-gray-100 rounded-lg p-1">
      <button
        onClick={onDecrease}
        className="w-11 h-11 rounded-md border-0 bg-white text-black text-2xl font-medium flex items-center justify-center shadow-sm touch-manipulation active:bg-gray-200 transition-colors"
      >
        <Minus size={20} strokeWidth={3} />
      </button>
      <span className="w-12 text-center font-extrabold text-xl tabular-nums">
        {value}
      </span>
      <button
        onClick={onIncrease}
        className="w-11 h-11 rounded-md border-0 bg-white text-black text-2xl font-medium flex items-center justify-center shadow-sm touch-manipulation active:bg-gray-200 transition-colors"
      >
        <Plus size={20} strokeWidth={3} />
      </button>
    </div>
  );
}

export default function ActiveSetView({
  setNum,
  targetReps,
  reps,
  rir,
  form,
  onAdjReps,
  onAdjRir,
  onAdjForm,
  onSubmitSet,
}) {
  return (
    <section className="animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="flex justify-between items-end mb-6">
        <div>
          <span className="text-xs uppercase tracking-wider font-bold text-gray-500 block">
            Current Set
          </span>
          <h1 className="text-3xl font-extrabold text-blue-600 mb-0 tracking-tight">
            Set {setNum}
          </h1>
        </div>
        <div className="text-right">
          <span className="text-xs uppercase tracking-wider font-bold text-gray-500 block">
            Target
          </span>
          <h3 className="text-xl font-bold text-black mb-0">{targetReps}</h3>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden mb-6">
        <div className="flex flex-col p-4 border-b border-gray-200">
          <div className="flex justify-between items-center mb-2">
            <span className="font-bold text-lg">Reps Completed</span>
            <Stepper
              value={reps}
              onDecrease={() => onAdjReps(-1)}
              onIncrease={() => onAdjReps(1)}
            />
          </div>
        </div>

        <div className="flex flex-col p-4 border-b border-gray-200">
          <div className="flex justify-between items-center mb-2">
            <span className="font-bold text-lg flex items-center gap-1">
              Reps in Reserve
              <HelpCircle size={16} className="text-gray-400 inline" />
            </span>
            <Stepper
              value={rir}
              onDecrease={() => onAdjRir(-1)}
              onIncrease={() => onAdjRir(1)}
            />
          </div>
          <p className="text-sm text-gray-500 font-medium mt-2">
            {RIR_LABELS[Math.min(4, rir)] ?? RIR_LABELS[4]}
          </p>
        </div>

        <div className="flex flex-col p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="font-bold text-lg">Form Quality</span>
            <Stepper
              value={form}
              onDecrease={() => onAdjForm(-1)}
              onIncrease={() => onAdjForm(1)}
            />
          </div>
          <p className="text-sm text-gray-500 font-medium mt-2">
            {FORM_LABELS[form]}
          </p>
        </div>
      </div>

      <button
        onClick={onSubmitSet}
        className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold text-lg flex items-center justify-center gap-2 touch-manipulation active:scale-[0.98] transition-transform"
      >
        Log Set & Rest
        <span className="text-xl">⏱</span>
      </button>
    </section>
  );
}
