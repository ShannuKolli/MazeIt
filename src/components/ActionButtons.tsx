import { FiRotateCcw, FiTrash2, FiCornerUpLeft } from "react-icons/fi";

interface ActionButtonsProps {
  onClear: () => void;
  onReset: () => void;
  onUndo: () => void;
  canUndo: boolean;
  isDisabled: boolean;
}

export function ActionButtons({ 
  onClear, 
  onReset, 
  onUndo, 
  canUndo, 
  isDisabled 
}: ActionButtonsProps) {
  return (
    <div className="flex gap-2">
      <button
        onClick={onClear}
        disabled={isDisabled}
        className="flex items-center gap-2 px-3 py-2 bg-red-600 hover:bg-red-700 disabled:bg-red-800 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
        title="Clear all walls and paths"
      >
        <FiTrash2 size={16} />
        <span className="hidden sm:inline">Clear</span>
      </button>
      
      <button
        onClick={onReset}
        disabled={isDisabled}
        className="flex items-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
        title="Reset to initial state"
      >
        <FiRotateCcw size={16} />
        <span className="hidden sm:inline">Reset</span>
      </button>
      
      <button
        onClick={onUndo}
        disabled={isDisabled || !canUndo}
        className="flex items-center gap-2 px-3 py-2 bg-gray-600 hover:bg-gray-700 disabled:bg-gray-800 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
        title="Undo last action"
      >
        <FiCornerUpLeft size={16} />
        <span className="hidden sm:inline">Undo</span>
      </button>
    </div>
  );
}
