import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
  {
    rules: {
      // Enforce no hardcoded text in JSX — content must come from content files
      "no-restricted-syntax": [
        "warn",
        {
          // Catch obvious multi-word string literals directly inside JSX elements
          // (single characters like punctuation are excluded for practicality)
          selector:
            "JSXExpressionContainer > Literal[value=/[a-zA-Z]{4,}/]",
          message:
            "Hardcoded text in JSX detected. Move copy to /content/site-content.ts.",
        },
      ],
    },
  },
]);

export default eslintConfig;
