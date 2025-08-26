import { ReactNode, createContext, useState, useRef } from "react";
import { AlgorithmType, GridType, MazeType } from "../utils/types";
import { createGrid } from "../utils/helpers";
import {
  END_TILE_CONFIGURATION,
  START_TILE_CONFIGURATION,
} from "../utils/constants";
import { HistoryManager } from "../utils/history";
import { PerformanceMetricsData } from "../utils/performanceMetrics";

interface PathfindingContextInterface {
  algorithm: AlgorithmType;
  setAlgorithm: (algorithm: AlgorithmType) => void;
  maze: MazeType;
  setMaze: (maze: MazeType) => void;
  grid: GridType;
  setGrid: (grid: GridType) => void;
  isGraphVisualized: boolean;
  setIsGraphVisualized: (isGraphVisualized: boolean) => void;
  performanceMetrics: PerformanceMetricsData | null;
  setPerformanceMetrics: (metrics: PerformanceMetricsData | null) => void;
  historyManager: React.MutableRefObject<HistoryManager>;
  canUndo: boolean;
  setCanUndo: (canUndo: boolean) => void;
  gridRows: number;
  gridCols: number;
  setGridSize: (rows: number, cols: number) => void;
}

export const PathfindingContext = createContext<
  PathfindingContextInterface | undefined
>(undefined);

export const PathfindingProvider = ({ children }: { children: ReactNode }) => {
  const [algorithm, setAlgorithm] = useState<AlgorithmType>("BFS");
  const [maze, setMaze] = useState<MazeType>("NONE");
  const [gridRows, setGridRows] = useState<number>(25);
  const [gridCols, setGridCols] = useState<number>(35);
  const [grid, setGrid] = useState<GridType>(
    createGrid(START_TILE_CONFIGURATION, END_TILE_CONFIGURATION, gridRows, gridCols)
  );
  const [isGraphVisualized, setIsGraphVisualized] = useState<boolean>(false);
  const [performanceMetrics, setPerformanceMetrics] = useState<PerformanceMetricsData | null>(null);
  const [canUndo, setCanUndo] = useState<boolean>(false);
  const historyManager = useRef(new HistoryManager());

  const setGridSize = (rows: number, cols: number) => {
    setGridRows(rows);
    setGridCols(cols);
    
    // Update start and end positions for new grid size
    const newStartTile = {
      ...START_TILE_CONFIGURATION,
      row: 1,
      col: 1,
    };
    const newEndTile = {
      ...END_TILE_CONFIGURATION,
      row: rows - 2,
      col: cols - 2,
    };
    
    const newGrid = createGrid(newStartTile, newEndTile, rows, cols);
    setGrid(newGrid);
    setIsGraphVisualized(false);
    setPerformanceMetrics(null);
    historyManager.current.clear();
    setCanUndo(false);
  };

  return (
    <PathfindingContext.Provider
      value={{
        algorithm,
        setAlgorithm,
        maze,
        setMaze,
        grid,
        setGrid,
        isGraphVisualized,
        setIsGraphVisualized,
        performanceMetrics,
        setPerformanceMetrics,
        historyManager,
        canUndo,
        setCanUndo,
        gridRows,
        gridCols,
        setGridSize,
      }}
    >
      {children}
    </PathfindingContext.Provider>
  );
};
