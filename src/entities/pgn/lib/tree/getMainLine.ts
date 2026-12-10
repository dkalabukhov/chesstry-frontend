import type { History, PgnMove } from 'cm-pgn';

export function getMainLine(history: History): PgnMove[] {
  return [...history.moves];
}
