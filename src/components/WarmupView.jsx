import { Flame, Info } from "lucide-react";

export default function WarmupView({ onStartWorkout }) {
  return (
    <section className="animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="text-center mb-6 pt-4">
        <div className="w-20 h-20 rounded-full bg-gray-100 inline-flex items-center justify-center mb-4">
          <Flame size={40} className="text-amber-500" />
        </div>
        <h2 className="text-black font-bold text-xl tracking-tight mb-1">
          Establish Baseline
        </h2>
        <p className="text-gray-500 px-4">
          Do 1-2 easy sets of 2-3 reps to warm up your joints.
        </p>
      </div>

      <div className="bg-blue-50 border-2 border-blue-600 rounded-xl p-4 mb-6 flex gap-3">
        <Info size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
        <div>
          <h6 className="font-bold text-blue-700 mb-1">The First Set</h6>
          <p className="text-gray-600 text-sm leading-relaxed mb-0">
            Perform as many clean reps as possible. Stop exactly when your form
            begins to break down. This dictates the rest of your session.
          </p>
        </div>
      </div>

      <button
        onClick={onStartWorkout}
        className="w-full py-4 bg-black text-white rounded-xl font-bold text-lg touch-manipulation active:scale-[0.98] transition-transform"
      >
        Start First Set
      </button>
    </section>
  );
}
