import { FiMapPin, FiTarget, FiSquare } from "react-icons/fi";

export type DrawingMode = "WALL" | "START" | "END";

interface DrawingModeProps {
  currentMode: DrawingMode;
  onModeChange: (mode: DrawingMode) => void;
  isDisabled: boolean;
}

export function DrawingMode({ currentMode, onModeChange, isDisabled }: DrawingModeProps) {
  const modes: { mode: DrawingMode; icon: React.ReactNode; label: string; color: string }[] = [
    {
      mode: "WALL",
      icon: <FiSquare size={16} />,
      label: "Wall",
      color: "bg-gray-600 hover:bg-gray-700"
    },
    {
      mode: "START",
      icon: <FiMapPin size={16} />,
      label: "Start",
      color: "bg-green-600 hover:bg-green-700"
    },
    {
      mode: "END",
      icon: <FiTarget size={16} />,
      label: "End",
      color: "bg-red-600 hover:bg-red-700"
    }
  ];

  return (
    <div className="flex gap-1">
      {modes.map(({ mode, icon, label, color }) => (
        <button
          key={mode}
          onClick={() => onModeChange(mode)}
          disabled={isDisabled}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
            currentMode === mode
              ? "ring-2 ring-blue-400 " + color
              : "bg-gray-700 hover:bg-gray-600"
          } disabled:opacity-50 disabled:cursor-not-allowed text-white`}
          title={`Set ${label.toLowerCase()} point`}
        >
          {icon}
          <span className="hidden sm:inline">{label}</span>
        </button>
      ))}
    </div>
  );
}
