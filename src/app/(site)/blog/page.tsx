import { redirect } from "next/navigation";

/**
 * The blog is hidden until a real post exists (see `sections` in content/portfolio.ts), so an
 * old /blog link lands on the home page instead of a missing section.
 */
export default function Page() {
  redirect("/");
}
