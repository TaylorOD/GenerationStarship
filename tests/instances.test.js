import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createInstance } from '../scripts/instance.js';
test('independent games own their saves, clocks and inputs', async (t) => {
	const a = createInstance(),
		b = createInstance();
	t.after(() => a.stop());
	t.after(() => b.stop());
	const [first, second] = await Promise.all([
		a.step({ clicks: 12, ms: 5000, snapshot: true }),
		b.step({ clicks: 4, ms: 1000 }),
	]);
	assert.deepEqual(
		[first.ticks, first.clips, second.ticks, second.clips],
		[500, 12, 100, 4],
	);
	const restored = createInstance(first);
	t.after(() => restored.stop());
	assert.equal((await restored.step()).clips, 12);
	await a.step({ clicks: 5 });
	assert.equal((await restored.step()).clips, 12);
	assert.equal((await b.step()).clips, 4);
});
