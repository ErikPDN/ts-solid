import { configs } from "@eslint/js";
import { configs as _configs, parser as _parser, plugin } from "typescript-eslint";
import prettierPlugin from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";

export default [
  configs.recommended,
  ..._configs.recommended,
  // Você precisará usar o novo plugin/config do Prettier para ESLint v9.
  // Consulte a documentação do eslint-plugin-prettier para ESLint v9.
  // Exemplo (pode variar dependendo da versão e configuração):
  {
    plugins: {
      prettier: prettierPlugin,
    },
    rules: {
      "prettier/prettier": "error",
    },
  },
  prettierConfig, // Pode ser necessário incluir a config também
  {
    // Configurações específicas do seu projeto ou overrides
    languageOptions: {
      parser: _parser,
      parserOptions: {
        ecmaVersion: 11,
        sourceType: "module",
      },
    },
    plugins: {
      "@typescript-eslint": plugin,
    },
    rules: {
      // Suas regras personalizadas aqui
      // Exemplo: '@typescript-eslint/no-unused-vars': 'warn',
    },
  },
  // Outras configurações em arrays separados, se necessário
];
