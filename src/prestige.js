import { saves } from './save-keys.js';
import { state } from './state.js';

export function resetPrestige() {
	state.prestigeU = 0;
	state.prestigeS = 0;
	saves.removeItem('savePrestige');
}
