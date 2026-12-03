import { PortfolioPage } from "@/components/portfolio-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Blog — Kautuk Jain",
  "Notes by Kautuk Jain on store speed, headless Shopify builds, Core Web Vitals and reading code before changing it.",
);

export default function Page() {
  return <PortfolioPage focus="blog" />;
}
