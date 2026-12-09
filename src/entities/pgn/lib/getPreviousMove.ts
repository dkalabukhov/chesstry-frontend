import type { PgnMove } from "cm-pgn";


export function getPreviousMove(move: PgnMove): PgnMove | null {
    return move.previous ?? null;
}