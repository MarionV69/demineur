import { Board } from "../core/Board";

// Algorithme de propagation pour révéler les cases vides et leurs voisins
export function floodFill(board: Board, x: number, y: number) {
  const stack = [{ x, y }]; // pile (version itérative)

  while (stack.length > 0) {
    const { x, y } = stack.pop()!;
    const cell = board.getCell(x, y);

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
