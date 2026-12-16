import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Scratch and the vendored design preview (reference only).
    ".superpowers/**",
    "docs/design/**",
  ]),
  // The contact API is left exactly as it was (see the redesign spec); its one `any` predates the redesign.
  { files: ["src/app/api/contact/route.ts"], rules: { "@typescript-eslint/no-explicit-any": "off" } },
]);

export default eslintConfig;
