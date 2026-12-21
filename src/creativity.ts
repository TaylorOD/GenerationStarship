import { computer, run } from './state.js';

export function calculateCreativity() {
	computer.creativityCounter++;

	const creativityThreshold = 400;

	const s = run.prestigeS / 10;
	const ss = computer.creativitySpeed + computer.creativitySpeed * s;

	const creativityCheck = creativityThreshold / ss;

	if (computer.creativityCounter >= creativityCheck) {
		if (creativityCheck >= 1) {
			computer.creativity = computer.creativity + 1;
		}

		if (creativityCheck < 1) {
			computer.creativity = computer.creativity + ss / creativityThreshold;
		}

		computer.creativityCounter = 0;
	}
}
