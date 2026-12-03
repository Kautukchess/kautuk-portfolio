import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import prettier from "eslint-plugin-prettier/recommended";

const config = [
  { ignores: [".next", "out", "node_modules", "next-env.d.ts", "docs"] },
  ...nextVitals,
  ...nextTypescript,
  prettier,
];

export default config;
