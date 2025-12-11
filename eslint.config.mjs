import eslint from '@eslint/js'
import stylistic from '@stylistic/eslint-plugin'
import pluginVue from 'eslint-plugin-vue'
import tseslint from 'typescript-eslint'
import vueParser from 'vue-eslint-parser'
import jsonc from 'eslint-plugin-jsonc'

export default tseslint.config(
  // Global ignores
  {
    ignores: [
      '**/dist/**',
      '**/node_modules/**',
      '**/.turbo/**',
      '**/.nuxt/**',
      '**/.output/**',
      'archive/**'
    ]
  },

  // Base configurations
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  ...pluginVue.configs['flat/recommended'],
  ...jsonc.configs['flat/recommended-with-jsonc'],

  // JSON definition
  {
    files: ['**/*.json', '**/*.jsonc'],
    languageOptions: {
      parser: jsonc.parser
    },
    rules: {
      'jsonc/indent': ['error', 2],
      'jsonc/key-spacing': ['error', { beforeColon: false, afterColon: true }]
    }
  },

  // TypeScript definition
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.vue'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        extraFileExtensions: ['.vue'],
        sourceType: 'module'
      }
    }
  },

  // Vue definition
  {
    files: ['**/*.vue'],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tseslint.parser,
        sourceType: 'module'
      }
    }
  },

  // Stylistic & Custom Rules
  {
    plugins: {
      '@stylistic': stylistic
    },
    rules: {
      // Stylistic (Standard JS + Stroustrup)
      '@stylistic/indent': ['error', 2],
      '@stylistic/quotes': ['error', 'single'],
      '@stylistic/semi': ['error', 'never'],
      '@stylistic/brace-style': ['error', 'stroustrup'],
      '@stylistic/comma-dangle': ['error', 'never'],
      '@stylistic/no-multiple-empty-lines': ['error', { max: 1 }],
      '@stylistic/object-curly-spacing': ['error', 'always'],

      // TypeScript
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],

      // General
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-undef': 'off', // Nuxt auto-imports are handled by TypeScript

      // Vue overrides
      'vue/html-indent': ['error', 2],
      'vue/multi-word-component-names': 'off'
    }
  }
)
