import type { PgnMove, History } from "cm-pgn";

function findVariationOwner(
    history: History,
    variation: PgnMove[],
): PgnMove | null {
    function walk(line: PgnMove[]): PgnMove | null {
        for (const move of line) {
            for (const subVariation of move.variations) {
                if (subVariation === variation) {
                    return move;
                }

                const owner = walk(subVariation);

                if (owner) {
                    return owner;
                }
            }
        }

        return null;
    }

    return walk(history.moves);
}


export function removeMove(history: History, move: PgnMove): boolean {
    const prevMove = move.previous;
    const variation = move.variation;
    const indexOfMove = variation.findIndex((m) => m === move);

    if (indexOfMove === -1) {
        return false;
    }

    const isNext = prevMove?.next === move;
    const isFirstMove = move.variation[0] === move;
    const isMainLine = history.moves === variation;


    if (!isFirstMove && !isNext) {
        return false;
    }

    if (isFirstMove && !isMainLine) {
        const parentMove = findVariationOwner(history, variation);
        if (!parentMove) {
            return false;
        }

        const index = parentMove.variations.indexOf(variation);

        if (index === -1) {
            return false;
        }

        parentMove?.variations.splice(index, 1)
    }

    if (isFirstMove && isMainLine) {
        variation.splice(0);
    }

    if (isNext) {
        prevMove.next = undefined;
        variation.splice(indexOfMove)
    }


    return true;
}
