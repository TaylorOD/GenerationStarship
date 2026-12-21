import type { Output } from './ui.js';
import { property } from './presentation.js';
export function bindOutput(element: HTMLElement): Output {
	const style = {} as Output['style'];
	for (const key of [
		'display',
		'visibility',
		'opacity',
		'backgroundColor',
		'fontWeight',
	] as const) {
		const field = property(
			() => element.style[key],
			(value) => {
				element.style[key] = value;
			},
		);
		let last: string | undefined;
		Object.defineProperty(style, key, {
			get: field.get,
			set(value: string) {
				if (last === value) return;
				last = value;
				field.set(value);
			},
		});
	}
	const text = property<string | null>(
		() => element.textContent,
		(value) => {
			element.textContent = value;
		},
	);
	const button = element as HTMLButtonElement;
	const disabled = property(
		() => button.disabled,
		(value) => {
			button.disabled = value;
		},
	);
	let lastText: string | null | undefined;
	return {
		style,
		get textContent() {
			return text.get();
		},
		set textContent(value) {
			if (lastText === value) return;
			lastText = value;
			text.set(value);
		},
		get disabled() {
			return disabled.get();
		},
		set disabled(value) {
			if (value !== disabled.get()) disabled.set(value);
		},
		// Inputs are live because the player can change them between ticks.
		get value() {
			return (element as HTMLInputElement).value;
		},
		set value(value) {
			if (this.value !== value) (element as HTMLInputElement).value = value;
		},
		remove() {
			element.remove();
		},
	};
}
