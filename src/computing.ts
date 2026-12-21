import { state } from './state.js';
import { ui } from './ui.js';
import { displayMessage } from './messages.js';

export function calculateTrust() {
	if (state.clips > state.nextTrust - 1) {
		state.trust = state.trust + 1;
		displayMessage(
			'Production target met: TRUST INCREASED, additional processor/memory capacity granted',
		);
		const fibNext = state.fib1 + state.fib2;
		state.nextTrust = fibNext * 1000;
		state.fib1 = state.fib2;
		state.fib2 = fibNext;
	}
}

export function addProc() {
	if (state.trust > 0 || state.swarmGifts > 0) {
		state.processors = state.processors + 1;
		state.creativitySpeed =
			Math.log10(state.processors) * Math.pow(state.processors, 1.1) +
			state.processors -
			1;
		ui.processors.innerHTML = String(state.processors);
		if (state.creativityOn) {
			displayMessage(
				'Processor added, operations (or creativity) per sec increased',
			);
		} else {
			displayMessage('Processor added, operations per sec increased');
		}

		if (state.humanFlag == 0) {
			state.swarmGifts = state.swarmGifts - 1;
		}
	}
}

export function addMem() {
	if (state.trust > 0 || state.swarmGifts > 0) {
		displayMessage('Memory added, max operations increased');
		state.memory = state.memory + 1;
		ui.memory.innerHTML = String(state.memory);
		if (state.humanFlag == 0) {
			state.swarmGifts = state.swarmGifts - 1;
		}
	}
}

export function calculateOperations() {
	if (state.tempOps > 0) {
		state.opFadeTimer++;
	}

	if (state.opFadeTimer > state.opFadeDelay && state.tempOps > 0) {
		state.opFade = state.opFade + Math.pow(3, 3.5) / 1000;
	}

	if (state.tempOps > 0) {
		state.tempOps = Math.round(state.tempOps - state.opFade);
	} else {
		state.tempOps = 0;
	}

	if (state.tempOps + state.standardOps < state.memory * 1000) {
		state.standardOps = state.standardOps + state.tempOps;
		state.tempOps = 0;
	}

	state.operations = Math.floor(state.standardOps + Math.floor(state.tempOps));

	if (state.operations < state.memory * 1000) {
		let opCycle = state.processors / 10;
		const opBuf = state.memory * 1000 - state.operations;

		if (opCycle > opBuf) {
			opCycle = opBuf;
		}

		state.standardOps = state.standardOps + opCycle;
	}

	if (state.standardOps > state.memory * 1000) {
		state.standardOps = state.memory * 1000;
	}
}
