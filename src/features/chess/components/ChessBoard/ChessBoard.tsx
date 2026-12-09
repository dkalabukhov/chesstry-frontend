import { useState } from 'react';
import type { SubmitEvent } from 'react';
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

// 'r2qk2r/1p1bbppp/p1nppn2/8/3NPP2/2N5/PPPQ2PP/2KR1B1R b kq - 3 10'

const DEFAULT_POSITION = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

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
    const [initialFen, setInitialFen] = useState<string>(DEFAULT_POSITION);
    const [game, setGame] = useState<Chess>(new Chess(DEFAULT_POSITION));
    const [redoMoves, setRedoMoves] = useState<Move[]>([]);
    const [userFen, setUserFen] = useState<string>('');
    const [userPgn, setUserPgn] = useState<string>('');
    const [fenError, setFenError] = useState<string | null>(null);
    const [pgnError, setPgnError] = useState<string | null>(null);

    function cloneGame(game: Chess): Chess {
        const gameCopy = new Chess(initialFen);

        for (const move of game.history({ verbose: true })) {
            gameCopy.move({
                from: move.from,
                to: move.to,
                promotion: move.promotion,
            });
        }

        return gameCopy;
    }

    function loadPosition(e: SubmitEvent<HTMLFormElement>, fen: string) {
        e.preventDefault();

        if (!fen.trim()) {
            setFenError('FEN cannot be empty');
            return;
        }

        try {
            const gameCopy = new Chess(fen);
            setInitialFen(gameCopy.fen())
            setGame(gameCopy);
            setRedoMoves([]);
            setFenError(null);
        } catch (err) {
            console.error('Invalid fen: ', err)
            setFenError('Invalid FEN')
        }
    }

    function handleLoadPgn(e: SubmitEvent<HTMLFormElement>, pgn: string) {
    e.preventDefault();

    if (!pgn.trim()) {
        setPgnError('PGN cannot be empty');
        return;
    }

    const gameCopy = new Chess();

    try {
        gameCopy.loadPgn(pgn);

        const headers = gameCopy.header();
        const startFen = headers.FEN ?? DEFAULT_POSITION;

        setInitialFen(startFen);
        setGame(gameCopy);
        setRedoMoves([]);
        setPgnError(null);
    } catch (err) {
        console.error('Invalid PGN: ', err);
        setPgnError('Invalid PGN');
    }
}

    const history = game.history({ verbose: true });

    function undoMove(): void {
        const gameCopy = cloneGame(game);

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

        const gameCopy = cloneGame(game);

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
        setGame(new Chess(initialFen));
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

                <form onSubmit={(e) => loadPosition(e, userFen)}>
                    <h3>Load FEN</h3>
                    <input
                        value={userFen} onChange={(e) => {
                            setUserFen(e.target.value)
                            setFenError(null)
                        }}
                        type='text'
                        placeholder="Enter FEN position"
                        className={styles.fenInput}
                    />
                    <button type='submit'>Load</button>
                    {fenError && (
                        <p className={styles.error}>{fenError}</p>
                    )}
                </form>

                <form onSubmit={(e) => handleLoadPgn(e, userPgn)} className={styles.pgnForm}>
                    <h3>Load PGN</h3>

                    <textarea
                        value={userPgn}
                        onChange={(e) => {
                            setUserPgn(e.target.value);
                            setPgnError(null);
                        }}
                        placeholder="Paste PGN here..."
                        rows={8}
                        className={styles.pgnInput}
                    />

                    <button type="submit">Load PGN</button>
                    
                    {pgnError && <p className={styles.error}>{pgnError}</p>}

                </form>
            </div>
        </div>
    );
}
