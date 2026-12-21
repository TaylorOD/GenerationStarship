import { type Output, type Platform, playerInputs } from './ui.js';
function output(): Output {
	return {
		textContent: '',
		disabled: false,

		style: {
			display: '',
			visibility: '',
			backgroundColor: '',
			fontWeight: '',
			opacity: '',
		},
		remove() {},
	};
}
export function headless(data = new Map<string, string>()): Platform {
	return {
		inputs: playerInputs(),
		outputs: new Proxy({} as Record<string, Output>, {
			get: (obj, key: string) => (obj[key] ??= output()),
		}) as Platform['outputs'],
		storage: {
			getItem: (key) => data.get(key) ?? null,
			setItem: (key, value) => data.set(key, value),
			removeItem: (key) => data.delete(key),
		},
		showProject: () => output(),
		resetStrategies() {},
		addStrategy() {},
		ask: () => false,
		restart() {},
		loadMusic() {},
		playMusic() {},
		arena: () => () => {},
	};
}
