import globals from "globals";
import pluginJs from "@eslint/js";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";
import jest from 'eslint-plugin-jest';


/** @type {import('eslint').Linter.Config[]} */
export default [
  {files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"]},
  {languageOptions: { globals: globals.browser }},
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,

  {
    settings: {
      'import/resolver': {
        typescript: {}, // This enables TypeScript resolution
      },
      react: {
        version: 'detect',
      },
    },
    plugins: { jest },
    rules: {
      // '@typescript-eslint/explicit-module-boundary-types': 'warn',
      'react/react-in-jsx-scope': 'off',
    },
    ignores: ["build/**/*"]
  }
];