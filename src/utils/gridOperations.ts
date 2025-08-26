import { GridType, TileType } from "./types";

export function clearGrid(grid: GridType): GridType {
  return grid.map(row =>
    row.map(tile => ({
      ...tile,
      isWall: false,
      isPath: false,
      isTraversed: false,
      distance: 0,
      parent: null
    }))
  );
}

export function resetGridToInitial(grid: GridType): GridType {
  return grid.map(row =>
    row.map(tile => ({
      ...tile,
      isWall: false,
      isPath: false,
      isTraversed: false,
      distance: 0,
      isStart: false,
      isEnd: false,
      parent: null
    }))
  );
}

export function setStartPoint(grid: GridType, row: number, col: number): GridType {
  const newGrid = grid.map(rowArray =>
    rowArray.map(tile => ({
      ...tile,
      isStart: false
    }))
  );
  
  newGrid[row][col].isStart = true;
  newGrid[row][col].isWall = false;
  newGrid[row][col].isPath = false;
  newGrid[row][col].isTraversed = false;
  
  return newGrid;
}

export function setEndPoint(grid: GridType, row: number, col: number): GridType {
  const newGrid = grid.map(rowArray =>
    rowArray.map(tile => ({
      ...tile,
      isEnd: false
    }))
  );
  
  newGrid[row][col].isEnd = true;
  newGrid[row][col].isWall = false;
  newGrid[row][col].isPath = false;
  newGrid[row][col].isTraversed = false;
  
  return newGrid;
}

export function toggleWall(grid: GridType, row: number, col: number): GridType {
  const newGrid = [...grid];
  const tile = newGrid[row][col];
  
  // Don't allow walls on start or end points
  if (tile.isStart || tile.isEnd) {
    return newGrid;
  }
  
  tile.isWall = !tile.isWall;
  tile.isPath = false;
  tile.isTraversed = false;
  
  return newGrid;
}

export function getStartTile(grid: GridType): TileType | null {
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      if (grid[row][col].isStart) {
        return grid[row][col];
      }
    }
  }
  return null;
}

export function getEndTile(grid: GridType): TileType | null {
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      if (grid[row][col].isEnd) {
        return grid[row][col];
      }
    }
  }
  return null;
}
