import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

export default [
  { ignores: ['dist/', 'playwright-report/', 'test-results/'] },
  js.configs.recommended,
  reactHooks.configs.flat.recommended,
  {
    files: ['src/**/*.{js,jsx}'],
    languageOptions: {
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { ...globals.browser, __COMMIT__: 'readonly' },
    },
  },
  { files: ['*.config.js', 'e2e/**/*.js'], languageOptions: { globals: globals.node } },
  { rules: { eqeqeq: 'error', 'prefer-const': 'error' } },
];
