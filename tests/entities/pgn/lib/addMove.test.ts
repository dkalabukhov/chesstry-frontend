import { beforeEach, describe, expect, expectTypeOf, it } from 'vitest';
import { Pgn, type History, type PgnMove } from 'cm-pgn';
import { addMove } from '@/entities/pgn/lib';

describe('addMove', () => {
  let history: History;

  beforeEach(() => {
    history = new Pgn().history;
  });

  it('Adds a new move and returns PgnMove', () => {
    const move = addMove(history, 'e4');

    expect(move).not.toBeNull();
    expect(history.moves[0]).toBe(move);
    expect(history.moves).toHaveLength(1);
  });

  it('Handles invalid move', () => {
    const move = addMove(history, 'Qh5');

    expect(move).toBeNull();
    expect(history.moves).toHaveLength(0);
  });

  it('Adds multiple moves in main line', () => {
    const movesSan = ['e4', 'e5', 'Nf3', 'Nc6'];

    movesSan.forEach((san) => {
      const move = addMove(history, san);
      expect(move).not.toBeNull();
    });

    expect(history.moves.map((move) => move.san)).toEqual(movesSan);
  });

  it('Creates variation', () => {
    const movesSan = ['e4', 'e5', 'Nf3', 'Nc6'];
    const moves: PgnMove[] = [];

    movesSan.forEach((san) => {
      const move = addMove(history, san);

      expect(move).not.toBeNull();

      if (!move) {
        throw new Error(`Failed to add move: ${san}`);
      }

      moves.push(move);
    });

    const variationMove = addMove(history, 'Bc4', moves[1]);

    expect(variationMove).not.toBeNull();
    expect(history.moves).toHaveLength(4);

    expect(moves[2].variations).toHaveLength(1);
    expect(moves[2].variations[0][0]).toBe(variationMove);

    expect(variationMove?.previous).toBe(moves[1]);
    expect(moves[1].next).toBe(moves[2]);
  });

  it('Has correct return type', () => {
    expectTypeOf(addMove).returns.toEqualTypeOf<PgnMove | null>();
  });
});
