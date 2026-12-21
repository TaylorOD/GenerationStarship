import { state } from './state.js';
import { resetPrestige } from './prestige.js';

export function reset() {
	localStorage.removeItem('saveGame');
	localStorage.removeItem('saveProjectsUses');
	localStorage.removeItem('saveProjectsFlags');
	localStorage.removeItem('saveProjectsActive');
	localStorage.removeItem('saveStratsActive');
	location.reload();
}

export function loadPrestige() {
	const loadPrestige = JSON.parse(localStorage.getItem('savePrestige'));
	state.prestigeU = loadPrestige.prestigeU;
	state.prestigeS = loadPrestige.prestigeS;
}

export function resetButtonClock() {
	if (confirm('Reset current Universe?')) {
		reset();
	}

	if (
		state.prestigeU > 0 ||
		state.prestigeS > 0 ||
		localStorage.getItem('savePrestige') != null
	) {
		if (confirm('Reset prestige?')) {
			resetPrestige();
		}
	}
}
