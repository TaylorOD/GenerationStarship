import type { AwayClock } from './away-clock.js';
import { browser, restarting } from './browser.js';
import { control } from './components.js';
import { run, business } from './state.js';
import { awaySince, currentSave, save } from './storage.js';

function enabled() {
	return localStorage.getItem('paperclips:progress') !== 'false';
}

function showProgress(total: number, skip: () => void) {
	const dialog = document.createElement('dialog');
	dialog.id = 'catchUp';
	dialog.setAttribute('aria-labelledby', 'progressTitle');
	const title = document.createElement('h2');
	title.id = 'progressTitle';
	title.textContent = 'Catching up';
	const bar = document.createElement('progress');
	bar.max = total;
	bar.value = 0;
	bar.ariaLabel = 'Time processed';
	const status = document.createElement('p');
	status.style.fontVariantNumeric = 'tabular-nums';
	const button = control('Skip remaining time', skip);
	dialog.oncancel = (event) => event.preventDefault();
	dialog.append(title, status, bar, button);
	document.body.append(dialog);
	dialog.showModal();
	return {
		update(remaining: number) {
			bar.value = total - remaining;
			const seconds = Math.ceil(remaining / 1000);
			const hours = Math.floor(seconds / 3600);
			const minutes = Math.floor(seconds / 60) % 60;
			status.textContent = [
				hours ? hours + 'h' : '',
				minutes ? minutes + 'm' : '',
				(seconds % 60) + 's',
				'of game time left',
			]
				.filter(Boolean)
				.join(' ');
		},
		close() {
			dialog.close();
			dialog.remove();
		},
	};
}

export function mountProgress(clock: AwayClock) {
	let since = awaySince;
	let paused = false;
	let remaining = 0;
	let total = 0;
	let checkpoint = 0;
	let frame = 0;
	let panel: ReturnType<typeof showProgress> | undefined;

	function hide() {
		if (paused || restarting) return;
		paused = true;
		cancelAnimationFrame(frame);
		clock.pause();
		panel?.close();
		panel = undefined;
		if (!currentSave()) return;
		if (run.ticks || business.clips || business.margin !== 0.25) {
			since = enabled() ? Date.now() - remaining : undefined;
			save('', since);
		}
	}

	function finish() {
		cancelAnimationFrame(frame);
		remaining = 0;
		browser.replaying = false;
		panel?.close();
		panel = undefined;
		if (!currentSave()) return location.reload();
		save();
		clock.resume();
	}

	function replay() {
		if (!currentSave()) return location.reload();
		// Yield between batches so the browser can paint and accept input.
		const deadline = performance.now() + 16;
		do {
			const step = Math.min(remaining, 250);
			clock.advance(step);
			remaining -= step;
		} while (remaining > 0 && performance.now() < deadline);
		if (!remaining) return finish();
		if (performance.now() >= checkpoint) {
			save('', Date.now() - remaining);
			checkpoint = performance.now() + 5000;
		}
		panel ??= showProgress(total, finish);
		panel.update(remaining);
		frame = requestAnimationFrame(replay);
	}

	function show() {
		if (document.hidden || restarting || (!paused && since === undefined))
			return;
		if (!currentSave()) return location.reload();
		paused = false;
		remaining = since && enabled() ? Math.max(0, Date.now() - since) : 0;
		const saved = since !== undefined;
		since = undefined;
		if (!saved) {
			browser.replaying = false;
			return clock.resume();
		}
		if (remaining < 1000) return finish();
		clock.pause();
		browser.replaying = true;
		total = remaining;
		checkpoint = performance.now() + 5000;
		replay();
	}

	document.addEventListener('visibilitychange', () =>
		document.hidden ? hide() : show(),
	);
	window.addEventListener('pagehide', hide);
	window.addEventListener('pageshow', show);
	if (document.hidden) {
		paused = true;
		clock.pause();
	} else show();
}
