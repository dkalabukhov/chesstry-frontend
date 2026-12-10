import { describe, expect, it } from 'vitest';
import { createPgn } from '@/entities/pgn/lib';

describe('createPgn', () => {
  it('creates a PGN with all provided tags', () => {
    const pgn = createPgn({ event: 'Online Game', white: 'Me', black: 'Magnus' });
    const expected = `[Event "Online Game"]
[White "Me"]
[Black "Magnus"]

`;
    expect(pgn.render()).toBe(expected);
    expect(pgn.history.moves).toEqual([]);
  });

  it('creates a PGN with default tags', () => {
    const pgn = createPgn();
    const expected = `[Event "?"]
[White "?"]
[Black "?"]

`;
    expect(pgn.render()).toBe(expected);
    expect(pgn.history.moves).toEqual([]);
  });

  it('creates a PGN with single tag provided', () => {
    const pgn = createPgn({ white: 'Kasparov' });
    const expected = `[Event "?"]
[White "Kasparov"]
[Black "?"]

`;
    expect(pgn.render()).toBe(expected);
    expect(pgn.history.moves).toEqual([]);
  });
});
