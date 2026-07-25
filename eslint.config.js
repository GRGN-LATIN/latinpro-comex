import js from '@eslint/js';
import eslintConfigPrettier from 'eslint-config-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist', 'node_modules', 'coverage'] },

  // Código da aplicação: regras type-aware ligadas.
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommendedTypeChecked,
      // No react-hooks 7 os configs de flat config vivem sob `configs.flat`;
      // `configs['recommended-latest']` na raiz ainda é o formato eslintrc antigo.
      reactHooks.configs.flat['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2023,
      globals: globals.browser,
      parserOptions: {
        // Usa os tsconfig.*.json do projeto para resolver tipos.
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },

  // vite.config.ts roda em Node, não no browser.
  {
    files: ['vite.config.ts'],
    languageOptions: { globals: globals.node },
    rules: { 'react-refresh/only-export-components': 'off' },
  },

  // Este próprio arquivo: fora de qualquer tsconfig, então sem type-checking.
  {
    files: ['**/*.js'],
    extends: [js.configs.recommended, tseslint.configs.disableTypeChecked],
    languageOptions: { globals: globals.node },
  },

  // Por último, para desligar tudo que conflita com o Prettier.
  eslintConfigPrettier,
);
