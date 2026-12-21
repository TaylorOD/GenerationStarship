import type { Output, Sprite } from './ui.js';
import { property, present } from './presentation.js';

// Each field has its own in memory value. Only the commit reads or writes its target.
export function bindOutput(
	initial?: HTMLElement,
	create?: () => HTMLElement,
): Output {
	let target = initial;
	if (create)
		present(() => {
			target = create();
		});
	const style = {} as Output['style'];
	for (const key of [
		'display',
		'visibility',
		'opacity',
		'backgroundColor',
		'fontWeight',
	] as const) {
		Object.defineProperty(
			style,
			key,
			property(
				() => target?.style[key] ?? '',
				(value) => {
					target!.style[key] = value;
				},
			),
		);
	}
	const output = {
		style,

		remove() {
			present(() => target!.remove());
		},
	};
	Object.defineProperties(output, {
		textContent: property<string | null>(
			() => target?.textContent ?? '',
			(value) => {
				target!.textContent = value;
			},
		),
		disabled: property(
			() => (target as HTMLButtonElement)?.disabled ?? false,
			(value) => {
				(target as HTMLButtonElement).disabled = value;
			},
		),
	});
	return output as Output;
}

export function paintBattle(
	canvas: HTMLCanvasElement,
	frame: readonly Sprite[],
) {
	const ctx = canvas.getContext('2d')!;
	ctx.clearRect(0, 0, canvas.width, canvas.height);
	for (const { x, y, color, explosion } of frame) {
		ctx.fillStyle = color;
		if (explosion === undefined) {
			ctx.fillRect(x - 1, y - 1, 2, 2);
			continue;
		}
		if (explosion < 1) ctx.fillRect(x - 3, y - 3, 7, 7);
		else if (explosion < 2) ctx.fillRect(x - 1, y - 1, 3, 3);
		for (const dx of [explosion, -explosion])
			for (const dy of [explosion, -explosion])
				ctx.fillRect(x + dx, y + dy, 1, 1);
	}
}
