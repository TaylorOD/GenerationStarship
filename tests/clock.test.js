import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
	ManualClock,
	every,
	later,
	useClock,
	stopClock,
} from '../dist/src/scheduler.js';
test('timer ordering, cancellation and shutdown', () => {
	const clock = new ManualClock();
	useClock(clock);
	const calls = [];
	const cancel = every(() => calls.push('tick'), 10);
	later(() => {
		calls.push('once');
		cancel();
	}, 20);
	clock.advance(19);
	assert.deepEqual(calls, ['tick']);
	clock.advance(100);
	assert.deepEqual(calls, ['tick', 'tick', 'once']);
	assert.equal(clock.pending, 0);
	every(() => {}, 100);
	stopClock();
	assert.equal(clock.pending, 0);
});
