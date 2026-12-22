import { clearCurrentGame } from './save-keys.js';
import { soundtrack } from './soundtrack.js';
// A cached page may already have mounted Settings before the game loads.
export const gear =
	document.querySelector<HTMLButtonElement>('#settingsButton') ??
	mountSettings();
export function backgroundEnabled() {
	return localStorage.getItem('paperclips:progress') === 'true';
}
function mountSettings() {
	const root = document.documentElement;
	const dialog = document.createElement('dialog');
	dialog.id = 'preferences';
	dialog.setAttribute('aria-labelledby', 'settingsTitle');
	dialog.innerHTML = `
    <div class="settingsHead"><h2 id="settingsTitle">Settings</h2><button type="button" id="doneSettings">Done</button></div>
    <label>Theme<select aria-label="Theme" id="theme"><option value="mobile">Mobile</option><option value="original">Original</option><option value="classic">Classic</option><option value="paper">Paper</option><option value="contrast">High contrast</option></select></label>
    <label class="mobileSize">Text size<select aria-label="Text size" id="size"><option value="100">100%</option><option value="125">125%</option><option value="150">150%</option><option value="200">200%</option></select></label>
    <label>Mute music<input type="checkbox" id="muteMusic"></label>
    <label>Reduce motion<input type="checkbox" id="reduceMotion"></label>
    <label>Background progress<input type="checkbox" id="backgroundProgress" aria-describedby="timingNote"></label>
<small id="timingNote">Disables the speedrun timer. Once the game catches up, this run stays untimed.</small>`;
	const resetButton = document.createElement('button');
	resetButton.type = 'button';
	resetButton.id = 'resetGame';
	resetButton.textContent = 'Reset game';
	resetButton.onclick = () => {
		if (
			!confirm(
				'Reset this game? This clears the current game, its Log and any previous import backup. Your prestige and settings will stay. This cannot be undone.',
			)
		)
			return;
		if (document.getElementById('page')) {
			import('./reset.js').then(({ reset }) => reset());
		} else {
			clearCurrentGame(localStorage);
			location.reload();
		}
	};
	dialog.append(resetButton);
	const gear = document.createElement('button');
	gear.id = 'settingsButton';
	gear.type = 'button';
	gear.setAttribute('aria-haspopup', 'dialog');
	gear.ariaLabel = 'Settings';
	gear.title = 'Settings';
	gear.innerHTML = `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4l.6 2.5 1.9.8 2.3-1.4 2.8 2.9-1.4 2.2.8 2 2 .5v3.6l-2.5.5-.9 1.9 1.2 2.1-2.8 2.7-2.2-1.4-2 .7-.5 2.3H10l-.6-2.5-2-.8-2.2 1.3-2.6-2.8L4 17l-.9-2-2.1-.6v-3.7l2.4-.6.8-1.9L3 6l2.8-2.6L8 4.8l1.5-.6Z" transform="translate(1 .3) scale(.91)"/><circle cx="12" cy="12" r="3.6"/></svg>`;
	document.body.append(gear, dialog);
	gear.onclick = () => dialog.showModal();
	dialog.querySelector('button')!.onclick = () => dialog.close();
	const key = 'paperclips:theme';
	const sizeKey = 'paperclips:textSize';
	const picker = dialog.querySelector<HTMLSelectElement>('#theme')!;
	const size = dialog.querySelector<HTMLSelectElement>('#size')!;
	const mute = dialog.querySelector<HTMLInputElement>('#muteMusic')!;
	const steady = dialog.querySelector<HTMLInputElement>('#reduceMotion')!;
	const progress = dialog.querySelector<HTMLInputElement>(
		'#backgroundProgress',
	)!;
	function applyTheme() {
		const saved = localStorage.getItem(key);
		const theme =
			saved === 'original' ||
			saved === 'classic' ||
			saved === 'paper' ||
			saved === 'contrast'
				? saved
				: 'mobile';
		if (root.dataset.theme !== theme) root.dataset.theme = theme;
		const original = document.querySelector<HTMLLinkElement>('#originalLayout');
		const modern = document.querySelector<HTMLLinkElement>('#modernLayout');
		if (original && modern) {
			original.media = theme === 'original' ? 'all' : 'not all';
			modern.media = theme === 'original' ? 'not all' : 'all';
		}
		picker.value = theme;
		const value = localStorage.getItem(sizeKey);
		size.value = value && ['125', '150', '200'].includes(value) ? value : '100';
		if (theme === 'mobile') root.dataset.size = size.value;
		else delete root.dataset.size;
		mute.checked = soundtrack.muted =
			localStorage.getItem('paperclips:mute') === 'true';
		progress.checked = backgroundEnabled();
		steady.checked = localStorage.getItem('paperclips:steady') === 'true';
		root.classList.toggle('steady', steady.checked);
	}
	applyTheme();
	window.addEventListener('pageshow', applyTheme);
	window.addEventListener('storage', (event) => {
		if (
			!event.key ||
			[
				key,
				sizeKey,
				'paperclips:progress',
				'paperclips:mute',
				'paperclips:steady',
			].includes(event.key)
		)
			applyTheme();
	});
	for (const [input, name] of [
		[picker, key],
		[size, sizeKey],
		[mute, 'paperclips:mute'],
		[progress, 'paperclips:progress'],
		[steady, 'paperclips:steady'],
	] as const) {
		input.onchange = () => {
			localStorage.setItem(
				name,
				input instanceof HTMLInputElement ? String(input.checked) : input.value,
			);
			applyTheme();
		};
	}

	return gear;
}
