
import { useState } from 'react';
import { Chess } from 'chess.js';
import type { Move } from 'chess.js';
import { Chessboard } from 'react-chessboard';
import type { PieceDropHandlerArgs } from 'react-chessboard';

import styles from './ChessBoard.module.scss';

type MoveInput = Pick<
  PieceDropHandlerArgs,
  'sourceSquare' | 'targetSquare'
>;

export function ChessBoard() {
  const [game, setGame] = useState<Chess>(new Chess());
  const [redoMoves, setRedoMoves] = useState<Move[]>([]);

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

        <p>
          Moves: {game.history().join(' ') || 'No moves yet'}
        </p>

        <button onClick={resetGame}>
          New Game
        </button>

        <button
          className={styles.undoBtn}
          onClick={undoMove}
          disabled={game.history().length === 0}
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
