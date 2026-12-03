import type { ReactNode } from "react";

import { Knight } from "@/components/board-version/knight";

const FILES = "abcdefgh";

/** One horizontal band of the page-board. The gutter shows the rank and the knight's move. */
export function Rank({
  id,
  rank,
  move,
  square,
  labelledBy,
  className = "",
  children,
}: {
  id: string;
  rank: number | null;
  move: string;
  square: string | null;
  labelledBy: string;
  className?: string | undefined;
  children: ReactNode;
}) {
  const file = square ? FILES.indexOf(square.charAt(0)) + 1 : 0;

  return (
    <section
      id={id}
      className={`rank ${className}`}
      aria-labelledby={labelledBy}
      data-rank={rank}
      data-square={square ?? undefined}
    >
      <p className="rank-label" aria-hidden="true">
        <b>{rank}</b>
        <span>{move}</span>
      </p>
      {square && className.indexOf("rank-hero") === -1 ? (
        <div className="board-square" style={{ gridColumn: `${file} / span 1` }} aria-hidden="true">
          <small>{square}</small>
          <Knight size="small" />
        </div>
      ) : null}
      {children}
    </section>
  );
}
