import { host } from './ui.js';
import { combat } from './state.js';

// Unofficial patch 2.1 by RandomDude
// All credit to the original creator Frank Lantz, source code from https://www.decisionproblem.com/paperclips/

// Threnody
export function threnodyLoaded() {
	combat.threnodyLoadedBool = true;
}

export function loadThrenody() {
	host.loadMusic(threnodyLoaded);
}

export function playThrenody() {
	if (combat.threnodyLoadedBool) {
		host.playMusic();
	}
}
