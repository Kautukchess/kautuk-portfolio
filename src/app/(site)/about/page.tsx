import { PortfolioPage } from "@/components/portfolio-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "About — Kautuk Jain",
  "Kautuk Jain, SDE-2 web developer: 5+ years building Next.js and React products, WordPress sites, and Shopify and WooCommerce stores.",
);

export default function Page() {
  return <PortfolioPage focus="about" />;
}
