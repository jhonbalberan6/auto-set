import { CheckCircle } from "lucide-react";

export default function SummaryView({
  reason,
  details,
  totalReps,
  setsDone,
  avgForm,
  duration,
  onFinish,
}) {
  return (
    <section className="pt-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="text-center mb-6">
        <CheckCircle
          size={64}
          className="text-emerald-600 mx-auto"
          strokeWidth={1.5}
        />
        <h2 className="mt-2 mb-1 text-black font-bold text-xl tracking-tight">
          Workout Complete
        </h2>
        <p className="text-gray-500">{reason}</p>
      </div>

      <div className="bg-emerald-50 border border-emerald-200 rounded-r-lg border-l-4 border-l-emerald-600 p-4 mb-6">
        <p className="font-medium text-emerald-900 mb-0">{details}</p>
      </div>

      <span className="text-xs uppercase tracking-wider font-bold text-gray-500 block mb-2">
        Session Analytics
      </span>
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-gray-100 rounded-xl p-4 text-center border border-gray-200">
          <div className="text-xs uppercase tracking-wider font-bold text-gray-500">
            Total Reps
          </div>
          <div className="text-2xl font-extrabold text-blue-600">{totalReps}</div>
        </div>
        <div className="bg-gray-100 rounded-xl p-4 text-center border border-gray-200">
          <div className="text-xs uppercase tracking-wider font-bold text-gray-500">
            Sets Done
          </div>
          <div className="text-2xl font-extrabold text-blue-600">{setsDone}</div>
        </div>
        <div className="bg-gray-100 rounded-xl p-4 text-center border border-gray-200">
          <div className="text-xs uppercase tracking-wider font-bold text-gray-500">
            Avg Form (1-5)
          </div>
          <div className="text-2xl font-extrabold text-blue-600">{avgForm}</div>
        </div>
        <div className="bg-gray-100 rounded-xl p-4 text-center border border-gray-200">
          <div className="text-xs uppercase tracking-wider font-bold text-gray-500">
            Duration
          </div>
          <div className="text-2xl font-extrabold text-blue-600">{duration}</div>
        </div>
      </div>

      <button
        onClick={onFinish}
        className="w-full py-4 bg-transparent text-black font-bold text-lg border-2 border-black rounded-xl touch-manipulation active:scale-[0.98] transition-transform"
      >
        Finish Session
      </button>
    </section>
  );
}
