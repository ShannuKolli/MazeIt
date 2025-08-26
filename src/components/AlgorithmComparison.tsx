import { useState } from "react";
import { FiPlay, FiRotateCcw, FiUsers, FiTrendingUp } from "react-icons/fi";
import { AlgorithmType } from "../utils/types";
import { PATHFINDING_ALGORITHMS } from "../utils/constants";

interface AlgorithmComparisonProps {
  onCompare: (algorithms: AlgorithmType[]) => void;
  isDisabled: boolean;
}

const COMPARISON_MODES = [
  { name: "1 Algorithm", count: 1, icon: <FiPlay size={16} />, description: "Single run" },
  { name: "2 Algorithms", count: 2, icon: <FiUsers size={16} />, description: "Side by side" },
  { name: "3 Algorithms", count: 3, icon: <FiTrendingUp size={16} />, description: "Triple comparison" },
];

export function AlgorithmComparison({ onCompare, isDisabled }: AlgorithmComparisonProps) {
  const [selectedMode, setSelectedMode] = useState(1);
  const [selectedAlgorithms, setSelectedAlgorithms] = useState<AlgorithmType[]>(["DIJKSTRA"]);
  const [isComparing, setIsComparing] = useState(false);

  const handleModeChange = (count: number) => {
    setSelectedMode(count);
    // Initialize with default algorithms
    const defaultAlgorithms = (["DIJKSTRA", "A_STAR", "BFS"] as AlgorithmType[]).slice(0, count);
    setSelectedAlgorithms(defaultAlgorithms);
  };

  const handleAlgorithmChange = (index: number, algorithm: AlgorithmType) => {
    const newAlgorithms = [...selectedAlgorithms];
    newAlgorithms[index] = algorithm;
    setSelectedAlgorithms(newAlgorithms);
  };

  const handleCompare = () => {
    // Check for duplicates
    const uniqueAlgorithms = new Set(selectedAlgorithms);
    if (uniqueAlgorithms.size !== selectedAlgorithms.length) {
      alert("Please select different algorithms for comparison!");
      return;
    }
    setIsComparing(true);
    onCompare(selectedAlgorithms);
  };

  const handleReset = () => {
    setIsComparing(false);
  };

  return (
    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
      <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
        <FiTrendingUp className="text-blue-400" />
        Algorithm Comparison
      </h3>
      
      {/* Mode Selection */}
      <div className="mb-4">
        <label className="block text-gray-300 text-sm mb-2">Comparison Mode</label>
        <div className="flex gap-2">
          {COMPARISON_MODES.map((mode) => (
            <button
              key={mode.count}
              onClick={() => handleModeChange(mode.count)}
              disabled={isDisabled || isComparing}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors min-w-[80px] ${
                selectedMode === mode.count
                  ? "bg-blue-600 text-white"
                  : "bg-gray-700 hover:bg-gray-600 text-white disabled:bg-gray-800 disabled:cursor-not-allowed"
              }`}
            >
              {mode.icon}
              <span className="text-sm font-medium">{mode.name}</span>
              <span className="text-xs opacity-75">{mode.description}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Algorithm Selection */}
      <div className="mb-4">
        <label className="block text-gray-300 text-sm mb-2">Select Algorithms</label>
        <div className="grid grid-cols-1 gap-2">
          {Array.from({ length: selectedMode }, (_, index) => (
            <div key={index} className="flex items-center gap-2">
              <span className="text-gray-400 text-sm w-8">#{index + 1}</span>
              <select
                value={selectedAlgorithms[index] || ""}
                onChange={(e) => handleAlgorithmChange(index, e.target.value as AlgorithmType)}
                disabled={isDisabled || isComparing}
                className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white text-sm focus:border-blue-500 focus:outline-none"
              >
                {PATHFINDING_ALGORITHMS.map((algo) => (
                  <option key={algo.value} value={algo.value}>
                    {algo.name}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleCompare}
          disabled={isDisabled || isComparing || new Set(selectedAlgorithms).size !== selectedAlgorithms.length}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
        >
          <FiPlay size={16} />
          Compare {selectedMode} Algorithm{selectedMode > 1 ? 's' : ''}
        </button>
        
        {isComparing && (
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
          >
            <FiRotateCcw size={16} />
            Reset
          </button>
        )}
      </div>

      {new Set(selectedAlgorithms).size !== selectedAlgorithms.length && (
        <p className="text-yellow-400 text-sm mt-2">
          ⚠️ Please select different algorithms for comparison
        </p>
      )}
    </div>
  );
}
