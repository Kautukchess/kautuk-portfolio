import { PortfolioPage } from "@/components/portfolio-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Kautuk Jain — SDE-2 Web Developer",
  "SDE-2 web developer with 5+ years in Next.js, React, WordPress and Shopify. Product engineering for teams, fast sites and stores for businesses.",
);

export default function Page() {
  return <PortfolioPage />;
}
