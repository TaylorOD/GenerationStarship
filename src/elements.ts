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
		market[`stock${field}Elements`] = Array.from(
			{ length: 5 },
			(_, index) => ui['stock' + (index + 1) + field],
		);
	}
	tournament.tourneyResultsElements = Array.from(
		{ length: 8 },
		(_, index) => ui['results' + index],
	);
}
