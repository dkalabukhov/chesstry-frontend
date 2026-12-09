import type { PgnMove } from "cm-pgn";

export function getNextMove(move: PgnMove): PgnMove | null {
    return move.next ?? null;
}