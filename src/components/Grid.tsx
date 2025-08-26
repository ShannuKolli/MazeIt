import { twMerge } from "tailwind-merge";
import { usePathfinding } from "../hooks/usePathfinding";
import { Tile } from "./Tile";
import { MutableRefObject, useState } from "react";

import { DrawingMode } from "./DrawingMode";
import { toggleWall, setStartPoint, setEndPoint } from "../utils/gridOperations";
import { GridType } from "../utils/types";

export function Grid({
  isVisualizationRunningRef,
}: {
  isVisualizationRunningRef: MutableRefObject<boolean>;
}) {
  const { grid, setGrid, historyManager, setCanUndo, gridRows, gridCols } = usePathfinding();
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [drawingMode, setDrawingMode] = useState<DrawingMode>("WALL");

  const handleMouseDown = (row: number, col: number) => {
    if (isVisualizationRunningRef.current) {
      return;
    }

    setIsMouseDown(true);
    let newGrid: GridType;

    switch (drawingMode) {
      case "WALL":
        newGrid = toggleWall(grid, row, col);
        break;
      case "START":
        newGrid = setStartPoint(grid, row, col);
        break;
      case "END":
        newGrid = setEndPoint(grid, row, col);
        break;
      default:
        newGrid = toggleWall(grid, row, col);
    }

    setGrid(newGrid);
    historyManager.current.pushState(newGrid);
    setCanUndo(historyManager.current.canUndo());
  };

  const handleMouseUp = () => {
    if (isVisualizationRunningRef.current) {
      return;
    }

    setIsMouseDown(false);
  };

  const handleMouseEnter = (row: number, col: number) => {
    if (isVisualizationRunningRef.current || !isMouseDown || drawingMode !== "WALL") {
      return;
    }

    const newGrid = toggleWall(grid, row, col);
    setGrid(newGrid);
    historyManager.current.pushState(newGrid);
    setCanUndo(historyManager.current.canUndo());
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-4">
        <DrawingMode
          currentMode={drawingMode}
          onModeChange={setDrawingMode}
          isDisabled={isVisualizationRunningRef.current}
        />
      </div>
      <div
        className={twMerge(
          // Base classes
          "flex items-center flex-col justify-center border-sky-300",
          // Control Grid height
          `lg:min-h-[${gridRows * 17}px]  md:min-h-[${gridRows * 15}px] xs:min-h-[${gridRows * 8}px] min-h-[${gridRows * 7}px]`,
          // Controlling grid width
          `lg:w-[${gridCols * 17}px] md:w-[${gridCols * 15}px] xs:w-[${gridCols * 8}px] w-[${gridCols * 7}px]`
        )}
      >
      {grid.map((r, rowIndex) => (
        <div key={rowIndex} className="flex">
          {r.map((tile, tileIndex) => {
            const { row, col, isEnd, isStart, isPath, isTraversed, isWall } =
              tile;
            return (
              <Tile
                key={tileIndex}
                row={tile.row}
                col={tile.col}
                isEnd={isEnd}
                isStart={isStart}
                isPath={isPath}
                isTraversed={isTraversed}
                isWall={isWall}
                handleMouseDown={() => handleMouseDown(row, col)}
                handleMouseUp={() => handleMouseUp()}
                handleMouseEnter={() => handleMouseEnter(row, col)}
              />
            );
          })}
        </div>
      ))}
      </div>
    </div>
  );
}
