import { host, type Store } from './ui.js';
// Saves with a different project count can share the same storage keys.
// Pick a namespace for each slot before the first write and keep it through resets.
const prefix = 'paperclips:';
function namespace(slot: string, storage: Store) {
	if (
		storage.getItem('paperclips:v1:' + slot) !== null ||
		storage.getItem('paperclips:backup:' + slot) !== null
	)
		return storage.getItem('paperclips:slot:' + slot) ?? '';
	const key = 'saveGame' + slot;
	if (storage.getItem(prefix + key) !== null) return prefix;
	if (storage.getItem(key) === null) return '';
	try {
		const flags = JSON.parse(
			storage.getItem('saveProjectsFlags' + slot) ?? 'null',
		);
		const uses = JSON.parse(
			storage.getItem('saveProjectsUses' + slot) ?? 'null',
		);
		if (
			Array.isArray(flags) &&
			Array.isArray(uses) &&
			flags.length === 96 &&
			uses.length === 96
		)
			return '';
	} catch {
		// Keep unreadable data intact too.
	}
	return prefix;
}
let slots: string[];
let previous: typeof host.storage;
function getSlots() {
	if (previous !== host.storage) {
		previous = host.storage;
		slots = ['', '1', '2'].map((slot) => namespace(slot, host.storage));
	}
	return slots;
}
function storageKey(key: string) {
	const slot = Number(key.match(/[12]$/)?.[0] ?? 0);
	return getSlots()[slot] + key;
}
export function slotPrefix(slot: string) {
	return getSlots()[Number(slot)];
}
export const saves = {
	getItem: (key: string) => host.storage.getItem(storageKey(key)),
	setItem: (key: string, value: string) =>
		host.storage.setItem(storageKey(key), value),
	removeItem: (key: string) => host.storage.removeItem(storageKey(key)),
};

export function clearCurrentGame(
	storage: Store,
	prefix = namespace('', storage),
) {
	for (const key of ['beforeImport', 'messages:', 'v1:', 'backup:', 'slot:'])
		storage.removeItem('paperclips:' + key);
	for (const key of [
		'saveGame',
		'saveProjectsUses',
		'saveProjectsFlags',
		'saveProjectsActive',
		'saveStratsActive',
	])
		storage.removeItem(prefix + key);
}
