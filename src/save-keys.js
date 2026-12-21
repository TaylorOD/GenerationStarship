// Generation Starship used these same keys with a shorter project list.
// Pick a namespace for each slot before the first write and keep it through resets.
const prefix = 'paperclips:';
function namespace(slot) {
	const key = 'saveGame' + slot;
	if (localStorage.getItem(prefix + key) !== null) return prefix;
	if (localStorage.getItem(key) === null) return '';
	try {
		const flags = JSON.parse(localStorage.getItem('saveProjectsFlags' + slot));
		const uses = JSON.parse(localStorage.getItem('saveProjectsUses' + slot));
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
const slots = ['', '1', '2'].map(namespace);
function storageKey(key) {
	const slot = Number(key.match(/[12]$/)?.[0] ?? 0);
	return slots[slot] + key;
}
export const saves = {
	getItem: (key) => localStorage.getItem(storageKey(key)),
	setItem: (key, value) => localStorage.setItem(storageKey(key), value),
	removeItem: (key) => localStorage.removeItem(storageKey(key)),
};
