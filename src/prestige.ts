import { saves } from './save-keys.js';
import { run } from './state.js';

export function resetPrestige() {
	run.prestigeU = 0;
	run.prestigeS = 0;
	saves.removeItem('savePrestige');
}
