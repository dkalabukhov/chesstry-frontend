import type { PgnMove } from "cm-pgn";

export function removeVariation(move: PgnMove, index: number): boolean {
    if (!move.variations[index] || !Number.isInteger(index) || index < 0) {
        return false;
    }

    return Boolean(move.variations.splice(index, 1))
}