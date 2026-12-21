import { ui } from './ui.js';
import { business, run, computer } from './state.js';
import { formatWithCommas } from './currency.js';
export function showWelcome(text: string) {
	ui.readout1.textContent = text;
}
export function showDismantling(chipTimes: readonly number[]) {
	if (run.dismantle >= 1) {
		ui.probeDesignDiv.style.display = 'none';
		if (run.endTimer1 >= 50) {
			ui.increaseProbeTrustDiv.style.display = 'none';
		}

		if (run.endTimer1 >= 100) {
			ui.increaseMaxTrustDiv.style.display = 'none';
		}

		if (run.endTimer1 >= 150) {
			ui.spaceDiv.style.display = 'none';
		}

		if (run.endTimer1 >= 175) {
			ui.battleCanvasDiv.style.display = 'none';
		}

		if (run.endTimer1 >= 190) {
			ui.honorDiv.style.display = 'none';
		}
	}

	if (run.dismantle >= 2) {
		ui.wireProductionDiv.style.display = 'none';
		ui.wireTransDiv.style.display = '';

		if (run.endTimer2 >= 50) {
			ui.swarmGiftDiv.style.display = 'none';
		}

		if (run.endTimer2 >= 100) {
			ui.swarmEngine.style.display = 'none';
		}

		if (run.endTimer2 >= 150) {
			ui.swarmSliderDiv.style.display = 'none';
		}
	}

	if (run.dismantle >= 3) {
		ui.factoryDivSpace.style.display = 'none';
		ui.clipsPerSecDiv.style.display = 'none';
		ui.tothDiv.style.display = 'none';
	}

	if (run.dismantle >= 4) {
		ui.strategyEngine.style.display = 'none';
		ui.tournamentManagement.style.display = 'none';
	}

	if (run.dismantle >= 5) {
		ui.btnQcompute.style.display = 'none';

		for (const [index, chip] of computer.qChipsElements.entries()) {
			chip.style.opacity = String(computer.qChips[index].value);
			if (run.endTimer4 >= chipTimes[9 - index]) chip.style.display = 'none';
		}
		// The seventh wire originally appeared with the eighth.
		if (run.endTimer4 !== 165 && chipTimes.includes(run.endTimer4))
			ui.transWire.textContent = formatWithCommas(business.wire);
		if (run.endTimer4 >= 250) {
			ui.qComputing.style.display = 'none';
		}
	}

	if (run.dismantle >= 6) {
		ui.processorDisplay.style.display = 'none';
	}

	if (run.dismantle >= 7) {
		ui.compDiv.style.display = 'none';
		ui.projectsDiv.style.display = 'none';
	}
}

export function hideCreation() {
	ui.creationDiv.style.display = 'none';
}
