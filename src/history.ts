import { soundtrack } from './soundtrack.js';
import { announce } from './announcements.js';
const historyLimit = 500;
const lines = document.createElement('div');
let following = true;
const archive = document.createElement('div');
const history: string[] = ['Welcome to Universal Paperclips'];
const panel = document.createElement('section');
const entries = document.createElement('ol');
const toggle = document.createElement('button');
export function recordMessage(text: string) {
	announce(text);
	history.push(text);
	if (history.length > historyLimit) {
		history.shift();
		const oldest = archive.firstElementChild;
		if (oldest) {
			// Keep the same message under the reader's finger as the oldest one expires.
			if (!following) lines.scrollTop -= oldest.getBoundingClientRect().height;
			oldest.remove();
		}
	}
	// The original readouts already show the last three messages.
	if (archive.isConnected) appendOlderMessages();
}
function appendOlderMessages() {
	while (archive.childElementCount < history.length - 3) {
		const message = document.createElement('div');
		message.textContent = history[archive.childElementCount];
		archive.append(message);
	}
}
export function mountHistory() {
	const board = document.getElementById('consoleDiv')!;
	panel.id = 'storyHistory';
	panel.ariaLabel = 'Recent messages, newest first';
	panel.hidden = true;
	panel.tabIndex = 0;
	const mute = document.createElement('input');
	mute.type = 'checkbox';
	mute.checked = soundtrack.muted;
	mute.onchange = () => {
		soundtrack.muted = mute.checked;
		localStorage.setItem('paperclips:mute', String(mute.checked));
	};
	const label = document.createElement('label');
	label.append(mute, 'Mute music');
	const steady = document.createElement('input');
	steady.type = 'checkbox';
	steady.checked = localStorage.getItem('paperclips:steady') === 'true';
	function applyMotion() {
		document.documentElement.classList.toggle('steady', steady.checked);
	}
	steady.onchange = () => {
		localStorage.setItem('paperclips:steady', String(steady.checked));
		applyMotion();
	};
	applyMotion();
	const motionLabel = document.createElement('label');
	motionLabel.append(steady, 'Reduce motion');
	panel.append(label, motionLabel, entries);
	toggle.id = 'storyToggle';
	toggle.setAttribute('aria-controls', panel.id);
	function show(open: boolean) {
		toggle.setAttribute('aria-expanded', String(open));
		toggle.ariaLabel = open
			? 'Log, close message history'
			: 'Log, open message history';
		panel.hidden = !open;
		if (!open) entries.replaceChildren();
		if (open) {
			// Keep the expanded Log still while someone reads.
			const snapshot = document.createDocumentFragment();
			for (let index = history.length - 1; index >= 0; index--) {
				const item = document.createElement('li');
				item.textContent = history[index];
				snapshot.append(item);
			}
			entries.replaceChildren(snapshot);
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

	lines.className = 'storyLines';
	lines.tabIndex = 0;
	lines.setAttribute('role', 'region');
	lines.ariaLabel = 'Story';
	lines.setAttribute('aria-controls', panel.id);
	lines.setAttribute(
		'aria-description',
		'Press Enter to toggle the message log.',
	);
	lines.addEventListener('click', () => {
		// Dragging across a message to copy it should leave the log alone.
		const selection = window.getSelection();
		if (
			selection &&
			!selection.isCollapsed &&
			lines.contains(selection.anchorNode)
		)
			return;
		toggle.click();
	});
	lines.addEventListener('keydown', (event) => {
		if (event.key === 'Enter' && !event.repeat) toggle.click();
	});
	const previousMessages = board.querySelector('.consoleOld')!;
	const latest = board.querySelector('.console')!;
	const clock = document.getElementById('readoutClock')!;
	const anchor = clock.nextSibling;
	archive.className = 'storyArchive';
	const recent = document.createElement('div');
	recent.className = 'storyRecent';

	let liveStart = 0;
	lines.addEventListener('scroll', () => {
		following = lines.scrollTop >= liveStart - 1;
	});
	function follow() {
		if (!lines.isConnected) return;
		// Leave the reader in place until they scroll back to the live messages.
		const previousHeight = previousMessages.getBoundingClientRect().height;
		const archiveHeight = archive.getBoundingClientRect().height;
		liveStart = Math.min(
			archiveHeight + previousHeight,
			lines.scrollHeight - lines.clientHeight,
		);
		if (following) lines.scrollTop = liveStart;
	}
	new MutationObserver(follow).observe(lines, {
		childList: true,
		subtree: true,
	});
	new ResizeObserver(follow).observe(lines);
	function sync() {
		show(false);
		if (document.documentElement.dataset.theme === 'mobile') {
			board.prepend(toggle);
			board.append(clock, lines);
			recent.append(previousMessages, latest);
			lines.append(archive, recent);
			appendOlderMessages();
			following = true;
			follow();
			board.after(panel);
		} else {
			if (lines.isConnected) {
				previousMessages.insertBefore(clock, anchor);
				board.append(previousMessages, latest);
				lines.remove();
				archive.replaceChildren();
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
