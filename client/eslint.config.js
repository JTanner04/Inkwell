// Core checks with JSX parsing; no additional application dependencies.
export default [
  { ignores: ["dist/**", "node_modules/**"] },
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      ecmaVersion: "latest", sourceType: "module",
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { window: "readonly", document: "readonly", localStorage: "readonly", fetch: "readonly", console: "readonly", setTimeout: "readonly", clearTimeout: "readonly" },
    },
    rules: {
      "no-undef": "error",
      // JSX component names are consumed by the JSX transform.
      "no-unused-vars": ["error", { varsIgnorePattern: "^[A-Z]", argsIgnorePattern: "^_" }],
      "no-unreachable": "error", "no-constant-condition": "error", "no-dupe-args": "error",
      "no-dupe-keys": "error", "no-duplicate-case": "error", "no-func-assign": "error",
      "no-import-assign": "error", "no-unexpected-multiline": "error", "valid-typeof": "error",
      "constructor-super": "error", "eqeqeq": ["error", "always"],
    },
  },
];
