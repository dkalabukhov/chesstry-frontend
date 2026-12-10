declare module 'cm-pgn' {
  import type { Move as ChessMove } from 'chess.mjs/src/Chess.js';

  export interface PgnOptions {
    sloppy?: boolean;
    chess960?: boolean;
  }

  export interface PgnHeader {
    tags: Record<string, string>;
    clear(): void;
    render(): string;
  }

  export interface PgnMove extends ChessMove {
    fen: string;
    uci: string;
    ply: number;

    previous: PgnMove | null;
    next?: PgnMove;

    variation: PgnMove[];
    variations: PgnMove[][];

    nags?: number[];
    startingComments?: string[];
    comments?: string[];

    gameOver?: boolean;
    inDraw?: boolean;
    inStalemate?: boolean;
    insufficientMaterial?: boolean;
    inThreefoldRepetition?: boolean;
    inCheckmate?: boolean;
    inCheck?: boolean;
  }

  export interface ValidatedMove extends ChessMove {
    fen: string;
    uci: string;

    gameOver?: boolean;
    inDraw?: boolean;
    inStalemate?: boolean;
    insufficientMaterial?: boolean;
    inThreefoldRepetition?: boolean;
    inCheckmate?: boolean;
    inCheck?: boolean;
  }

  export interface HistoryOptions {
    setUpFen?: string | null;
    sloppy?: boolean;
    chess960?: boolean;
  }

  export class History {
    constructor(historyString?: string | null, props?: HistoryOptions);

    props: {
      setUpFen: string | null;
      sloppy: boolean;
      chess960: boolean;
    };

    moves: PgnMove[];
    gameComment?: string[];

    clear(): void;
    historyToMove(move: PgnMove): PgnMove[];

    validateMove(
      notation: string,
      previous?: PgnMove | null,
      sloppy?: boolean,
    ): ValidatedMove | null;

    addMoveAtStart(notation: string, sloppy?: boolean): PgnMove;

    addMove(
      notation: string,
      previous?: PgnMove | null | 'start',
      sloppy?: boolean,
    ): PgnMove;

    render(renderComments?: boolean, renderNags?: boolean): string;
  }

  export class Pgn {
    constructor(pgnString?: string, props?: PgnOptions);

    props: PgnOptions;
    header: PgnHeader;
    history: History;
    gameComment?: string[];

    wrap(str: string, maxLength: number): string;

    render(
      renderHeader?: boolean,
      renderComments?: boolean,
      renderNags?: boolean,
    ): string;
  }
}

declare module 'cm-pgn/src/PgnList.js' {
  import type { Pgn, PgnOptions } from 'cm-pgn';

  export class PgnList {
    constructor(pgnsString?: string);

    pgns: string[];

    static splitPgns(text: string): string[];

    static parse(text: string, props?: PgnOptions): Pgn[];

    fetch(url: string): Promise<void>;
  }
}

declare module 'cm-pgn/src/Header.js' {
  export const TAGS: {
    Event: 'Event';
    Site: 'Site';
    Date: 'Date';
    Round: 'Round';
    White: 'White';
    Black: 'Black';
    Result: 'Result';
    SetUp: 'SetUp';
    FEN: 'FEN';
    Variant: 'Variant';
    [key: string]: string;
  };

  export class Header {
    constructor(headerString?: string);

    tags: Record<string, string>;

    clear(): void;
    render(): string;
  }
}
