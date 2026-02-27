import { RotateCcw } from "lucide-react";

export default function TopNavbar({ onReset }) {
  return (
    <nav className="fixed top-0 left-0 right-0 h-[60px] bg-white border-b border-gray-200 flex items-center justify-between px-4 z-[1000]">
      <div className="flex items-center gap-2 font-extrabold text-lg tracking-tight text-black">
        <span className="text-blue-600">AutoSet</span>
      </div>
      <button
        onClick={onReset}
        className="flex items-center gap-2 px-3 py-1.5 text-sm font-bold text-gray-500 bg-gray-100 border border-gray-200 rounded-full touch-manipulation active:scale-[0.98]"
      >
        <RotateCcw size={16} />
        Reset
      </button>
    </nav>
  );
}
