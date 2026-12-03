import type { Metadata } from "next";

/** Title, description and the matching Open Graph and Twitter tags for one page. */
export function pageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary", title, description },
  };
}
