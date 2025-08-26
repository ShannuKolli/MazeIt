export type AlgorithmType = "DIJKSTRA" | "A_STAR" | "BFS" | "DFS" | "GREEDY_BEST_FIRST" | "BIDIRECTIONAL";
export interface AlgorithmSelectType {
  name: string;
  value: AlgorithmType;
}

export type MazeType = "NONE" | "BINARY_TREE" | "RECURSIVE_DIVISION";
export interface MazeSelectType {
  name: string;
  value: MazeType;
}

export type TileType = {
  row: number;
  col: number;
  isEnd: boolean;
  isWall: boolean;
  isPath: boolean;
  distance: number;
  isTraversed: boolean;
  isStart: boolean;
  parent: TileType | null;
};

export type GridType = TileType[][];

export type SpeedType = 0.5 | 1 | 2;
export interface SpeedSelectType {
  name: string;
  value: SpeedType;
}
