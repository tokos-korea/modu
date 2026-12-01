import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist', 'legacy', 'image', 'node_modules', 'playwright-report', 'test-results'] },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [js.configs.recommended, ...tseslint.configs.strict],
    languageOptions: {
      ecmaVersion: 2023,
      globals: { ...globals.browser },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      // 원본 HTML 의 innerHTML 패턴이 재발하지 않도록 차단
      'no-restricted-properties': [
        'error',
        { property: 'innerHTML', message: 'innerHTML 대신 JSX 를 사용하세요 (XSS 방지).' },
        { property: 'outerHTML', message: 'outerHTML 대신 JSX 를 사용하세요 (XSS 방지).' },
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector: "JSXAttribute[name.name='dangerouslySetInnerHTML']",
          message: 'dangerouslySetInnerHTML 사용 금지 (XSS 방지).',
        },
      ],
    },
  },
  {
    files: ['vite.config.ts', 'playwright.config.ts', 'tests/**/*.ts', 'scripts/**/*.{ts,mjs}'],
    languageOptions: { globals: { ...globals.node } },
  },
);
