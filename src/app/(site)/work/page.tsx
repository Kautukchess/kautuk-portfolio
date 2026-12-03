import { PortfolioPage } from "@/components/portfolio-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Work — Kautuk Jain",
  "Web projects written up as annotated chess games: the position, the move chosen, the move turned down, and the result.",
);

export default function Page() {
  return <PortfolioPage focus="work" />;
}
