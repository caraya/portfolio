import pluginJs from "@eslint/js";
import json from "@eslint/json";
import tseslint from "typescript-eslint";
import eslintPluginAstro from "eslint-plugin-astro";
import * as astroEslintParser from "astro-eslint-parser";

export default [
  // 1. Global Ignores (keeps dependencies and build files clean)
  {
    ignores: ["dist/**", "public/**", ".astro/**", "node_modules/**"]
  },

  // 2. JavaScript & TypeScript Core Rules (Scoped ONLY to src/)
  {
    files: ["src/**/*.{js,ts,jsx,tsx}"],
    languageOptions: {
      parser: tseslint.parser,
    },
    rules: {
      ...pluginJs.configs.recommended.rules,
      ...tseslint.configs.recommended.rules,
    }
  },

  // 3. Astro Framework Rules (Scoped ONLY to src/)
  {
    files: ["src/**/*.astro"],
    plugins: {
      astro: eslintPluginAstro
    },
    languageOptions: {
      parser: astroEslintParser,
      parserOptions: {
        parser: tseslint.parser,
        extraFileExtensions: [".astro"],
      },
    },
    rules: {
      ...eslintPluginAstro.configs.recommended.rules,
    },
  },

  // 4. JSON Rules
  {
    ...json.configs.recommended,
    files: ["**/*.json"],
    ignores: ["package-lock.json"],
    language: "json/json",
  }
];
