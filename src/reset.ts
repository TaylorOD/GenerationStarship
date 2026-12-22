import { host } from './ui.js';
import { saves, clearCurrentGame, slotPrefix } from './save-keys.js';
import { run } from './state.js';
import { resetPrestige } from './prestige.js';

export function reset() {
	host.story?.reset();
	clearCurrentGame(host.storage, slotPrefix(''));
	host.restart();
}

export function loadPrestige() {
	let loadPrestige;
	try {
		loadPrestige = JSON.parse(saves.getItem('savePrestige')!);
	} catch {
		return;
	}
	if (
		!Number.isFinite(loadPrestige?.prestigeU) ||
		!Number.isFinite(loadPrestige?.prestigeS)
	)
		return;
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
