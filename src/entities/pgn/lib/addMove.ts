import type { History, PgnMove } from 'cm-pgn';

export function addMove(
  history: History,
  san: string,
  prevMove?: PgnMove,
): PgnMove | null {
  if (!history.validateMove(san, prevMove)) {
    return null;
  }

  return history.addMove(san, prevMove);
}
