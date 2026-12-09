import type { PgnMove } from "cm-pgn";

export function getMovePath(move: PgnMove): PgnMove[] {
    const moves: PgnMove[] = [];

    for (let i: PgnMove | null | undefined = move;; i = i?.previous) {
        if (i) {
            moves.push(i);
        } else {
            break;
        }
    }

    return moves.reverse();
}
