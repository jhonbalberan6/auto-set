import { ChevronLeft, ChevronRight } from "lucide-react";
import { GOALS } from "../engine/coachLogic";

export default function GoalSelection({
  exerciseName,
  onBack,
  onSelectGoal,
}) {
  return (
    <section className="animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="flex items-center gap-2 mb-1">
        <button
          onClick={onBack}
          className="p-0 text-gray-500 touch-manipulation active:opacity-70"
          aria-label="Back"
        >
          <ChevronLeft size={24} />
        </button>
        <span className="text-xs uppercase tracking-wider font-bold text-gray-500">
          {exerciseName}
        </span>
      </div>
      <h2 className="text-black font-bold text-xl mb-1 tracking-tight">
        Session Goal
      </h2>
      <p className="text-gray-500 mb-6">
        The coach will adjust rest times and target reps based on this selection.
      </p>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        {Object.entries(GOALS).map(([id, data]) => (
          <button
            key={id}
            onClick={() => onSelectGoal(id)}
            className="w-full px-4 py-5 flex items-center justify-between border-b border-gray-200 last:border-b-0 text-left touch-manipulation active:bg-gray-50 transition-colors"
          >
            <div>
              <h5 className="font-bold text-black mb-1">{data.name}</h5>
              <small className="text-gray-500 font-medium block leading-tight">
                {data.description}
              </small>
            </div>
            <ChevronRight size={20} className="text-gray-400 flex-shrink-0" />
          </button>
        ))}
      </div>
    </section>
  );
}
