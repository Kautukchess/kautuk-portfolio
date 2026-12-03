import type { ReactNode } from "react";

import "@/styles/board.css";

const BOARD_FONTS =
  "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400;1,6..72,500&display=swap";

/** The board version keeps its own stylesheet and typefaces, apart from the main site. */
export default function BoardLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href={BOARD_FONTS} precedence="default" />
      {children}
    </>
  );
}
