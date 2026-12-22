import { test } from 'node:test';
import assert from 'node:assert/strict';
import { headless } from '../dist/src/headless.js';
import { startGame } from '../dist/src/simulation.js';
import { ManualClock, useClock, stopClock } from '../dist/src/scheduler.js';
import { unlockStrategy } from '../dist/src/strategy.js';
import { fleet, business, tournament } from '../dist/src/state.js';
import { save, load } from '../dist/src/storage.js';
test('upgrade old saves, recover a broken snapshot and preserve unreadable data', () => {
	const data = new Map();
	useClock(new ManualClock());
	startGame(headless(data));
	business.clips = 20;
	assert.ok(save());
	data.delete('paperclips:v1:');
	business.clips = 0;
	load();
	assert.equal(business.clips, 20);
	assert.ok(save());
	business.clips = 45;
	assert.ok(save());
	data.set('paperclips:v1:', '{');
	load();
	assert.equal(business.clips, 20);
	data.set('paperclips:backup:', '{}');
	data.set('saveGame', 'broken');
	load();
	assert.equal(save(), false);
	assert.equal(data.get('saveGame'), 'broken');
	stopClock();
});

test('each slot restores its own risk before the next quote, including legacy saves', () => {
	const clock = new ManualClock();
	useClock(clock);
	const game = headless();
	try {
		startGame(game);
		for (const [slot, choice] of [
			['1', 'hi'],
			['2', 'med'],
		]) {
			game.inputs.investmentRisk = choice;
			clock.advance(100);
			assert.ok(save(slot));
		}
		game.storage.removeItem('paperclips:v1:1');
		for (const [slot, choice] of [
			['1', 'hi'],
			['2', 'med'],
		]) {
			game.inputs.investmentRisk = 'low';
			load(slot);
			clock.advance(100);
			assert.equal(game.inputs.investmentRisk, choice);
		}
	} finally {
		stopClock();
	}
});

test('tournament picks follow the unlocked strategies in each slot', () => {
	const clock = new ManualClock();
	useClock(clock);
	const game = headless();
	try {
		startGame(game);
		tournament.pick = 1;
		assert.ok(save('1'));
		unlockStrategy(1);
		assert.ok(save('2'));
		for (const [slot, expected] of [
			['1', '10'],
			['2', '1'],
		]) {
			load(slot);
			assert.equal(game.inputs.strategy, expected);
			clock.advance(100);
			assert.equal(tournament.pick, expected);
		}
	} finally {
		stopClock();
	}
});

test('restore Harvester production and recover the missing trust from old saves', () => {
	const data = new Map();
	useClock(new ManualClock());
	try {
		startGame(headless(data));
		Object.assign(fleet, {
			probeTrust: 20,
			probeUsedTrust: 20,
			probeSpeed: 17,
			probeHarv: 3,
		});
		assert.ok(save());
		fleet.probeHarv = 0;
		load();
		assert.equal(fleet.probeHarv, 3);
		const old = JSON.parse(data.get('paperclips:v1:'));
		delete old.records.saveGame.probeHarv;
		for (const [used, expected] of [
			[20, 3],
			[17, 0],
			[25, 0],
		]) {
			old.records.saveGame.probeUsedTrust = used;
			data.set('paperclips:v1:', JSON.stringify(old));
			fleet.probeHarv = 9;
			load();
			assert.equal(fleet.probeHarv, expected);
			assert.equal(fleet.probeUsedTrust, 17 + expected);
		}
	} finally {
		stopClock();
	}
});
