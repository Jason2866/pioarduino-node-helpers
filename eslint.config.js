const js = require('@eslint/js');
const globals = require('globals');
const { importX } = require('eslint-plugin-import-x');

module.exports = [
  js.configs.recommended,
  importX.flatConfigs.errors,
  importX.flatConfigs.warnings,
  {
    linterOptions: {
      reportUnusedDisableDirectives: 'off',
    },
    languageOptions: {
      ecmaVersion: 13,
      sourceType: 'module',
      globals: {
        ...globals.es2015,
        ...globals.node,
        atom: true,
        document: false,
        escape: false,
        navigator: false,
        unescape: false,
        window: false,
        PACKAGE_VERSION: false,
      },
    },
    rules: {
      curly: ['warn', 'all'],
      'linebreak-style': ['error', 'unix'],
      'no-console': ['error', { allow: ['warn', 'error', 'info'] }],
      'prefer-const': 'error',
      quotes: ['error', 'single', 'avoid-escape'],
      semi: ['error', 'always'],
      'sort-imports': [
        'warn',
        {
          ignoreCase: false,
          ignoreMemberSort: false,
          memberSyntaxSortOrder: ['none', 'all', 'multiple', 'single'],
        },
      ],
      'no-useless-escape': 'off',
      'no-empty': ['warn', { allowEmptyCatch: true }],
      'require-atomic-updates': 'off',
      // Keep the pre-ESLint-10 defaults of eslint:recommended
      'no-unused-vars': ['error', { caughtErrors: 'none' }],
      'no-useless-assignment': 'off',
      'preserve-caught-error': 'off',
    },
  },
];
