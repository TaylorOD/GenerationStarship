import { state } from './state.js';

// Unofficial patch 2.1 by RandomDude
// All credit to the original creator Frank Lantz, source code from https://www.decisionproblem.com/paperclips/

// Threnody
export function threnodyLoaded() {
	state.threnodyLoadedBool = true;
}

export function loadThrenody() {
	state.threnodyAudio.src = 'test.mp3';
	state.threnodyAudio.addEventListener('canplaythrough', threnodyLoaded);
}

export function playThrenody() {
	if (state.threnodyLoadedBool) {
		state.threnodyAudio.play();
	}
}
