import { ChevronRight, ArrowUpCircle, Lock } from "lucide-react";

const EXERCISES = [
  { id: "pullups", name: "Pull-Ups", subtitle: "Back & Biceps", available: true },
  { id: "pushups", name: "Push-Ups", subtitle: "Coming Soon", available: false },
  { id: "squats", name: "Squats", subtitle: "Coming Soon", available: false },
];

export default function Dashboard({ onSelectExercise }) {
  return (
    <section className="animate-in fade-in slide-in-from-bottom-2 duration-300">
      <h2 className="text-black font-bold text-xl mb-1 tracking-tight">
        Select Exercise
      </h2>
      <p className="text-gray-500 mb-6">Choose your movement to begin smart coaching.</p>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden mb-6">
        {EXERCISES.map((exercise) => (
          <button
            key={exercise.id}
            onClick={() => exercise.available && onSelectExercise(exercise.id, exercise.name)}
            disabled={!exercise.available}
            className={`w-full px-4 py-5 flex items-center justify-between border-b border-gray-200 last:border-b-0 touch-manipulation transition-colors ${
              exercise.available
                ? "active:bg-gray-50 cursor-pointer"
                : "opacity-50 cursor-not-allowed"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  exercise.available ? "bg-blue-600 text-white" : "bg-gray-400 text-white"
                }`}
              >
                <ArrowUpCircle size={20} />
              </div>
              <div className="text-left">
                <h5 className="font-bold text-black mb-0">{exercise.name}</h5>
                <small className="text-gray-500 font-medium">{exercise.subtitle}</small>
              </div>
            </div>
            {exercise.available ? (
              <ChevronRight size={20} className="text-gray-400" />
            ) : (
              <Lock size={18} className="text-gray-400" />
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
