import { PerformanceMetricsData } from "../utils/performanceMetrics";

interface PerformanceMetricsProps {
  metrics: PerformanceMetricsData | null;
}

export function PerformanceMetrics({ metrics }: PerformanceMetricsProps) {
  if (!metrics) {
    return (
      <div className="bg-gray-800 rounded-lg p-4 text-white">
        <h3 className="text-lg font-semibold mb-2">Performance Metrics</h3>
        <p className="text-gray-400">Run an algorithm to see metrics</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-lg p-4 text-white">
      <h3 className="text-lg font-semibold mb-3">Performance Metrics</h3>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="bg-gray-700 rounded p-2">
          <div className="text-gray-400 text-xs">Algorithm</div>
          <div className="font-medium">{metrics.algorithm}</div>
        </div>
        <div className="bg-gray-700 rounded p-2">
          <div className="text-gray-400 text-xs">Time Taken</div>
          <div className="font-medium">{metrics.timeTaken}ms</div>
        </div>
        <div className="bg-gray-700 rounded p-2">
          <div className="text-gray-400 text-xs">Path Length</div>
          <div className="font-medium">{metrics.pathLength}</div>
        </div>
        <div className="bg-gray-700 rounded p-2">
          <div className="text-gray-400 text-xs">Nodes Explored</div>
          <div className="font-medium">{metrics.nodesExplored}</div>
        </div>
        <div className="bg-gray-700 rounded p-2">
          <div className="text-gray-400 text-xs">Total Steps</div>
          <div className="font-medium">{metrics.totalSteps}</div>
        </div>
        <div className="bg-gray-700 rounded p-2">
          <div className="text-gray-400 text-xs">Efficiency</div>
          <div className="font-medium">
            {metrics.nodesExplored > 0 
              ? ((metrics.pathLength / metrics.nodesExplored) * 100).toFixed(1) + "%"
              : "0%"
            }
          </div>
        </div>
      </div>
    </div>
  );
}
