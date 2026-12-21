import type { Output, Platform } from './ui.js';
function output(value = ''): Output {
	return {
		textContent: '',
		disabled: false,
		value,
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
	const controls: Record<string, Output> = {
		slider: output('0'),
		investStrat: output('low'),
		stratPicker: output('10'),
	};
	return {
		outputs: new Proxy(controls, {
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
		arena: () => ({ fillStyle: '', fillRect() {}, clear() {} }),
	};
}
