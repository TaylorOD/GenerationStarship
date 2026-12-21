import { state } from './state.js';
import { ui } from './ui.js';

export function formatDuration(t: number) {
	const x = t / 100;
	const h = Math.floor(x / 3600);
	const m = Math.floor((x % 3600) / 60);
	const s = Math.floor(((x % 3600) % 60) * 100) / 100;

	const hDisplay = h > 0 ? h + (h == 1 ? ' hour ' : ' hours ') : '';
	const mDisplay = m > 0 ? m + (m == 1 ? ' minute ' : ' minutes ') : '';
	const sDisplay = s.toFixed(2) + (s <= 1.0 ? ' second' : ' seconds');

	return hDisplay + mDisplay + sDisplay;
}

export function updateClock(ticks: number) {
	const t = ticks / 100;
	const s = Math.floor((t % 3600) % 60);

	if (s != state.previousSecond) {
		state.previousSecond = s;
		const h = Math.floor(t / 3600);
		const m = Math.floor((t % 3600) / 60);

		let hDisplay = h.toString();
		if (hDisplay.length < 2) {
			hDisplay = '0' + hDisplay;
		}
		const mDisplay = ('00' + m).slice(-2);
		const sDisplay = ('00' + s).slice(-2);

		ui.readoutClock.innerHTML = String(
			'[' + hDisplay + ':' + mDisplay + ':' + sDisplay + ']',
		);
	}
	return t;
}

export function initClock() {
	state.previousSecond = -1;
}
