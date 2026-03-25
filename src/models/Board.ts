import { type Cell } from "./Cell";

// Représente la grille du jeu (logique pure)
export class Board {
  grid: Cell[][]; // matrice 2D de cellules
  width: number;
  height: number;
  mineCount: number;

  constructor(width: number, height: number, mineCount: number) {
    this.width = width;
    this.height = height;
    this.mineCount = mineCount;

    // initialisation complète du plateau
    this.grid = this.createGrid();
    this.placeMines();
    this.calculateNeighbors();
  }

  // Crée une grille vide sans mines
  private createGrid(): Cell[][] {
    return Array.from({ length: this.height }, (_, y) =>
      Array.from({ length: this.width }, (_, x) => ({
        x,
        y,
        isMine: false,
        isRevealed: false,
        isFlagged: false,
        neighborMines: 0,
      })),
    );
  }

  // Place les mines aléatoirement
  private placeMines() {
    let placed = 0;

    while (placed < this.mineCount) {
      const x = Math.floor(Math.random() * this.width);
      const y = Math.floor(Math.random() * this.height);

      const cell = this.grid[y][x];

      // évite de placer deux mines au même endroit
      if (!cell.isMine) {
        cell.isMine = true;
        placed++;
      }
    }
  }

  // Calcule le nombre de mines autour de chaque case
  private calculateNeighbors() {
    const directions = [-1, 0, 1]; // offsets autour de la case

    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const cell = this.grid[y][x];

        if (cell.isMine) continue; // inutile de calculer pour une mine

        let count = 0;

        directions.forEach((dy) => {
          directions.forEach((dx) => {
            if (dx === 0 && dy === 0) return; // ignore la case elle-même

            const nx = x + dx;
            const ny = y + dy;

            // vérifie que la case voisine existe
            if (this.isInBounds(nx, ny) && this.grid[ny][nx].isMine) {
              count++;
            }
          });
        });

        cell.neighborMines = count;
      }
    }
  }

  // Vérifie que les coordonnées sont dans la grille
  isInBounds(x: number, y: number) {
    return x >= 0 && y >= 0 && x < this.width && y < this.height;
  }

  // Récupère une cellule de manière sécurisée
  getCell(x: number, y: number): Cell | null {
    if (!this.isInBounds(x, y)) return null;
    return this.grid[y][x];
  }

  public floodFill(x: number, y: number) {
    const stack = [{ x, y }]; // pile (version itérative)

    while (stack.length > 0) {
      const { x, y } = stack.pop()!;
      const cell = this.getCell(x, y);

      // cas d'arrêt : hors limites, déjà révélé ou mine
      if (!cell || cell.isRevealed || cell.isMine) continue;

      // on révèle la case
      cell.isRevealed = true;

      // si aucune mine autour → on propage aux 8 voisins
      if (cell.neighborMines === 0) {
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            stack.push({ x: x + dx, y: y + dy });
          }
        }
      }
    }
  }
}
