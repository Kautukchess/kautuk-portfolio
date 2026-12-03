import { PortfolioPage } from "@/components/portfolio-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Approach — Kautuk Jain",
  "A practical web-engineering rhythm: understand the problem, weigh the trade-offs, and deliver carefully.",
);

export default function Page() {
  return <PortfolioPage focus="approach" />;
}
