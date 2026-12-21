import tseslint from 'typescript-eslint';
import globals from 'globals';
export default [
	{
		files: ['src/**/*.ts', 'tests/**/*.js', 'scripts/**/*.js'],
		languageOptions: { globals: { ...globals.browser, ...globals.node } },
		rules: {
			'no-undef': 'error',
			'no-var': 'error',
			'prefer-const': 'error',
			'no-unused-vars': 'error',
			'no-unreachable': 'error',
			'no-dupe-keys': 'error',
			'no-redeclare': 'error',
			'no-implicit-globals': 'error',
			'no-constant-condition': 'error',
		},
	},
	{
		files: ['src/**/*.ts'],
		languageOptions: { parser: tseslint.parser },
		plugins: { '@typescript-eslint': tseslint.plugin },
		rules: {
			'no-undef': 'off',
			'no-unused-vars': 'off',
			'@typescript-eslint/no-unused-vars': 'error',
			'@typescript-eslint/no-explicit-any': 'error',
		},
	},
];
