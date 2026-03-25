import { Board } from "./Board";
import { floodFill } from "../utils/floodFill";

// Gère les règles du jeu
export class Game {
  board: Board;
  // état global du jeu
  status: "playing" | "won" | "lost" = "playing";

  constructor(width: number, height: number, mines: number) {
    this.board = new Board(width, height, mines);
  }

  // action principale : révéler une case
  reveal(x: number, y: number) {
    if (this.status !== "playing") return; // bloque après fin de partie

    const cell = this.board.getCell(x, y);
    if (!cell || cell.isRevealed) return;

    // 💥 défaite
    if (cell.isMine) {
      this.status = "lost";
      this.revealAllMines();
      return;
    }

    // 🌊 propagation
    floodFill(this.board, x, y);

    // 🏆 victoire
    if (this.checkWin()) {
      this.status = "won";
      this.revealAllMines();
    }
  }

  // révèle toutes les mines (fin de partie)
  private revealAllMines() {
    this.board.grid.flat().forEach((cell) => {
      if (cell.isMine) {
        cell.isRevealed = true;
      }
    });
  }

  // condition de victoire
  private checkWin(): boolean {
    return this.board.grid.flat().every((cell) => {
      return cell.isMine || cell.isRevealed;
    });
  }
}
