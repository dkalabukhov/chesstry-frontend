import type { PgnMove } from "cm-pgn";

export function getFenAtMove(move: PgnMove): string {
    return move.fen;
}