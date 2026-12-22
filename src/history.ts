import { present } from './presentation.js';
import { soundtrack } from './soundtrack.js';
import { announce } from './announcements.js';
const lines = document.createElement('div');
let following = true;
const archive = document.createElement('div');
const welcome = 'Welcome to Universal Paperclips';
let history: string[] = [welcome];
const storyKey = (slot: string) => 'paperclips:messages:' + slot;
let dirty = false;
let activeSlotChanged = false;
function flush() {
	if (!dirty) return;
	story.save('');
}
export const story = {
	save(slot: string) {
		if (!slot && !activeSlotChanged && !dirty) return;
		try {
			localStorage.setItem(storyKey(slot), JSON.stringify(history));
			if (!slot) activeSlotChanged = false;
		} catch {
			console.warn('Could not save the message log.');
		} finally {
			if (!slot) dirty = false;
		}
	},
	load(slot: string) {
		let restored: unknown;
		try {
			restored = JSON.parse(localStorage.getItem(storyKey(slot)) ?? 'null');
		} catch {
			// A damaged log must never block loading a game.
		}
		history =
			Array.isArray(restored) &&
			restored.length > 0 &&
			restored.every((item) => typeof item === 'string')
				? restored
				: [welcome];
		dirty = false;
		activeSlotChanged = Boolean(slot);
		present(() => {
			following = true;
			archive.replaceChildren();
			if (archive.isConnected) appendOlderMessages();
		});
		return history;
	},
	reset() {
		dirty = false;
		activeSlotChanged = false;
		history = [welcome];
		localStorage.removeItem(storyKey(''));
	},
};
const panel = document.createElement('section');
const entries = document.createElement('ol');
const toggle = document.createElement('button');
export function recordMessage(text: string) {
	history.push(text);
	// Batch messages from the same turn, independently of the game clock.
	if (!dirty) {
		dirty = true;
		queueMicrotask(flush);
	}
	present(() => announce(text));
	// The original readouts already show the last three messages.
	present(appendOlderMessages);
}
function appendOlderMessages() {
	if (!archive.isConnected) return;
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
	const jumps = document.createElement('div');
	jumps.className = 'storyJumps';
	jumps.hidden = true;
	for (const [text, bottom] of [
		['↑ Newest', false],
		['↓ Oldest', true],
	] as const) {
		const button = document.createElement('button');
		button.textContent = text;
		button.onclick = () => {
			panel.scrollTop = bottom ? panel.scrollHeight : 0;
		};
		jumps.append(button);
	}
	panel.append(label, motionLabel, entries, jumps);
	const size = new ResizeObserver(() => {
		jumps.hidden =
			panel.scrollHeight - jumps.offsetHeight <= panel.clientHeight;
	});
	size.observe(panel);
	size.observe(entries);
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
