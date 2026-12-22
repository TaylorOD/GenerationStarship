import { host } from './ui.js';
import { snapshot, parseSnapshot } from './storage.js';
import { slotPrefix } from './save-keys.js';
import { run } from './state.js';

const previousKey = 'paperclips:beforeImport';
export function previousSave() {
	return host.storage.getItem(previousKey);
}
export function exportGame(messages: readonly string[]) {
	const file = JSON.stringify({
		format: 'UniversalPaperclips',
		version: 1,
		records: snapshot(),
		messages,
		prestigeU: run.prestigeU,
		prestigeS: run.prestigeS,
	});
	readGame(file);
	return file;
}
export function readGame(text: string) {
	const file = JSON.parse(text);
	if (
		file?.format !== 'UniversalPaperclips' ||
		file.version !== 1 ||
		!Array.isArray(file.messages) ||
		!file.messages.length ||
		!file.messages.every((m: unknown) => typeof m === 'string') ||
		![file.prestigeU, file.prestigeS].every(
			(n) => Number.isSafeInteger(n) && n >= 0,
		)
	)
		throw Error('Invalid game');
	const records = parseSnapshot(text);
	if (!records) throw Error('Invalid snapshot');
	const game = records.saveGame;
	if (
		!Number.isFinite(game.ticks) ||
		!Number.isFinite(game.memory) ||
		!Number.isFinite(game.processors) ||
		!Number.isFinite(game.probeHarv) ||
		!Number.isFinite(game.probeTrust) ||
		!Number.isFinite(game.yomi) ||
		!Number.isSafeInteger(game.nextQchip) ||
		Number(game.nextQchip) < 0 ||
		Number(game.nextQchip) > 10
	)
		throw Error('Incomplete game');
	if (
		game.tourneyInProg &&
		(!Number.isSafeInteger(game.currentRound) ||
			Number(game.currentRound) < 0 ||
			Number(game.currentRound) >=
				records.saveStratsActive.filter(Boolean).length ** 2 ||
			!Number.isSafeInteger(game.rounds) ||
			Number(game.rounds) >
				records.saveStratsActive.filter(Boolean).length ** 2)
	)
		throw Error('Invalid round');
	return {
		records,
		messages: file.messages as string[],
		prestigeU: Number(file.prestigeU),
		prestigeS: Number(file.prestigeS),
	};
}
export function importGame(text: string, currentMessages: readonly string[]) {
	const { records, messages, prestigeU, prestigeS } = readGame(text);
	const prior = exportGame(currentMessages);
	const store = host.storage;
	const prefix = slotPrefix('');
	const writes = new Map<string, string>([
		[previousKey, prior],
		['paperclips:slot:', prefix],
		['paperclips:messages:', JSON.stringify(messages)],
		[prefix + 'savePrestige', JSON.stringify({ prestigeU, prestigeS })],
		[
			'paperclips:backup:',
			JSON.stringify({ version: 1, records: JSON.parse(prior).records }),
		],
	]);
	for (const key of Object.keys(snapshot()) as (keyof typeof records)[])
		writes.set(prefix + key, JSON.stringify(records[key]));
	writes.set('paperclips:v1:', JSON.stringify({ version: 1, records }));
	const rollback = new Map<string, string | null>();
	try {
		for (const [key, value] of writes) {
			const old = store.getItem(key);
			store.setItem(key, value);
			rollback.set(key, old);
		}
	} catch (error) {
		for (const [key, old] of [...rollback].reverse()) {
			if (old === null) store.removeItem(key);
			else store.setItem(key, old);
		}
		throw error;
	}
	host.restart();
}
