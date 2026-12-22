import { host } from './ui.js';
import { saves } from './save-keys.js';
import { run } from './state.js';
import { resetPrestige } from './prestige.js';

export function reset() {
	host.story?.reset();
	host.storage.removeItem('paperclips:beforeImport');
	for (const key of ['v1', 'backup', 'slot'])
		host.storage.removeItem('paperclips:' + key + ':');
	saves.removeItem('saveGame');
	saves.removeItem('saveProjectsUses');
	saves.removeItem('saveProjectsFlags');
	saves.removeItem('saveProjectsActive');
	saves.removeItem('saveStratsActive');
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
