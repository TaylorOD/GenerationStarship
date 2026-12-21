import type { Output } from './ui.js';
// Keep input values live. Only write text and styles when the requested value changes.
export function bindOutput(element: HTMLElement): Output {
	const styles = element.style;
	const last: Partial<Output['style']> = {};
	const style = {} as Output['style'];
	for (const key of [
		'display',
		'visibility',
		'opacity',
		'backgroundColor',
		'fontWeight',
	] as const) {
		Object.defineProperty(style, key, {
			get: () => styles[key],
			set: (value: string) => {
				if (last[key] === value) return;
				last[key] = value;
				if (styles[key] !== value) styles[key] = value;
			},
		});
	}
	let lastText: string | null | undefined;
	return {
		style,
		get textContent() {
			return element.textContent;
		},
		set textContent(value) {
			if (lastText === value) return;
			lastText = value;
			if (element.textContent !== value) element.textContent = value;
		},
		get value() {
			return (element as HTMLInputElement).value;
		},
		set value(value) {
			if (this.value !== value) (element as HTMLInputElement).value = value;
		},
		get disabled() {
			return (element as HTMLButtonElement).disabled;
		},
		set disabled(value) {
			if (this.disabled !== value)
				(element as HTMLButtonElement).disabled = value;
		},
		remove() {
			element.remove();
		},
	};
}
