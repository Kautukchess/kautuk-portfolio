import { PortfolioPage } from "@/components/portfolio-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Contact — Kautuk Jain",
  "Contact Kautuk Jain about web engineering roles and thoughtful web or eCommerce delivery.",
);

export default function Page() {
  return <PortfolioPage focus="contact" />;
}
