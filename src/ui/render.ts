import { Game } from "../core/Game";

// Rend le jeu dans le DOM
export function render(
  game: Game,
  container: HTMLElement,
  onUpdate: () => void, // callback pour re-render
) {
  container.innerHTML = ""; // reset UI

  game.board.grid.forEach((row) => {
    const rowEl = document.createElement("div");
    rowEl.className = "row";

    row.forEach((cell) => {
      const cellEl = document.createElement("button");
      cellEl.className = "cell";

      // affichage en fonction de l'état de la case
      if (cell.isRevealed) {
        cellEl.classList.add("revealed");

        if (cell.isMine) {
          cellEl.classList.add("mine");
          cellEl.textContent = "💣";
        } else if (cell.neighborMines > 0) {
          cellEl.textContent = String(cell.neighborMines);
        }
      }

      // désactive les clics après fin de partie
      if (game.status !== "playing") {
        cellEl.disabled = true;
      }

      // interaction utilisateur
      cellEl.addEventListener("click", () => {
        game.reveal(cell.x, cell.y);
        onUpdate(); // déclenche re-render
      });

      rowEl.appendChild(cellEl);
    });

    container.appendChild(rowEl);
  });
}
