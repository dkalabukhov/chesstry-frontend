import type { History, PgnMove } from 'cm-pgn';

export function getAllMoves(history: History): PgnMove[] {
  const allMoves: PgnMove[] = [];

  function walk(node: PgnMove) {
    allMoves.push(node);
    node.variations.forEach((variation) => {
      variation.forEach((move) => walk(move));
    });
  }

  history.moves.forEach((move) => walk(move));

  return allMoves;
}
