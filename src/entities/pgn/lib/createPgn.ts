import { Pgn } from "cm-pgn";
import { TAGS } from 'cm-pgn/src/Header.js'

type Header = {
    event?: string;
    white?: string;
    black?: string;
}

export function createPgn({
    event,
    white,
    black
}: Header = {}) {
    const pgn = new Pgn();
    pgn.header.tags[TAGS.White] = white ?? '?';
    pgn.header.tags[TAGS.Black] = black ?? '?';
    pgn.header.tags[TAGS.Event] = event ?? '?';
    return pgn;
}