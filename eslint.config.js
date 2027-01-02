import eslint from '@eslint/js'
import next from '@next/eslint-plugin-next'
import reactQuery from '@tanstack/eslint-plugin-query'
import prettierConfig from 'eslint-config-prettier'
import importPlugin from 'eslint-plugin-import'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import storybook from 'eslint-plugin-storybook'
import { defineConfig, globalIgnores } from 'eslint/config'
import { configs as tseslintConfigs } from 'typescript-eslint'

import { rules } from './scripts/eslint/local-rules.js'

const componentLayers = ['designSystem', 'presentationals', 'container', 'pages']
const restrictedPaths = [{ name: 'next/link', message: 'Import Link from @/i18n/navigation to preserve the locale.' }]

const vitestFiles = ['**/*.{test,spec}.?(c|m)[jt]s?(x)', 'tests/setup*.ts']
const vitestGlobals = [
  'suite',
  'test',
  'describe',
  'it',
  'expect',
  'expectTypeOf',
  'assert',
  'assertType',
  'chai',
  'vi',
  'vitest',
  'beforeAll',
  'afterAll',
  'beforeEach',
  'afterEach',
  'aroundEach',
  'aroundAll',
  'onTestFailed',
  'onTestFinished',
]

export default defineConfig(
  globalIgnores([
    './public',
    './dist',
    './.next',
    './.next-e2e',
    './coverage',
    './storybook-static',
    '**/*.generated.d.ts',
    './next-env.d.ts',
    './playwright-report',
    './test-results',
    './playwright/.auth',
    './.pnpm',
    './.pnpm-store',
  ]),

  eslint.configs.recommended,

  tseslintConfigs.strictTypeChecked,
  tseslintConfigs.stylisticTypeChecked,

  importPlugin.flatConfigs.typescript,
  importPlugin.flatConfigs.warnings,

  react.configs.flat.recommended,
  react.configs.flat['jsx-runtime'],

  reactHooks.configs.flat['recommended-latest'],

  jsxA11y.flatConfigs.recommended,

  next.configs['core-web-vitals'],

  storybook.configs['flat/recommended'],

  reactQuery.configs['flat/recommended'],

  prettierConfig,

  {
    files: vitestFiles,
    ignores: ['e2e/**'],
    languageOptions: {
      globals: Object.fromEntries(vitestGlobals.map((name) => [name, 'readonly'])),
    },
  },

  {
    ignores: [...vitestFiles, '!e2e/**'],
    rules: {
      'no-restricted-globals': ['error', ...vitestGlobals],
    },
  },

  {
    languageOptions: {
      parserOptions: {
        projectService: true,
      },
    },

    settings: {
      react: {
        version: 'detect',
      },
    },

    plugins: { local: { rules } },

    rules: {
      eqeqeq: ['error', 'always', { null: 'ignore' }],
      'func-style': ['error', 'expression'],
      'prefer-arrow-callback': 'error',
      'func-names': ['error', 'never'],
      'arrow-body-style': ['error', 'as-needed'],
      'object-shorthand': 'warn',
      'no-console': 'error',
      'no-param-reassign': ['error', { props: false }],
      'max-depth': ['error', { max: 3 }],

      'react-hooks/exhaustive-deps': 'error',
      'react/function-component-definition': [
        'error',
        { namedComponents: 'arrow-function', unnamedComponents: 'arrow-function' },
      ],
      'react/jsx-curly-brace-presence': ['error', { props: 'never', children: 'never' }],
      'react/jsx-key': ['error', { checkFragmentShorthand: true }],
      'react/jsx-no-useless-fragment': ['error', { allowExpressions: true }],
      'react/no-unstable-nested-components': ['error', { allowAsProps: true }],
      'react/jsx-handler-names': [
        'error',
        {
          eventHandlerPrefix: 'handle',
          eventHandlerPropPrefix: 'on',
          checkLocalVariables: true,
        },
      ],

      '@typescript-eslint/naming-convention': [
        'error',
        {
          selector: 'typeParameter',
          format: ['PascalCase'],
          custom: {
            regex: '^[A-Za-z]{3,}',
            match: true,
          },
        },
      ],
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
          destructuredArrayIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/explicit-module-boundary-types': 'error',
      '@typescript-eslint/no-confusing-void-expression': ['error', { ignoreArrowShorthand: true }],
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      '@typescript-eslint/prefer-nullish-coalescing': ['error', { ignorePrimitives: true }],
      '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
      '@typescript-eslint/consistent-type-imports': ['error', { prefer: 'no-type-imports' }],
      '@typescript-eslint/no-misused-promises': [
        'error',
        {
          checksVoidReturn: {
            attributes: false,
            properties: false,
          },
        },
      ],
      '@typescript-eslint/no-shadow': 'error',
      '@typescript-eslint/switch-exhaustiveness-check': ['error', { considerDefaultExhaustiveForUnions: true }],

      'local/no-alias-in-same-dir': 'error',

      '@typescript-eslint/no-restricted-imports': ['error', { paths: restrictedPaths }],
    },
  },

  ...componentLayers.map((layer, index) => {
    const higherLayers = componentLayers.slice(index + 1)
    const patterns = [
      {
        group: ['../*', '**/../*'],
        message: 'Use @/ for imports outside the component folder.',
      },
    ]
    if (higherLayers.length) {
      patterns.push({
        group: higherLayers.map((name) => `@/components/${name}/**`),
        message: `Components in ${layer} cannot import from ${higherLayers.join(', ')}.`,
      })
    }

    return {
      files: [`components/${layer}/**/*`],
      rules: {
        '@typescript-eslint/no-restricted-imports': ['error', { paths: restrictedPaths, patterns }],
      },
    }
  }),

  {
    files: ['**/*.js'],
    extends: [tseslintConfigs.disableTypeChecked],
    rules: {
      '@typescript-eslint/explicit-module-boundary-types': 'off',
    },
  },
)
