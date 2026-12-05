/*
 * A small 5 × 5 corner of a chessboard showing how one piece moves: the piece's square is
 * filled, the squares it can reach carry a dot. When its card is pointed at, the dots play
 * in one by one, as if the piece were being shown its moves. Decorative (the card's text
 * says the same).
 */

export type Piece = "pawn" | "rook" | "knight" | "bishop" | "queen" | "king";

const SIZE = 5;
const CELL = 12;

/** Where the piece stands, and the squares it can reach (column, row; row 0 is the top). */
const MOVES: Record<Piece, { at: [number, number]; to: [number, number][] }> = {
  pawn: {
    at: [2, 3],
    to: [
      [2, 2],
      [2, 1],
    ],
  },
  rook: {
    at: [2, 2],
    to: [
      [2, 0],
      [2, 1],
      [2, 3],
      [2, 4],
      [0, 2],
      [1, 2],
      [3, 2],
      [4, 2],
    ],
  },
  knight: {
    at: [2, 2],
    to: [
      [1, 0],
      [3, 0],
      [0, 1],
      [4, 1],
      [0, 3],
      [4, 3],
      [1, 4],
      [3, 4],
    ],
  },
  bishop: {
    at: [2, 2],
    to: [
      [1, 1],
      [0, 0],
      [3, 1],
      [4, 0],
      [3, 3],
      [4, 4],
      [1, 3],
      [0, 4],
    ],
  },
  queen: {
    at: [2, 2],
    to: [
      [2, 0],
      [2, 1],
      [2, 3],
      [2, 4],
      [0, 2],
      [1, 2],
      [3, 2],
      [4, 2],
      [0, 0],
      [1, 1],
      [3, 3],
      [4, 4],
      [4, 0],
      [3, 1],
      [1, 3],
      [0, 4],
    ],
  },
  king: {
    at: [2, 2],
    to: [
      [2, 1],
      [3, 1],
      [3, 2],
      [3, 3],
      [2, 3],
      [1, 3],
      [1, 2],
      [1, 1],
    ],
  },
};

const CELLS = Array.from(
  { length: SIZE * SIZE },
  (_, i) => [i % SIZE, Math.floor(i / SIZE)] as const,
);

export function MoveDiagram({ piece }: { piece: Piece }) {
  const { at, to } = MOVES[piece];
  const span = SIZE * CELL;
  return (
    <svg className="move-diagram" viewBox={`0 0 ${span} ${span}`} aria-hidden="true">
      {CELLS.map(([c, r]) =>
        (c + r) % 2 === 1 ? (
          <rect
            key={`${c}-${r}`}
            className="move-sq-dark"
            x={c * CELL}
            y={r * CELL}
            width={CELL}
            height={CELL}
          />
        ) : null,
      )}
      <rect className="move-frame" x="0.5" y="0.5" width={span - 1} height={span - 1} />
      <rect
        className="move-piece"
        x={at[0] * CELL + 2}
        y={at[1] * CELL + 2}
        width={CELL - 4}
        height={CELL - 4}
      />
      {to.map(([c, r], i) => (
        <circle
          key={`${c}-${r}`}
          className="move-dot"
          style={{ "--i": i } as React.CSSProperties}
          cx={c * CELL + CELL / 2}
          cy={r * CELL + CELL / 2}
          r="2"
        />
      ))}
    </svg>
  );
}
