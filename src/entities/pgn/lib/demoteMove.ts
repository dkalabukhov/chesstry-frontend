import { Pgn, type PgnMove } from "cm-pgn";

export function demoteMove(move: PgnMove): boolean {
    const prevMove = move.previous;
    const mainLine = move.variation;
    const indexOfMove = mainLine.findIndex((m) => m === move);

    if (
        indexOfMove === -1 ||
        !prevMove ||
        prevMove.next !== move
    ) {
        return false;
    }

    const subVariation = mainLine.slice(indexOfMove);

    mainLine.splice(indexOfMove, subVariation.length);

    prevMove.variations.push(subVariation);
    prevMove.next = undefined;

    subVariation.forEach((currentMove) => {
        currentMove.variation = subVariation;
    });

    return true;
}

const game = new Pgn(`1. e4 e5 2. Nf3 Nc6 3. Bb5 (3. Bc4) *`)
const move = game.history.moves[2]
demoteMove(move)
console.log(game.render())