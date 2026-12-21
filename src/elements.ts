import { ui } from './ui.js';
import { tournament, market } from './state.js';

export function initElements() {
	for (const field of [
		'Symbol',
		'Amount',
		'Price',
		'Total',
		'Profit',
	] as const) {
		market[`stock${field}Elements`] = ([1, 2, 3, 4, 5] as const).map(
			(index) => ui[`stock${index}${field}`],
		);
	}
	tournament.tourneyResultsElements = ([0, 1, 2, 3, 4, 5, 6, 7] as const).map(
		(index) => ui[`results${index}`],
	);
}
