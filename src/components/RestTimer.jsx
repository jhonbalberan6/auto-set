import { Timer, Bot } from "lucide-react";

export default function RestTimer({
  displayTime,
  isComplete,
  onAdjustTimer,
  onSkip,
  onStartNextSet,
  analysisText,
  nextTarget,
  showNextSetButton,
}) {
  return (
    <section className="text-center pt-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <span className="text-xs uppercase tracking-wider font-bold text-gray-500 block">
        Recovery
      </span>
      <div
        className={`text-6xl font-extrabold tabular-nums tracking-tight my-6 leading-none ${
          isComplete ? "text-emerald-600" : "text-black"
        }`}
      >
        {displayTime}
      </div>

      {!showNextSetButton && (
        <div className="flex justify-center gap-2 mb-6">
          <button
            onClick={() => onAdjustTimer(-30)}
            className="px-6 py-2 rounded-full font-bold border-2 border-gray-300 text-gray-700 touch-manipulation active:bg-gray-100"
          >
            -30s
          </button>
          <button
            onClick={onSkip}
            className="px-6 py-2 rounded-full font-bold bg-gray-100 border border-gray-200 text-black touch-manipulation active:bg-gray-200"
          >
            Skip
          </button>
          <button
            onClick={() => onAdjustTimer(30)}
            className="px-6 py-2 rounded-full font-bold border-2 border-gray-300 text-gray-700 touch-manipulation active:bg-gray-100"
          >
            +30s
          </button>
        </div>
      )}

      <div className="text-left mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Bot size={24} className="text-blue-600" />
          <span className="font-bold text-black">Coach Analysis</span>
        </div>
        <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-lg p-4 text-blue-900 font-medium">
          {analysisText}
        </div>
      </div>

      <div className="bg-white rounded-2xl border-2 border-emerald-600 p-4 mb-6 text-left">
        <span className="text-xs uppercase tracking-wider font-bold text-emerald-600 block">
          Next Target
        </span>
        <h2 className="text-2xl font-extrabold text-black mb-0">
          {nextTarget ?? "--"}
        </h2>
      </div>

      {showNextSetButton && (
        <button
          onClick={onStartNextSet}
          className="w-full py-4 bg-black text-white rounded-xl font-bold text-lg touch-manipulation active:scale-[0.98] transition-transform"
        >
          Begin Next Set
        </button>
      )}
    </section>
  );
}
