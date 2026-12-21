import test from 'node:test';
import assert from 'node:assert/strict';
import { startGame } from '../dist/src/simulation.js';
import { headless } from '../dist/src/headless.js';
import { ManualClock, useClock, stopClock } from '../dist/src/scheduler.js';
import {
	business,
	computer,
	industry,
	run,
	research,
} from '../dist/src/state.js';
import { batchPrice } from '../dist/src/prices.js';
import {
	calculateOperations,
	calculateTrust,
	addMem,
} from '../dist/src/computing.js';
import { clipClick, makeClipper } from '../dist/src/clippers.js';
import { buyAds, sellClips } from '../dist/src/sales.js';
import { manageProjects } from '../dist/src/projects.js';
import { formatCompactNumber } from '../dist/src/numbers.js';
import { formatDuration } from '../dist/src/clock.js';
test.beforeEach(() => {
	useClock(new ManualClock());
	startGame(headless());
});
test.afterEach(stopClock);
test('bulk prices sum successive levels', () => {
	assert.equal(batchPrice(2, 3, 2, 10), 500);
	for (const [power, scale] of [
		[2.25, 1e6],
		[2.78, 1e8],
		[2.54, 1e7],
	])
		assert.equal(
			batchPrice(9, 100, power, scale),
			Array.from({ length: 100 }, (_, i) => scale * (10 + i) ** power).reduce(
				(a, b) => a + b,
			),
		);
});
test('wire limits output and sales cannot exceed inventory', () => {
	clipClick(1500);
	assert.equal(business.clips, 1000);
	assert.equal(business.wire, 0);
	sellClips(1200);
	assert.equal(business.funds, 250);
	assert.equal(business.unsoldClips, 0);
	assert.equal(business.clipsSold, 1000);
});
test('clipper and marketing upgrades debit the listed price', () => {
	buyAds();
	assert.equal(business.marketingLevel, 1);
	business.funds = 105;
	makeClipper();
	assert.equal(business.clipperCost, 6.1);
	buyAds();
	assert.equal(business.marketingLevel, 2);
	assert.equal(business.adCost, 200);
	assert.equal(business.funds, 0);
});
test('memory caps ordinary operations and a swarm upgrade uses one gift', () => {
	computer.standardOps = 999.95;
	computer.processors = 20;
	calculateOperations();
	assert.equal(computer.standardOps, 1000);
	run.humanFlag = 0;
	industry.swarmGifts = 1;
	addMem();
	assert.equal(industry.swarmGifts, 0);
	assert.equal(computer.memory, 2);
});
test('trust thresholds follow the original sequence', () => {
	business.clips = 2999;
	const initial = computer.trust;
	calculateTrust();
	assert.equal(computer.trust, initial);
	for (const target of [3000, 5000, 8000, 13000, 21000]) {
		assert.equal(computer.nextTrust, target);
		business.clips = target;
		calculateTrust();
	}
	assert.equal(computer.trust, initial + 5);
});
test('project cost, boost and unlock order', () => {
	business.clipmakerLevel = 1;
	computer.operations = 749;
	manageProjects();
	assert.equal(research.project1.cost(), false);
	computer.operations = computer.standardOps = 750;
	manageProjects();
	assert.ok(research.project1.cost());
	research.project1.effect();
	manageProjects();
	assert.equal(computer.standardOps, 0);
	assert.equal(business.clipperBoost, 1.25);
	assert.ok(research.activeProjects.includes(research.project4));
});
test('formatting at unit and time boundaries', () => {
	assert.equal(formatCompactNumber(999), '999 ');
	assert.equal(formatCompactNumber(1000), '1.00 thousand');
	assert.equal(formatDuration(366101), '1 hour 1 minute 1.01 seconds');
});
