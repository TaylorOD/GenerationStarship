import { announce } from './announcements.js';
const history: string[] = ['Welcome to Universal Paperclips'];
const panel = document.createElement('ol');
const toggle = document.createElement('button');
export function recordMessage(text: string) {
	announce(text);
	history.push(text);
	if (history.length > 500) history.shift();
	if (panel.isConnected && !panel.hidden) {
		const item = document.createElement('li');
		item.textContent = text;
		panel.prepend(item);
		if (panel.children.length > 500) panel.lastElementChild?.remove();
	}
}
export function mountHistory() {
	const board = document.getElementById('consoleDiv')!;
	panel.id = 'storyHistory';
	panel.ariaLabel = 'Recent messages, newest first';
	panel.hidden = true;
	panel.tabIndex = 0;
	toggle.id = 'storyToggle';
	toggle.setAttribute('aria-controls', panel.id);
	function show(open: boolean) {
		toggle.setAttribute('aria-expanded', String(open));
		toggle.ariaLabel = open
			? 'Log, close message history'
			: 'Log, open message history';
		panel.hidden = !open;
		if (open) {
			panel.replaceChildren(
				...history
					.slice()
					.reverse()
					.map((text) => {
						const item = document.createElement('li');
						item.textContent = text;
						return item;
					}),
			);
			panel.scrollTop = 0;
			panel.focus();
		}
	}
	toggle.onclick = () => show(panel.hidden);
	document.addEventListener('keydown', (e) => {
		if (e.key === 'Escape' && !panel.hidden) {
			show(false);
			toggle.focus();
		}
	});
	const lines = document.createElement('div');
	lines.className = 'storyLines';
	lines.tabIndex = 0;
	const previousMessages = board.querySelector('.consoleOld')!;
	const latest = board.querySelector('.console')!;
	const clock = document.getElementById('readoutClock')!;
	const anchor = clock.nextSibling;
	const follow = () => {
		// On a short screen, start at the first word of a long new message.
		if (lines.isConnected)
			lines.scrollTop = Math.min(
				previousMessages.getBoundingClientRect().height,
				lines.scrollHeight - lines.clientHeight,
			);
	};
	new MutationObserver(follow).observe(latest, {
		childList: true,
		subtree: true,
	});
	new ResizeObserver(follow).observe(lines);
	function sync() {
		show(false);
		if (document.documentElement.dataset.theme === 'mobile') {
			board.prepend(toggle);
			board.append(clock, lines);
			lines.append(previousMessages, latest);
			follow();
			board.after(panel);
		} else {
			if (lines.isConnected) {
				previousMessages.insertBefore(clock, anchor);
				board.append(previousMessages, latest);
				lines.remove();
			}
			toggle.remove();
			panel.remove();
		}
	}
	new MutationObserver(sync).observe(document.documentElement, {
		attributes: true,
		attributeFilter: ['data-theme'],
	});
	sync();
}
