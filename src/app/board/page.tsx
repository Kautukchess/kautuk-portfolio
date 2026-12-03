import { BoardPage } from "@/components/board-version/board-page";
import { pageMetadata } from "@/lib/metadata";

/** Second design option: the earlier "page is a chessboard" version, kept for comparison. */
export const metadata = {
  ...pageMetadata(
    "Kautuk Jain — SDE-2 Web Developer (board version)",
    "SDE-2 web developer with 5+ years in Next.js, React, WordPress and Shopify.",
  ),
  robots: { index: false },
};

export default function Page() {
  return <BoardPage />;
}
