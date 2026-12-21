import { computer, run } from './state.js';

export function calculateCreativity() {
	computer.creativityCounter++;

	const creativityThreshold = 400;

	const prestigeBonus = run.prestigeS / 10;
	const effectiveSpeed =
		computer.creativitySpeed + computer.creativitySpeed * prestigeBonus;

	const creativityCheck = creativityThreshold / effectiveSpeed;

	if (computer.creativityCounter >= creativityCheck) {
		if (creativityCheck >= 1) {
			computer.creativity = computer.creativity + 1;
		}

		if (creativityCheck < 1) {
			computer.creativity =
				computer.creativity + effectiveSpeed / creativityThreshold;
		}

		computer.creativityCounter = 0;
	}
}
