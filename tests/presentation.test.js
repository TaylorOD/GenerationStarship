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

import { bindOutput, paintBattle } from '../dist/src/render.js';
import { present } from '../dist/src/presentation.js';
test('a calculation never touches a screen, including new project cards and battle frames', () => {
	const events = [];
	const target = {
		style: {},
		disabled: false,
		textContent: 'before',
		remove() {
			events.push('removed');
		},
	};
	const guarded = new Proxy(target, {
		get(obj, key) {
			events.push('read');
			return obj[key];
		},
		set(obj, key, value) {
			events.push('paint');
			obj[key] = value;
			return true;
		},
	});
	const output = bindOutput(guarded);
	events.length = 0;
	calculate(() => {
		output.textContent = 'after';
		assert.equal(output.textContent, 'after');
		output.style.display = 'none';
		output.disabled = true;
		const card = bindOutput(undefined, () => {
			events.push('create');
			return target;
		});
		card.disabled = true;
		card.remove();
		present(() =>
			paintBattle(
				{
					width: 60,
					height: 40,
					getContext: () => ({
						clearRect() {
							events.push('clear');
						},
						fillRect() {
							events.push('ship');
						},
					}),
				},
				[{ x: 2, y: 3, color: 'white' }],
			),
		);
		assert.deepEqual(events, []);
	});
	assert.equal(target.textContent, 'after');
	assert.equal(target.style.display, 'none');
	assert.ok(events.includes('create'));
	assert.deepEqual(events.slice(-3), ['removed', 'clear', 'ship']);
});
