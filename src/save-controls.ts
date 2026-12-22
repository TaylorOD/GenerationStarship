import { exportGame, importGame, previousSave, readGame } from './transfer.js';
import { currentMessages } from './history.js';
import { control } from './components.js';
import { stopClock } from './scheduler.js';

function download(text: string) {
	const link = document.createElement('a');
	link.href = URL.createObjectURL(
		new Blob([text], { type: 'application/json' }),
	);
	link.download =
		'UniversalPaperclips-' +
		new Date().toISOString().replaceAll(':', '.') +
		'.json';
	document.body.append(link);
	link.click();
	link.remove();
	setTimeout(() => URL.revokeObjectURL(link.href), 60000);
}
export function mountTransfer() {
	const dialog = document.querySelector<HTMLDialogElement>('#preferences')!;
	const section = document.createElement('section');
	section.id = 'saveTransfer';
	const heading = document.createElement('h3');
	heading.textContent = 'Save file';
	const message = document.createElement('p');
	message.setAttribute('role', 'status');
	const file = document.createElement('input');
	file.type = 'file';
	file.accept = '.json,application/json';
	file.hidden = true;
	let pending = '';
	const replace = control('Replace current game', () => {
		if (!pending) return;
		try {
			importGame(pending, currentMessages());
			stopClock();
		} catch {
			message.textContent =
				'Import failed. Your game is unchanged. Check browser storage and try again.';
		}
	});
	const cancel = control('Cancel', clear);
	const review = document.createElement('div');
	review.hidden = true;
	review.append(cancel, replace);
	function clear() {
		file.value = '';
		pending = '';
		review.hidden = true;
		message.textContent = '';
	}
	file.onchange = async () => {
		const selected = file.files?.[0];
		if (!selected) return;
		try {
			const text = await selected.text();
			if (!dialog.open || selected !== file.files?.[0]) return;
			const { records, messages } = readGame(text);
			const game = records.saveGame;
			const stage = game.spaceFlag
				? 'Space'
				: game.humanFlag
					? 'Business'
					: 'Industry';
			message.textContent = `Import ${stage} with ${Number(game.clips).toLocaleString()} clip${game.clips === 1 ? '' : 's'} and ${messages.length} message${messages.length === 1 ? '' : 's'}? This replaces your game and Log. You can download the previous save in Settings.`;
			pending = text;
			review.hidden = false;
			cancel.focus();
		} catch {
			clear();
			message.textContent =
				'Choose a valid Universal Paperclips JSON export. Your game is unchanged.';
		}
	};
	const send = control('Export save', () => {
		try {
			download(exportGame(currentMessages()));
		} catch {
			message.textContent =
				'Could not export this game. Your save is unchanged.';
		}
	});
	const receive = control('Import save', () => {
		clear();
		file.click();
	});
	section.append(heading, send, receive, file, message, review);
	const old = previousSave();
	if (old)
		section.append(control('Download previous save', () => download(old)));
	dialog.insertBefore(section, dialog.querySelector('#resetGame'));
	dialog.addEventListener('close', clear);
}
