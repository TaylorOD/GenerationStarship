import { ui } from './ui.js';
import { computer } from './state.js';

import { formatWithCommas } from './currency.js';

export function quantumCompute() {
	computer.quantumClock = computer.quantumClock + 0.01;
	for (let i = 0; i < computer.qChips.length; i++) {
		computer.qChips[i].value = Math.sin(
			computer.quantumClock *
				computer.qChips[i].waveSeed *
				computer.qChips[i].active,
		);
		computer.qChipsElements[i].style.opacity = String(computer.qChips[i].value);
	}
}

export function computeQuantumOperations() {
	computer.quantumFade = 1;

	let chipTotal = 0;

	if (computer.qChips[0].active == 0) {
		ui.qCompDisplay.textContent = 'Need Photonic Chips';
	} else {
		for (let i = 0; i < computer.qChips.length; i++) {
			chipTotal = chipTotal + computer.qChips[i].value;
		}

		let generatedOperations = Math.ceil(chipTotal * 360);
		const buffer = computer.memory * 1000 - computer.standardOps;
		const damper = computer.tempOps / 100 + 5;

		if (generatedOperations > buffer) {
			computer.tempOps =
				computer.tempOps + Math.ceil(generatedOperations / damper) - buffer;
			generatedOperations = buffer;
			computer.operationsFade = 0.01;
			computer.operationsFadeTimer = 0;
		}

		computer.standardOps = computer.standardOps + generatedOperations;
		ui.qCompDisplay.textContent = String(
			'qOps: ' + formatWithCommas(Math.ceil(chipTotal * 360)),
		);
	}
}

export function initQuantum() {
	computer.qChips = Array.from({ length: 10 }, (_, index) => ({
		waveSeed: (index + 1) / 10,
		value: 0,
		active: 0,
	}));
	computer.qChipsElements = ([0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const).map(
		(index) => ui[`qChip${index}`],
	);
}
