import { saves } from './save-keys.js';
import { state } from './state.js';
import { resetPrestige } from './prestige.js';

export function reset() {
	saves.removeItem('saveGame');
	saves.removeItem('saveProjectsUses');
	saves.removeItem('saveProjectsFlags');
	saves.removeItem('saveProjectsActive');
	saves.removeItem('saveStratsActive');
	location.reload();
}

export function loadPrestige() {
	const loadPrestige = JSON.parse(saves.getItem('savePrestige')!);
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
		saves.getItem('savePrestige') != null
	) {
		if (confirm('Reset prestige?')) {
			resetPrestige();
		}
	}
}
