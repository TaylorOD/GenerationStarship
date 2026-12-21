import { state } from './state.js';
import { ui } from './ui.js';

export function longBlink(element: HTMLElement) {
	const handle = setInterval(function () {
		longToggleVisibility(element);
	}, 32);

	function longToggleVisibility(element: HTMLElement) {
		state.longBlinkCounter++;

		if (state.longBlinkCounter > 5 && state.longBlinkCounter < 10) {
			ui.hypnoDroneText.innerHTML = 'Release';
		}

		if (state.longBlinkCounter > 30 && state.longBlinkCounter < 40) {
			ui.hypnoDroneText.innerHTML = '<br /><br /><br />Release';
		}

		if (state.longBlinkCounter > 45 && state.longBlinkCounter < 55) {
			ui.hypnoDroneText.innerHTML = '<br />Release';
		}

		if (state.longBlinkCounter > 55) {
			ui.hypnoDroneText.innerHTML = 'Release<br/>the<br/>Hypno<br/>Drones';
		}

		if (state.longBlinkCounter >= 120) {
			clearInterval(handle);
			state.longBlinkCounter = 0;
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
	const handle = setInterval(function () {
		toggleVisibility(element);
	}, 30);

	function toggleVisibility(element: HTMLElement) {
		state.blinkCounter = state.blinkCounter + 1;

		if (state.blinkCounter >= 12) {
			clearInterval(handle);
			state.blinkCounter = 0;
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
	state.longBlinkCounter = 0;
}
