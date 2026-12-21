import { combat } from './state.js';

// Unofficial patch 2.1 by RandomDude
// All credit to the original creator Frank Lantz, source code from https://www.decisionproblem.com/paperclips/

// Threnody
export function threnodyLoaded() {
	combat.threnodyLoadedBool = true;
}

export function loadThrenody() {
	combat.threnodyAudio.src = 'test.mp3';
	combat.threnodyAudio.addEventListener('canplaythrough', threnodyLoaded);
}

export function playThrenody() {
	if (combat.threnodyLoadedBool) {
		combat.threnodyAudio.play();
	}
}
