type Controls = Record<string, HTMLElement> & {
	stratPicker: HTMLSelectElement;
	slider: HTMLInputElement;
	investStrat: HTMLSelectElement;
} & Record<`btn${string}`, HTMLButtonElement>;
export const ui = Object.fromEntries(
	Array.from(document.querySelectorAll<HTMLElement>('[id]'), (el) => [
		el.id,
		el,
	]),
) as Controls;
