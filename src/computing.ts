import { ui } from './ui.js';
import { business, computer, industry, run } from './state.js';

import { displayMessage } from './messages.js';

export function calculateTrust() {
	if (business.clips > computer.nextTrust - 1) {
		computer.trust = computer.trust + 1;
		displayMessage(
			'Production target met: TRUST INCREASED, additional processor/memory capacity granted',
		);
		const fibNext = computer.fib1 + computer.fib2;
		computer.nextTrust = fibNext * 1000;
		computer.fib1 = computer.fib2;
		computer.fib2 = fibNext;
	}
}

export function addProc() {
	if (computer.trust > 0 || industry.swarmGifts > 0) {
		computer.processors = computer.processors + 1;
		computer.creativitySpeed =
			Math.log10(computer.processors) * Math.pow(computer.processors, 1.1) +
			computer.processors -
			1;
		ui.processors.textContent = String(computer.processors);
		if (computer.creativityOn) {
			displayMessage(
				'Processor added, operations (or creativity) per sec increased',
			);
		} else {
			displayMessage('Processor added, operations per sec increased');
		}

		if (run.humanFlag == 0) {
			industry.swarmGifts = industry.swarmGifts - 1;
		}
	}
}

export function addMem() {
	if (computer.trust > 0 || industry.swarmGifts > 0) {
		displayMessage('Memory added, max operations increased');
		computer.memory = computer.memory + 1;
		ui.memory.textContent = String(computer.memory);
		if (run.humanFlag == 0) {
			industry.swarmGifts = industry.swarmGifts - 1;
		}
	}
}

export function calculateOperations() {
	if (computer.tempOps > 0) {
		computer.operationsFadeTimer++;
	}

	if (
		computer.operationsFadeTimer > computer.operationsFadeDelay &&
		computer.tempOps > 0
	) {
		computer.operationsFade = computer.operationsFade + Math.pow(3, 3.5) / 1000;
	}

	if (computer.tempOps > 0) {
		computer.tempOps = Math.round(computer.tempOps - computer.operationsFade);
	} else {
		computer.tempOps = 0;
	}

	if (computer.tempOps + computer.standardOps < computer.memory * 1000) {
		computer.standardOps = computer.standardOps + computer.tempOps;
		computer.tempOps = 0;
	}

	computer.operations = Math.floor(
		computer.standardOps + Math.floor(computer.tempOps),
	);

	if (computer.operations < computer.memory * 1000) {
		let opCycle = computer.processors / 10;
		const opBuf = computer.memory * 1000 - computer.operations;

		if (opCycle > opBuf) {
			opCycle = opBuf;
		}

		computer.standardOps = computer.standardOps + opCycle;
	}

	if (computer.standardOps > computer.memory * 1000) {
		computer.standardOps = computer.memory * 1000;
	}
}
