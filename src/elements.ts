import { state } from './state.js';
import { ui } from './ui.js';
export function initElements() {
	for (const field of [
		'Symbol',
		'Amount',
		'Price',
		'Total',
		'Profit',
	] as const) {
		state[`stock${field}Elements`] = Array.from(
			{ length: 5 },
			(_, index) => ui['stock' + (index + 1) + field],
		);
	}
	state.tourneyResultsElements = Array.from(
		{ length: 8 },
		(_, index) => ui['results' + index],
	);
}
