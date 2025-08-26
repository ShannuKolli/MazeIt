import { useState } from "react";
import { FiGrid, FiMaximize2, FiMinimize2 } from "react-icons/fi";

interface GridSizeSelectorProps {
  onSizeChange: (rows: number, cols: number) => void;
  isDisabled: boolean;
}

const GRID_PRESETS = [
  { name: "Small", rows: 15, cols: 25, icon: <FiMinimize2 size={16} />, description: "15×25" },
  { name: "Medium", rows: 25, cols: 35, icon: <FiGrid size={16} />, description: "25×35" },
  { name: "Large", rows: 35, cols: 45, icon: <FiMaximize2 size={16} />, description: "35×45" },
  { name: "Custom", rows: 0, cols: 0, icon: <FiGrid size={16} />, description: "Custom size" },
];

export function GridSizeSelector({ onSizeChange, isDisabled }: GridSizeSelectorProps) {
  const [showCustom, setShowCustom] = useState(false);
  const [customRows, setCustomRows] = useState(25);
  const [customCols, setCustomCols] = useState(35);

  const handlePresetSelect = (rows: number, cols: number) => {
    if (rows === 0 && cols === 0) {
      setShowCustom(true);
    } else {
      setShowCustom(false);
      onSizeChange(rows, cols);
    }
  };

  const handleCustomSubmit = () => {
    if (customRows >= 10 && customRows <= 50 && customCols >= 10 && customCols <= 60) {
      onSizeChange(customRows, customCols);
      setShowCustom(false);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        {GRID_PRESETS.map((preset) => (
          <button
            key={preset.name}
            onClick={() => handlePresetSelect(preset.rows, preset.cols)}
            disabled={isDisabled}
            className="flex flex-col items-center gap-1 px-3 py-2 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:cursor-not-allowed text-white rounded-lg transition-colors min-w-[80px]"
          >
            {preset.icon}
            <span className="text-sm font-medium">{preset.name}</span>
            <span className="text-xs text-gray-400">{preset.description}</span>
          </button>
        ))}
      </div>

      {showCustom && (
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <h4 className="text-white font-medium mb-3">Custom Grid Size</h4>
          <div className="flex gap-4 mb-3">
            <div>
              <label className="block text-gray-300 text-sm mb-1">Rows (10-50)</label>
              <input
                type="number"
                min="10"
                max="50"
                value={customRows}
                onChange={(e) => setCustomRows(Number(e.target.value))}
                className="w-20 px-2 py-1 bg-gray-700 border border-gray-600 rounded text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-gray-300 text-sm mb-1">Columns (10-60)</label>
              <input
                type="number"
                min="10"
                max="60"
                value={customCols}
                onChange={(e) => setCustomCols(Number(e.target.value))}
                className="w-20 px-2 py-1 bg-gray-700 border border-gray-600 rounded text-white text-sm"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleCustomSubmit}
              disabled={isDisabled || customRows < 10 || customRows > 50 || customCols < 10 || customCols > 60}
              className="px-3 py-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white rounded text-sm transition-colors"
            >
              Apply
            </button>
            <button
              onClick={() => setShowCustom(false)}
              className="px-3 py-1 bg-gray-600 hover:bg-gray-700 text-white rounded text-sm transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
