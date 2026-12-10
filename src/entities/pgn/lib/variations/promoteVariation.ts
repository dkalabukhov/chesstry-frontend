import type { PgnMove } from "cm-pgn";

export function promoteVariation(
    move: PgnMove,
    variationIndex: number,
): boolean {
    if (
        !Number.isInteger(variationIndex) ||
        variationIndex < 0 ||
        variationIndex >= move.variations.length
    ) {
        return false;
    }

    const indexOfMove = move.variation.indexOf(move);

    if (indexOfMove === -1) {
        return false;
    }

    const mainVariation = move.variation;
    const linePrevious = mainVariation[0].previous;
    const previousMove = move.previous;

    const variationToDemote = mainVariation.slice(indexOfMove);
    const variationToPromote = move.variations[variationIndex];

    if (variationToPromote.length === 0) {
        return false;
    }

    const remainingVariations = move.variations.filter(
        (_, index) => index !== variationIndex,
    );

    const wasMainLine = previousMove?.next === move;

    mainVariation.splice(
        indexOfMove,
        variationToDemote.length,
        ...variationToPromote,
    );

    const newMainMove = variationToPromote[0];

    newMainMove.variations = [
        variationToDemote,
        ...remainingVariations,
        ...newMainMove.variations,
    ];

    move.variations = [];

    function updateLinks(
        variation: PgnMove[],
        previous: PgnMove | null,
    ): void {
        variation.forEach((currentMove, index) => {
            currentMove.variation = variation;
            currentMove.previous =
                index === 0 ? previous : variation[index - 1];

            if (index < variation.length - 1) {
                currentMove.next = variation[index + 1];
            } else {
                delete currentMove.next;
            }
        });
    }

    updateLinks(mainVariation, linePrevious);
    updateLinks(variationToDemote, previousMove);

    if (wasMainLine && previousMove) {
        previousMove.next = newMainMove;
    }

    return true;
}
