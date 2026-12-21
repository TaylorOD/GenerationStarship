import globals from 'globals';
export default [
	{
		files: ['src/**/*.js', 'tests/**/*.js'],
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
];
