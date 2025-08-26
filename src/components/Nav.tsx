import { MutableRefObject, useState } from "react";
import { usePathfinding } from "../hooks/usePathfinding";
import { useTile } from "../hooks/useTile";
import {
  EXTENDED_SLEEP_TIME,
  MAZES,
  PATHFINDING_ALGORITHMS,
  SLEEP_TIME,
  SPEEDS,
} from "../utils/constants";
import { resetGrid } from "../utils/resetGrid";
import { AlgorithmType, MazeType, SpeedType } from "../utils/types";
import { Select } from "./Select";
import { useSpeed } from "../hooks/useSpeed";
import { runMazeAlgorithm } from "../utils/runMazeAlgorithm";
import { PlayButton } from "./PlayButton";
import { runPathfindingAlgorithm } from "../utils/runPathfindingAlgorithm";
import { animatePath } from "../utils/animatePath";
import { ActionButtons } from "./ActionButtons";
import { PerformanceMetrics } from "./PerformanceMetrics";
import { SpeedIndicator } from "./SpeedIndicator";
import { GridSizeSelector } from "./GridSizeSelector";
import { clearGrid, resetGridToInitial } from "../utils/gridOperations";
import { calculatePerformanceMetrics } from "../utils/performanceMetrics";

export function Nav({
  isVisualizationRunningRef,
}: {
  isVisualizationRunningRef: MutableRefObject<boolean>;
}) {
  const [isDisabled, setIsDisabled] = useState(false);
  const {
    maze,
    setMaze,
    grid,
    setGrid,
    isGraphVisualized,
    setIsGraphVisualized,
    algorithm,
    setAlgorithm,
    performanceMetrics,
    setPerformanceMetrics,
    historyManager,
    canUndo,
    setCanUndo,
    setGridSize,
  } = usePathfinding();
  const { startTile, endTile } = useTile();
  const { speed, setSpeed } = useSpeed();

  const handleGenerateMaze = (maze: MazeType) => {
    if (maze === "NONE") {
      setMaze(maze);
      resetGrid({ grid, startTile, endTile });
      return;
    }

    setMaze(maze);
    setIsDisabled(true);
    runMazeAlgorithm({
      maze,
      grid,
      startTile,
      endTile,
      setIsDisabled,
      speed,
    });
    const newGrid = grid.slice();
    setGrid(newGrid);
    setIsGraphVisualized(false);
  };

  const handlerRunVisualizer = () => {
    if (isGraphVisualized) {
      setIsGraphVisualized(false);
      resetGrid({ grid: grid.slice(), startTile, endTile });
      return;
    }

    const startTime = performance.now();
    const { traversedTiles, path } = runPathfindingAlgorithm({
      algorithm,
      grid,
      startTile,
      endTile,
    });

    // Calculate performance metrics
    const metrics = calculatePerformanceMetrics(
      traversedTiles,
      path,
      startTime,
      PATHFINDING_ALGORITHMS.find(alg => alg.value === algorithm)?.name || algorithm
    );
    setPerformanceMetrics(metrics);

    animatePath(traversedTiles, path, startTile, endTile, speed);
    setIsDisabled(true);
    isVisualizationRunningRef.current = true;
    setTimeout(() => {
      const newGrid = grid.slice();
      setGrid(newGrid);
      setIsGraphVisualized(true);
      setIsDisabled(false);
      isVisualizationRunningRef.current = false;
    }, SLEEP_TIME * (traversedTiles.length + SLEEP_TIME * 2) + EXTENDED_SLEEP_TIME * (path.length + 60) * SPEEDS.find((s) => s.value === speed)!.value);
  };

  const handleClear = () => {
    const newGrid = clearGrid(grid);
    setGrid(newGrid);
    historyManager.current.pushState(newGrid);
    setCanUndo(historyManager.current.canUndo());
    setIsGraphVisualized(false);
    setPerformanceMetrics(null);
  };

  const handleReset = () => {
    const newGrid = resetGridToInitial(grid);
    setGrid(newGrid);
    historyManager.current.clear();
    setCanUndo(false);
    setIsGraphVisualized(false);
    setPerformanceMetrics(null);
  };

  const handleUndo = () => {
    const previousGrid = historyManager.current.undo();
    if (previousGrid) {
      setGrid(previousGrid);
      setCanUndo(historyManager.current.canUndo());
      setIsGraphVisualized(false);
      setPerformanceMetrics(null);
    }
  };

  const handleGridSizeChange = (rows: number, cols: number) => {
    setGridSize(rows, cols);
  };

  return (
    <div className="flex flex-col min-h-[4.5rem] border-b shadow-gray-600 sm:px-5 px-0 bg-gray-900">
      <div className="flex items-center justify-center py-2">
        <div className="flex items-center lg:justify-between justify-center w-full sm:w-[52rem]">
          <h1 className="lg:flex hidden w-[40%] text-2xl pl-1 text-white">
            MazeIt
          </h1>
          <div className="flex sm:items-end items-center justify-start sm:justify-between sm:flex-row flex-col sm:space-y-0 space-y-3 sm:py-0 py-2 sm:space-x-4">
            <Select
              label="Maze"
              value={maze}
              options={MAZES}
              isDisabled={isDisabled}
              onChange={(e) => {
                handleGenerateMaze(e.target.value as MazeType);
              }}
            />
            <Select
              label="Graph"
              value={algorithm}
              isDisabled={isDisabled}
              options={PATHFINDING_ALGORITHMS}
              onChange={(e) => {
                setAlgorithm(e.target.value as AlgorithmType);
              }}
            />
            <Select
              label="Speed"
              value={speed}
              options={SPEEDS}
              isDisabled={isDisabled}
              onChange={(e) => {
                setSpeed(parseFloat(e.target.value) as SpeedType);
              }}
            />
            <SpeedIndicator speed={speed} />
            <PlayButton
              isDisabled={isDisabled}
              isGraphVisualized={isGraphVisualized}
              handlerRunVisualizer={handlerRunVisualizer}
            />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center py-2 border-t border-gray-700">
        <div className="flex items-center justify-between w-full sm:w-[52rem] px-4">
          <ActionButtons
            onClear={handleClear}
            onReset={handleReset}
            onUndo={handleUndo}
            canUndo={canUndo}
            isDisabled={isDisabled}
          />
          <PerformanceMetrics metrics={performanceMetrics} />
        </div>
      </div>
      <div className="flex items-center justify-center py-3 border-t border-gray-700 bg-gray-800/50">
        <div className="flex items-center justify-center w-full sm:w-[52rem] px-4">
          <GridSizeSelector 
            onSizeChange={handleGridSizeChange}
            isDisabled={isDisabled}
          />
        </div>
      </div>
    </div>
  );
}
