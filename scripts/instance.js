import {
	Worker,
	isMainThread,
	parentPort,
	workerData,
} from 'node:worker_threads';
import { startGame } from '../dist/src/simulation.js';
import { headless } from '../dist/src/headless.js';
import { ManualClock, useClock, stopClock } from '../dist/src/scheduler.js';
import { business, run } from '../dist/src/state.js';
import { clipClick } from '../dist/src/clippers.js';
import { save } from '../dist/src/storage.js';

// Each worker owns its module state, random sequence, clock and storage.
export function createInstance({ seed = 19, records = [] } = {}) {
	const worker = new Worker(new URL(import.meta.url), {
		workerData: { seed, records },
	});
	let id = 0;
	const pending = new Map();
	let stopped = false;
	function close(reason) {
		stopped = true;
		for (const entry of pending.values()) entry.reject(reason);
		pending.clear();
	}
	worker.on('error', close);
	worker.on('exit', () => close(new Error('Simulation closed')));
	worker.on('message', ({ id, result }) => {
		pending.get(id)?.resolve(result);
		pending.delete(id);
	});
	function step({ clicks = 0, ms = 0, snapshot = false } = {}) {
		if (stopped) throw Error('Simulation closed');
		if (![clicks, ms].every((n) => Number.isSafeInteger(n) && n >= 0))
			throw RangeError('Expected nonnegative integers');
		return new Promise((resolve, reject) => {
			pending.set(++id, { resolve, reject });
			worker.postMessage({ id, clicks, ms, snapshot });
		});
	}
	return {
		step,
		async stop() {
			close(new Error('Simulation closed'));
			await worker.terminate();
		},
	};
}
if (!isMainThread && workerData?.records) {
	let seed = workerData.seed;
	Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
	const records = new Map(workerData.records);
	const clock = new ManualClock();
	useClock(clock);
	startGame(headless(records));
	parentPort.on('message', ({ id, clicks, ms, snapshot }) => {
		if (clicks) clipClick(clicks);
		clock.advance(ms);
		if (snapshot) save();
		parentPort.postMessage({
			id,
			result: {
				ticks: run.ticks,
				clips: business.clips,
				wire: business.wire,
				records: snapshot ? [...records] : undefined,
			},
		});
	});
	parentPort.on('close', stopClock);
}
