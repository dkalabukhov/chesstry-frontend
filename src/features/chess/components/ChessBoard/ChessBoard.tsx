import { useState } from 'react';
import { Chess } from 'chess.js';
import type { Move } from 'chess.js';
import { Chessboard } from 'react-chessboard';
import type { PieceDropHandlerArgs } from 'react-chessboard';

import styles from './ChessBoard.module.scss';

type MoveInput = Pick<PieceDropHandlerArgs, 'sourceSquare' | 'targetSquare'>;
type MovePair = {
    number: number;
    white: string | null;
    black: string | null;
};

function makeMovePairs(history: Array<Move>): Array<MovePair> {
    const movePairs: Array<MovePair> = []

    for (let i = 0; i < history.length; i += 1) {
        const moveNumber = Number(history[i].before.split(' ').at(-1));
        const moveColor = history[i].color
        const san = history[i].san
        const lastMovePair = movePairs.at(-1)
        if (!lastMovePair || lastMovePair.number !== moveNumber) {
            movePairs.push(moveColor === 'w'
                ? {
                    number: moveNumber,
                    white: san,
                    black: null
                }
                : {
                    number: moveNumber,
                    white: null,
                    black: san
                })
        } else {
            movePairs[movePairs.length - 1] = {
                ...lastMovePair,
                [moveColor === 'w' ? 'white' : 'black']: san
            }
        }
    }

    return movePairs
}


export function ChessBoard() {
    const [game, setGame] = useState<Chess>(new Chess('r2qk2r/1p1bbppp/p1nppn2/8/3NPP2/2N5/PPPQ2PP/2KR1B1R b kq - 3 10'));
    // const [game, setGame] = useState<Chess>(new Chess());
    const [redoMoves, setRedoMoves] = useState<Move[]>([]);

    const history = game.history({ verbose: true });

    function undoMove(): void {
        const gameCopy = new Chess();
        const pgn = game.pgn();

        if (pgn) {
            gameCopy.loadPgn(pgn);
        }

        const lastCanceledMove = gameCopy.undo();

        if (lastCanceledMove === null) {
            return;
        }

        setRedoMoves((prev) => [...prev, lastCanceledMove]);
        setGame(gameCopy);
    }

    function redoMove(): void {
        const lastMove = redoMoves.at(-1);

        if (!lastMove) {
            return;
        }

        const { from, to, promotion } = lastMove;

        const move = {
            sourceSquare: from,
            targetSquare: to,
        };

        const success = makeMove(move, false, promotion);

        if (success) {
            setRedoMoves((prev) => prev.slice(0, -1));
        }
    }

    function makeMove(
        { sourceSquare, targetSquare }: MoveInput,
        clearRedo = true,
        promotion?: string,
    ): boolean {
        if (targetSquare === null) {
            return false;
        }

        const gameCopy = new Chess();
        const pgn = game.pgn();

        if (pgn) {
            gameCopy.loadPgn(pgn);
        }

        try {
            gameCopy.move({
                from: sourceSquare,
                to: targetSquare,
                promotion: promotion ?? 'q',
            });
        } catch {
            return false;
        }

        if (clearRedo) {
            setRedoMoves([]);
        }

        setGame(gameCopy);

        return true;
    }

    function resetGame(): void {
        setGame(new Chess());
        setRedoMoves([]);
    }

    return (
        <div className={styles.container}>
            <div className={styles.board}>
                <Chessboard
                    options={{
                        position: game.fen(),
                        onPieceDrop: makeMove,
                        boardOrientation: 'white',
                    }}
                />
            </div>

            <div className={styles.info}>
                <p>FEN: {game.fen()}</p>

                <div>Moves: {
                    history.length === 0
                        ? 'No moves yet'
                        : <ul>
                            {makeMovePairs(history).map((movePair) => {
                                const { number, white, black } = movePair;
                                return (
                                    <li key={number}>{number}{white ? `. ${white}` : '...'}{black ? ` ${black}` : ''}</li>
                                )
                            })}
                        </ul>}
                </div>

                <button onClick={resetGame}>New Game</button>

                <button
                    className={styles.undoBtn}
                    onClick={undoMove}
                    disabled={history.length === 0}
                >
                    Undo
                </button>

                <button
                    className={styles.redoBtn}
                    onClick={redoMove}
                    disabled={redoMoves.length === 0}
                >
                    Redo
                </button>
            </div>
        </div>
    );
}
