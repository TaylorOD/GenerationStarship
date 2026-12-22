import { ui, host } from './ui.js';
import { run } from './state.js';

export function formatDuration(elapsed: number) {
	const totalSeconds = elapsed / 100;
	const hours = Math.floor(totalSeconds / 3600);
	const minutes = Math.floor((totalSeconds % 3600) / 60);
	const seconds = Math.floor(((totalSeconds % 3600) % 60) * 100) / 100;

	const hourText = hours > 0 ? hours + (hours == 1 ? ' hour ' : ' hours ') : '';
	const minuteText =
		minutes > 0 ? minutes + (minutes == 1 ? ' minute ' : ' minutes ') : '';
	const secondText =
		seconds.toFixed(2) + (seconds <= 1.0 ? ' second' : ' seconds');

	return hourText + minuteText + secondText;
}

export function isUntimed() {
	return run.untimed || host.backgroundProgress;
}
export function updateClock(ticks: number) {
	const elapsed = ticks / 100;
	const seconds = Math.floor((elapsed % 3600) % 60);

	if (isUntimed()) {
		ui.readoutClock.textContent = '[Untimed]';
		run.previousSecond = -1;
		return elapsed;
	}
	if (seconds != run.previousSecond) {
		run.previousSecond = seconds;
		const hours = Math.floor(elapsed / 3600);
		const minutes = Math.floor((elapsed % 3600) / 60);

		let hourText = hours.toString();
		if (hourText.length < 2) {
			hourText = '0' + hourText;
		}
		const minuteText = ('00' + minutes).slice(-2);
		const secondText = ('00' + seconds).slice(-2);

		ui.readoutClock.textContent = String(
			'[' + hourText + ':' + minuteText + ':' + secondText + ']',
		);
	}
	return elapsed;
}

export function initClock() {
	run.previousSecond = -1;
}
