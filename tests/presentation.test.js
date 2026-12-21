import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculate, property } from '../dist/src/presentation.js';
test('a tick reads pending values and paints only the final result', () => {
	const writes = [];
	const field = property(
		() => writes.at(-1),
		(value) => writes.push(value),
	);
	calculate(() => {
		field.set(1);
		calculate(() => field.set(2));
		assert.equal(field.get(), 2);
		assert.deepEqual(writes, []);
	});
	assert.deepEqual(writes, [2]);
	assert.throws(() =>
		calculate(() => {
			field.set(3);
			throw Error('failed tick');
		}),
	);
	field.set(4);
	assert.deepEqual(writes, [2, 3, 4]);
});
