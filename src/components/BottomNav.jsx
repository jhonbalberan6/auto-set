import { Home, History, User } from "lucide-react";

export default function BottomNav({ activeView, onNavigate }) {
  const navItems = [
    { id: "dashboard", icon: Home, label: "Workout" },
    { id: "history", icon: History, label: "History" },
    { id: "profile", icon: User, label: "Profile" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-[65px] bg-white border-t border-gray-200 flex justify-around items-center z-[1000] pb-[env(safe-area-inset-bottom)]">
      {navItems.map(({ id, icon: Icon, label }) => {
        const isActive = activeView === id || activeView?.startsWith(id);
        return (
          <button
            key={id}
            onClick={() => id === "dashboard" && onNavigate("dashboard")}
            className={`flex flex-col items-center gap-0.5 text-xs font-medium touch-manipulation transition-colors ${
              isActive ? "text-blue-600" : "text-gray-500"
            } ${id !== "dashboard" ? "cursor-not-allowed opacity-70" : ""}`}
            disabled={id !== "dashboard"}
          >
            <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
