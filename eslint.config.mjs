import astro from "eslint-plugin-astro"
import reactHooks from "eslint-plugin-react-hooks"
import { defineConfig, globalIgnores } from "eslint/config"
import tseslint from "typescript-eslint"

export default defineConfig([
  globalIgnores(["dist/**", ".astro/**", "ds-bundle/**", ".ds-sync/**"]),
  tseslint.configs.recommended,
  astro.configs.recommended,
  { files: ["**/*.{ts,tsx}"], ...reactHooks.configs.flat.recommended },
  {
    // Vendor snippets, pasted as published.
    files: ["**/Analytics.astro", "**/Analytics.astro/*"],
    rules: {
      "prefer-rest-params": "off",
      "prefer-spread": "off",
      "@typescript-eslint/no-unused-expressions": "off",
    },
  },
])
