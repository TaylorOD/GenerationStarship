import { state } from './state.js';
import { ui } from './ui.js';
import { formatWithCommas } from './currency.js';

export function quantumCompute() {
	state.qClock = state.qClock + 0.01;
	for (let i = 0; i < state.qChips.length; i++) {
		state.qChips[i].value = Math.sin(
			state.qClock * state.qChips[i].waveSeed * state.qChips[i].active,
		);
		state.qChipsElements[i].style.opacity = String(state.qChips[i].value);
	}
}

export function computeQuantumOperations() {
	state.qFade = 1;

	let q = 0;

	if (state.qChips[0].active == 0) {
		ui.qCompDisplay.innerHTML = 'Need Photonic Chips';
	} else {
		for (let i = 0; i < state.qChips.length; i++) {
			q = q + state.qChips[i].value;
		}

		let qq = Math.ceil(q * 360);
		const buffer = state.memory * 1000 - state.standardOps;
		const damper = state.tempOps / 100 + 5;

		if (qq > buffer) {
			state.tempOps = state.tempOps + Math.ceil(qq / damper) - buffer;
			qq = buffer;
			state.opFade = 0.01;
			state.opFadeTimer = 0;
		}

		state.standardOps = state.standardOps + qq;
		ui.qCompDisplay.innerHTML = String(
			'qOps: ' + formatWithCommas(Math.ceil(q * 360)),
		);
	}
}

export function initQuantum() {
	state.qChips = Array.from({ length: 10 }, (_, index) => ({
		waveSeed: (index + 1) / 10,
		value: 0,
		active: 0,
	}));
	state.qChipsElements = state.qChips.map((_, index) => ui['qChip' + index]);
}
