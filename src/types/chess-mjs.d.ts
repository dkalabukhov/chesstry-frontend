declare module 'chess.mjs/src/Chess.js' {
  export type Color = 'w' | 'b';

  export type Piece = 'p' | 'n' | 'b' | 'r' | 'q' | 'k';

  export interface MoveInput {
    from: string;
    to: string;
    promotion?: Piece;
  }

  export interface Move extends MoveInput {
    color: Color;
    flags: string;
    piece: Piece;
    captured?: Piece;
    san: string;
  }

  export interface ChessOptions {
    chess960?: boolean;
  }

  export interface MoveOptions {
    sloppy?: boolean;
    strict?: boolean;
  }

  export interface ChessInstance {
    move(notation: string | MoveInput | Move, options?: MoveOptions): Move | null;

    fen(): string;

    game_over(): boolean;
    in_draw(): boolean;
    in_stalemate(): boolean;
    insufficient_material(): boolean;
    in_threefold_repetition(): boolean;
    in_checkmate(): boolean;
    in_check(): boolean;
  }

  export const Chess: {
    new (fen?: string, options?: ChessOptions): ChessInstance;
    new (options?: ChessOptions): ChessInstance;
  };
}
