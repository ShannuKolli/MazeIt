import { GridType, TileType } from "../../../utils/types";
import { getUntraversedNeighbors } from "../../../utils/getUntraversedNeighbors";
import { manhattanDistance } from "../../../utils/heuristics";

export function greedyBestFirst(
  grid: GridType,
  startTile: TileType,
  endTile: TileType
): { traversedTiles: TileType[]; path: TileType[] } {
  const traversedTiles: TileType[] = [];
  const openSet: TileType[] = [];
  const closedSet = new Set<string>();

  // Initialize start tile
  const startNode = grid[startTile.row][startTile.col];
  startNode.distance = 0;
  openSet.push(startNode);

  while (openSet.length > 0) {
    // Find node with lowest heuristic value (closest to goal)
    openSet.sort((a, b) => {
      const heuristicA = manhattanDistance(a, endTile);
      const heuristicB = manhattanDistance(b, endTile);
      return heuristicA - heuristicB;
    });

    const currentNode = openSet.shift()!;
    const key = `${currentNode.row}-${currentNode.col}`;

    if (closedSet.has(key)) continue;
    closedSet.add(key);

    traversedTiles.push(currentNode);

    // Check if we reached the end
    if (currentNode.row === endTile.row && currentNode.col === endTile.col) {
      break;
    }

    // Get neighbors
    const neighbors = getUntraversedNeighbors(grid, currentNode);
    for (const neighbor of neighbors) {
      const neighborKey = `${neighbor.row}-${neighbor.col}`;
      if (closedSet.has(neighborKey)) continue;

      neighbor.parent = currentNode;
      neighbor.distance = currentNode.distance + 1;

      if (!openSet.find(node => node.row === neighbor.row && node.col === neighbor.col)) {
        openSet.push(neighbor);
      }
    }
  }

  // Reconstruct path
  const path: TileType[] = [];
  let current: TileType | null = grid[endTile.row][endTile.col];
  
  while (current && (current.row !== startTile.row || current.col !== startTile.col)) {
    path.unshift(current);
    current = current.parent;
  }

  return { traversedTiles, path };
}
