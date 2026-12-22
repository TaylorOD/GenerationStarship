import { cpSync } from 'node:fs';
for (const file of [
	'index.html',
	'index2.html',
	'play.html',
	'guide.html',
	'game.html',
	'mobile-title.png',
	'test.mp3',
	'styles',
	'patchnotes.html',
	'patch1notes.html',
	'patch2notes.html',
])
	cpSync(file, 'dist/' + file, { recursive: true });
