import { GridType, TileType } from "../../../utils/types";
import { getUntraversedNeighbors } from "../../../utils/getUntraversedNeighbors";

export function bidirectionalSearch(
  grid: GridType,
  startTile: TileType,
  endTile: TileType
): { traversedTiles: TileType[]; path: TileType[] } {
  const traversedTiles: TileType[] = [];
  
  // Initialize queues for both directions
  const startQueue: TileType[] = [];
  const endQueue: TileType[] = [];
  
  // Track visited nodes from both directions
  const startVisited = new Map<string, TileType>();
  const endVisited = new Map<string, TileType>();
  
  // Initialize start and end nodes
  const startNode = grid[startTile.row][startTile.col];
  const endNode = grid[endTile.row][endTile.col];
  
  startNode.distance = 0;
  endNode.distance = 0;
  
  startQueue.push(startNode);
  endQueue.push(endNode);
  
  startVisited.set(`${startNode.row}-${startNode.col}`, startNode);
  endVisited.set(`${endNode.row}-${endNode.col}`, endNode);
  
  let meetingPoint: TileType | null = null;
  
  while (startQueue.length > 0 && endQueue.length > 0) {
    // Search from start
    if (startQueue.length > 0) {
      const currentStart = startQueue.shift()!;
      traversedTiles.push(currentStart);
      
      // Check if we've reached a node visited from end
      const currentStartKey = `${currentStart.row}-${currentStart.col}`;
      if (endVisited.has(currentStartKey)) {
        meetingPoint = currentStart;
        break;
      }
      
      // Explore neighbors from start
      const startNeighbors = getUntraversedNeighbors(grid, currentStart);
      for (const neighbor of startNeighbors) {
        const neighborKey = `${neighbor.row}-${neighbor.col}`;
        if (!startVisited.has(neighborKey)) {
          neighbor.parent = currentStart;
          neighbor.distance = currentStart.distance + 1;
          startQueue.push(neighbor);
          startVisited.set(neighborKey, neighbor);
        }
      }
    }
    
    // Search from end
    if (endQueue.length > 0) {
      const currentEnd = endQueue.shift()!;
      traversedTiles.push(currentEnd);
      
      // Check if we've reached a node visited from start
      const currentEndKey = `${currentEnd.row}-${currentEnd.col}`;
      if (startVisited.has(currentEndKey)) {
        meetingPoint = currentEnd;
        break;
      }
      
      // Explore neighbors from end
      const endNeighbors = getUntraversedNeighbors(grid, currentEnd);
      for (const neighbor of endNeighbors) {
        const neighborKey = `${neighbor.row}-${neighbor.col}`;
        if (!endVisited.has(neighborKey)) {
          neighbor.parent = currentEnd;
          neighbor.distance = currentEnd.distance + 1;
          endQueue.push(neighbor);
          endVisited.set(neighborKey, neighbor);
        }
      }
    }
  }
  
  // Reconstruct path
  const path: TileType[] = [];
  
  if (meetingPoint) {
    // Build path from start to meeting point
    let current: TileType | null = meetingPoint;
    const startPath: TileType[] = [];
    
    while (current && (current.row !== startTile.row || current.col !== startTile.col)) {
      startPath.unshift(current);
      current = current.parent;
    }
    
    // Build path from meeting point to end
    current = endVisited.get(`${meetingPoint.row}-${meetingPoint.col}`)!;
    const endPath: TileType[] = [];
    
    while (current && (current.row !== endTile.row || current.col !== endTile.col)) {
      endPath.push(current);
      current = current.parent;
    }
    
    path.push(...startPath, ...endPath);
  }
  
  return { traversedTiles, path };
}
