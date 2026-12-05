import { existsSync } from "node:fs";
import { join } from "node:path";

import type { NextConfig } from "next";

/**
 * The résumé appears on the site only once its file is in public/. The check runs when the
 * site builds (or the dev server starts), so adding the PDF needs a rebuild or restart.
 */
const RESUME = "/kautuk-jain-resume.pdf";
const hasResume = existsSync(join(process.cwd(), "public", RESUME));

const nextConfig: NextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_RESUME_URL: hasResume ? RESUME : "",
  },
};

export default nextConfig;
