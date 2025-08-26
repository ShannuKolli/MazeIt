export interface PerformanceMetricsData {
  pathLength: number;
  totalSteps: number;
  nodesExplored: number;
  timeTaken: number;
  algorithm: string;
}

export function calculatePerformanceMetrics(
  traversedTiles: any[],
  path: any[],
  startTime: number,
  algorithm: string
): PerformanceMetricsData {
  const endTime = performance.now();
  const timeTaken = endTime - startTime;
  
  return {
    pathLength: path.length,
    totalSteps: traversedTiles.length + path.length,
    nodesExplored: traversedTiles.length,
    timeTaken: Math.round(timeTaken * 100) / 100, // Round to 2 decimal places
    algorithm,
  };
}

export function formatTime(ms: number): string {
  if (ms < 1000) {
    return `${ms}ms`;
  }
  return `${(ms / 1000).toFixed(2)}s`;
}
