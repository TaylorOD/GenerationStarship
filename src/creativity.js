import { state } from './state.js';

export function calculateCreativity() {
	state.creativityCounter++;

	const creativityThreshold = 400;

	const s = state.prestigeS / 10;
	const ss = state.creativitySpeed + state.creativitySpeed * s;

	const creativityCheck = creativityThreshold / ss;

	if (state.creativityCounter >= creativityCheck) {
		if (creativityCheck >= 1) {
			state.creativity = state.creativity + 1;
		}

		if (creativityCheck < 1) {
			state.creativity = state.creativity + ss / creativityThreshold;
		}

		state.creativityCounter = 0;
	}
}
