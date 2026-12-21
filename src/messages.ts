import { cadence, every } from './scheduler.js';
import { run } from './state.js';
import { ui } from './ui.js';

export function longBlink(element: HTMLElement) {
	const handle = every(function () {
		longToggleVisibility(element);
	}, cadence.hypnosis);

	function longToggleVisibility(element: HTMLElement) {
		run.longBlinkCounter++;

		if (run.longBlinkCounter > 5 && run.longBlinkCounter < 10) {
			ui.hypnoDroneText.innerHTML = 'Release';
		}

		if (run.longBlinkCounter > 30 && run.longBlinkCounter < 40) {
			ui.hypnoDroneText.innerHTML = '<br /><br /><br />Release';
		}

		if (run.longBlinkCounter > 45 && run.longBlinkCounter < 55) {
			ui.hypnoDroneText.innerHTML = '<br />Release';
		}

		if (run.longBlinkCounter > 55) {
			ui.hypnoDroneText.innerHTML = 'Release<br/>the<br/>Hypno<br/>Drones';
		}

		if (run.longBlinkCounter >= 120) {
			handle();
			run.longBlinkCounter = 0;
			element.style.display = 'none';
		} else {
			if (element.style.display != '') {
				element.style.display = '';
			} else {
				element.style.display = 'none';
			}
		}
	}
}

export function hypnoDroneEvent() {
	ui.hypnoDroneText.innerHTML = 'Release';
	longBlink(ui.hypnoDroneEventDiv);
}

//  MESSAGES
export function displayMessage(msg: string) {
	ui.readout8.innerHTML = String(ui.readout7.innerHTML);
	ui.readout7.innerHTML = String(ui.readout6.innerHTML);
	ui.readout6.innerHTML = String(ui.readout5.innerHTML);
	ui.readout5.innerHTML = String(ui.readout4.innerHTML);
	ui.readout4.innerHTML = String(ui.readout3.innerHTML);
	ui.readout3.innerHTML = String(ui.readout2.innerHTML);
	ui.readout2.innerHTML = String(ui.readout1.innerHTML);
	ui.readout1.innerHTML = String(msg);
}

// BLINK
export function blink(element: HTMLElement) {
	const handle = every(function () {
		toggleVisibility(element);
	}, cadence.blink);

	function toggleVisibility(element: HTMLElement) {
		run.blinkCounter = run.blinkCounter + 1;

		if (run.blinkCounter >= 12) {
			handle();
			run.blinkCounter = 0;
			element.style.visibility = 'visible';
		} else {
			if (element.style.visibility != 'hidden') {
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
