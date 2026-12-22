import { test } from 'node:test';
import assert from 'node:assert/strict';
import { headless } from '../dist/src/headless.js';
import { startGame } from '../dist/src/simulation.js';
import { ManualClock, useClock, stopClock } from '../dist/src/scheduler.js';
import { business, run, fleet } from '../dist/src/state.js';
import { save, load } from '../dist/src/storage.js';
import {
	exportGame,
	readGame,
	importGame,
	previousSave,
} from '../dist/src/transfer.js';
test('transfer a game, preserve the previous game and roll back failed writes', () => {
	const data = new Map([
		['paperclips:theme', 'paper'],
		['unrelated', 'keep'],
	]);
	useClock(new ManualClock());
	const game = headless(data);
	try {
		startGame(game);
		business.clips = 41;
		fleet.probeTrust = 4;
		fleet.probeHarv = 3;
		run.prestigeS = 2;
		const log = ['Welcome', 'First message', 'Latest message'];
		const file = exportGame(log);
		business.clips = 81;
		run.prestigeS = 0;
		assert.ok(save());
		const before = new Map(data);
		for (const bad of [
			'{}',
			'broken',
			file.replace('"clips":41', '"clips":null'),
			file.replace('"messages":[', '"messages":[false,'),
		]) {
			assert.throws(() => importGame(bad, ['Current']));
			assert.deepEqual(data, before);
		}
		const write = game.storage.setItem;
		game.storage.setItem = (key, value) => {
			if (key === 'paperclips:v1:') throw Error('full');
			write(key, value);
		};
		assert.throws(() => importGame(file, ['Current']), /full/);
		assert.deepEqual(data, before);
		game.storage.setItem = write;
		importGame(file, ['Current']);
		assert.equal(readGame(previousSave()).records.saveGame.clips, 81);
		load();
		assert.equal(business.clips, 41);
		assert.equal(fleet.probeHarv, 3);
		assert.equal(JSON.parse(data.get('savePrestige')).prestigeS, 2);
		assert.deepEqual(JSON.parse(data.get('paperclips:messages:')), log);
		assert.equal(data.get('paperclips:theme'), 'paper');
		assert.equal(data.get('unrelated'), 'keep');
	} finally {
		stopClock();
	}
});
