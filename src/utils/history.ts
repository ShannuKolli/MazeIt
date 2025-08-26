import { GridType } from "./types";

export class HistoryManager {
  private history: GridType[] = [];
  private currentIndex: number = -1;
  private maxHistorySize: number = 20;

  pushState(grid: GridType): void {
    // Remove any states after current index (if we're not at the end)
    this.history = this.history.slice(0, this.currentIndex + 1);
    
    // Add new state
    this.history.push(this.deepCopyGrid(grid));
    this.currentIndex++;
    
    // Limit history size
    if (this.history.length > this.maxHistorySize) {
      this.history.shift();
      this.currentIndex--;
    }
  }

  undo(): GridType | null {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      return this.deepCopyGrid(this.history[this.currentIndex]);
    }
    return null;
  }

  canUndo(): boolean {
    return this.currentIndex > 0;
  }

  getCurrentState(): GridType | null {
    if (this.currentIndex >= 0) {
      return this.deepCopyGrid(this.history[this.currentIndex]);
    }
    return null;
  }

  clear(): void {
    this.history = [];
    this.currentIndex = -1;
  }

  private deepCopyGrid(grid: GridType): GridType {
    return grid.map(row => 
      row.map(tile => ({
        ...tile,
        parent: null // Reset parent to avoid circular references
      }))
    );
  }
}
