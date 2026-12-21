import { performance } from 'node:perf_hooks';
import { startGame } from '../dist/src/simulation.js';
import { headless } from '../dist/src/headless.js';
import { ManualClock, useClock, stopClock } from '../dist/src/scheduler.js';
import { business, computer, fleet, industry, run } from '../dist/src/state.js';
import { load } from '../dist/src/storage.js';
import assert from 'node:assert/strict';
let seed = 17;
Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const clock = new ManualClock();
useClock(clock);
const data = new Map();
startGame(headless(data));
business.clips = 100;
business.clipmakerLevel = 1;
computer.compFlag = 1;
function sample(label) {
	const times = [];
	for (let i = 0; i < 6; i++) {
		const before = performance.now();
		clock.advance(10000);
		if (i) times.push(performance.now() - before);
	}
	times.sort((a, b) => a - b);
	console.log(
		label,
		'median ms per 1000 ticks',
		times[2].toFixed(1),
		'slowest',
		times.at(-1).toFixed(1),
	);
}
sample('opening');
run.humanFlag = 0;
industry.factoryLevel = 2;
industry.farmLevel = 10;
industry.harvesterLevel = 2;
industry.wireDroneLevel = 2;
sample('industry');
fleet.spaceFlag = 1;
fleet.probeCount = 100;
fleet.probeSpeed = 1;
fleet.probeRep = 1;
sample('space');
function heap() {
	global.gc();
	return process.memoryUsage().heapUsed;
}
const before = heap();
for (let i = 0; i < 100; i++) {
	load();
	clock.advance(1000);
}
const delta = heap() - before;
console.log(
	'100 reloads, retained KiB',
	Math.round(delta / 1024),
	'timers',
	clock.pending,
	'storage keys',
	data.size,
);
assert.ok(delta < 8 * 1024 * 1024, 'more than 8 MiB retained');
assert.equal(clock.pending, 7);
assert.ok(data.size <= 8);
stopClock();
assert.equal(clock.pending, 0);
