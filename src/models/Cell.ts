// Représente UNE case du démineur
export type Cell = {
  x: number; // position X (colonne)
  y: number; // position Y (ligne)

  isMine: boolean; // est-ce une bombe ?
  isRevealed: boolean; // est-ce que la case est révélée ?
  isFlagged: boolean; // (prévu pour plus tard : drapeau)

  neighborMines: number; // nombre de bombes autour
};
