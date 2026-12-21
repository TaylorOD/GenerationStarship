import type { Platform, Output } from './ui.js';
const elements = Object.fromEntries(
	Array.from(document.querySelectorAll<HTMLElement>('[id]'), (el) => [
		el.id,
		el,
	]),
);
const picker = elements.stratPicker as HTMLSelectElement;
const music = new Audio();
export const browser: Platform = {
	outputs: elements as unknown as Record<string, Output>,
	storage: localStorage,
	showProject(project) {
		const button = document.createElement('button');
		button.id = project.id;
		button.className = 'projectButton';
		button.addEventListener('click', () => project.effect());
		const title = document.createElement('span');
		title.style.fontWeight = 'bold';
		title.textContent = project.title;
		button.append(
			title,
			project.priceTag,
			document.createElement('div'),
			project.description,
		);
		elements.projectListTop.append(button);
		return button;
	},
	resetStrategies() {
		picker.options.length = 2;
	},
	addStrategy(name, index) {
		picker.add(new Option(name, String(index)));
	},
	ask: (message) => confirm(message),
	restart: () => location.reload(),
	loadMusic(ready) {
		music.src = 'test.mp3';
		music.addEventListener('canplaythrough', ready, { once: true });
	},
	playMusic() {
		void music.play().catch(() => {});
	},
	arena(width, height) {
		const canvas = elements.canvas as HTMLCanvasElement;
		canvas.width = width;
		canvas.height = height;
		const ctx = canvas.getContext('2d')!;
		return Object.assign(ctx, {
			clear() {
				ctx.clearRect(0, 0, width, height);
			},
		});
	},
};
