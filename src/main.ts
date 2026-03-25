import "./style.css";
import { Game } from "./core/Game";
import { render } from "./ui/render";

// récupération DOM
const app = document.querySelector<HTMLDivElement>("#app")!;
const restartBtn = document.querySelector<HTMLButtonElement>("#restart")!;
const statusEl = document.querySelector<HTMLDivElement>("#status")!;

// instance du jeu (state global)
let game = new Game(45, 15, 120);

// fonction centrale de rendu
function renderGame() {
  render(game, app, renderGame);

  // affichage du statut de la partie
  if (game.status === "won") {
    statusEl.textContent = "🎉 Gagné !";
  } else if (game.status === "lost") {
    statusEl.textContent = "💥 Perdu !";
  } else {
    statusEl.textContent = "";
  }
}

// reset complet du jeu
function restartGame() {
  game = new Game(45, 15, 120);
  renderGame();
}

// event bouton restart
restartBtn.addEventListener("click", restartGame);

// premier rendu
renderGame();
