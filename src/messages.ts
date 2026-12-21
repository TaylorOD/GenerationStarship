import { host, ui, type Output } from './ui.js';
import { cadence, every } from './scheduler.js';
import { run } from './state.js';

export function longBlink(element: Output) {
	const handle = every(function () {
		longToggleVisibility(element);
	}, cadence.hypnosis);

	function longToggleVisibility(element: Output) {
		run.longBlinkCounter++;

		if (run.longBlinkCounter > 5 && run.longBlinkCounter < 10) {
			ui.hypnoDroneText.textContent = 'Release';
		}

		if (run.longBlinkCounter > 30 && run.longBlinkCounter < 40) {
			ui.hypnoDroneText.textContent = '\n\n\nRelease';
		}

		if (run.longBlinkCounter > 45 && run.longBlinkCounter < 55) {
			ui.hypnoDroneText.textContent = '\nRelease';
		}

		if (run.longBlinkCounter > 55) {
			ui.hypnoDroneText.textContent = 'Release\nthe\nHypno\nDrones';
		}

		if (run.longBlinkCounter >= 120) {
			handle();
			run.longBlinkCounter = 0;
			element.style.display = 'none';
		} else {
			if (host.steadyDisplay?.()) element.style.display = '';
			else if (element.style.display != '') {
				element.style.display = '';
			} else {
				element.style.display = 'none';
			}
		}
	}
}

export function hypnoDroneEvent() {
	ui.hypnoDroneText.textContent = 'Release';
	longBlink(ui.hypnoDroneEventDiv);
}

// Restore the visible lines without replaying announcements or recording duplicates.
export function restoreMessages(slot: string) {
	const messages = host.story?.load(slot);
	if (!messages) return;
	const restored = messages.length > 1;
	run.welcomeIndex = restored ? run.welcomeMessage.length + 1 : 0;
	for (const line of [1, 2, 3, 4, 5, 6, 7, 8] as const)
		ui[`readout${line}`].textContent = restored
			? (messages.at(-line) ?? '')
			: '';
}

export function displayMessage(msg: string) {
	host.message?.(msg);
	ui.readout8.textContent = String(ui.readout7.textContent);
	ui.readout7.textContent = String(ui.readout6.textContent);
	ui.readout6.textContent = String(ui.readout5.textContent);
	ui.readout5.textContent = String(ui.readout4.textContent);
	ui.readout4.textContent = String(ui.readout3.textContent);
	ui.readout3.textContent = String(ui.readout2.textContent);
	ui.readout2.textContent = String(ui.readout1.textContent);
	ui.readout1.textContent = String(msg);
}

// BLINK
export function blink(element: Output) {
	const handle = every(function () {
		toggleVisibility(element);
	}, cadence.blink);

	function toggleVisibility(element: Output) {
		run.blinkCounter = run.blinkCounter + 1;

		if (run.blinkCounter >= 12) {
			handle();
			run.blinkCounter = 0;
			element.style.visibility = 'visible';
		} else {
			if (host.steadyDisplay?.()) element.style.visibility = 'visible';
			else if (element.style.visibility != 'hidden') {
				element.style.visibility = 'hidden';
			} else {
				element.style.visibility = 'visible';
			}
		}
	}
}

export function initMessages() {
	//  HYPNODRONE EVENT
	ui.hypnoDroneEventDiv.style.display = 'none';
	run.longBlinkCounter = 0;
}
