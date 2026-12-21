import { host } from './ui.js';
import { saves } from './save-keys.js';
import { run } from './state.js';
import { resetPrestige } from './prestige.js';

export function reset() {
	saves.removeItem('saveGame');
	saves.removeItem('saveProjectsUses');
	saves.removeItem('saveProjectsFlags');
	saves.removeItem('saveProjectsActive');
	saves.removeItem('saveStratsActive');
	host.restart();
}

export function loadPrestige() {
	const loadPrestige = JSON.parse(saves.getItem('savePrestige')!);
	run.prestigeU = loadPrestige.prestigeU;
	run.prestigeS = loadPrestige.prestigeS;
}

export function resetButtonClock() {
	if (host.ask('Reset current Universe?')) {
		reset();
	}

	if (
		run.prestigeU > 0 ||
		run.prestigeS > 0 ||
		saves.getItem('savePrestige') != null
	) {
		if (host.ask('Reset prestige?')) {
			resetPrestige();
		}
	}
}
