import type { PgnMove } from 'cm-pgn';

export function getVariations(move: PgnMove): PgnMove[][] {
  return move.variations.map((variation) => [...variation]);
}
