import { host } from './ui.js';
// Saves with a different project count can share the same storage keys.
// Pick a namespace for each slot before the first write and keep it through resets.
const prefix = 'paperclips:';
function namespace(slot: string) {
	if (
		host.storage.getItem('paperclips:v1:' + slot) !== null ||
		host.storage.getItem('paperclips:backup:' + slot) !== null
	)
		return host.storage.getItem('paperclips:slot:' + slot) ?? '';
	const key = 'saveGame' + slot;
	if (host.storage.getItem(prefix + key) !== null) return prefix;
	if (host.storage.getItem(key) === null) return '';
	try {
		const flags = JSON.parse(
			host.storage.getItem('saveProjectsFlags' + slot) ?? 'null',
		);
		const uses = JSON.parse(
			host.storage.getItem('saveProjectsUses' + slot) ?? 'null',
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
		slots = ['', '1', '2'].map(namespace);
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
