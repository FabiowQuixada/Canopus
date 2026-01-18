import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import react from 'eslint-plugin-react';

const eslintConfig = defineConfig([
	...nextVitals,
	...nextTs,
	// Override default ignores of eslint-config-next.
	globalIgnores([
		// Default ignores of eslint-config-next:
		'.next/**',
		'out/**',
		'build/**',
		'next-env.d.ts',
	]),
	{
		plugins: {
			react,
		},
		settings: {
			react: {
				version: 'detect',
			},
		},
		rules: {
			'space-before-blocks': ['error', 'always'],
			'space-infix-ops': ['error'],
			'no-console': ['off'],
			'indent': ['error', 'tab'],
			'quotes': ['error', 'single'],
			'semi': ['error', 'always'],
			'eol-last': ['error', 'always'],
			'no-shadow' : ['error'],
			'complexity': ['warn'],
			'no-trailing-spaces': ['error', { 'skipBlankLines': false }],
			'no-var': ['error'],
			'prefer-const': ['error'],
			'no-extra-parens': ['error'],
			'strict': ['error'],
			'no-mixed-requires': ['error'],
			'comma-spacing': ['error'],
			'max-depth': ['error'],
			'object-curly-spacing': ['error', 'always'],
			'@typescript-eslint/no-unused-vars': [
				'error',
				{
					argsIgnorePattern: '^_',
					varsIgnorePattern: '^_',
				},
			],

			'react/jsx-one-expression-per-line': ['error', { allow: 'none' }],
		},
	},
	{
		files: ['**/*.cjs'],
		rules: {
			'@typescript-eslint/no-require-imports': 'off',
		},
	},
]);

export default eslintConfig;
