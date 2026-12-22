import { projectCard } from './components.js';
import { soundtrack as music } from './soundtrack.js';
import { recordMessage, story } from './history.js';
import { outputIds } from './output-ids.js';
import { beforeCalculation, present } from './presentation.js';
import { bindOutput, paintBattle } from './render.js';
import { type Platform, playerInputs } from './ui.js';
const elements = Object.fromEntries(
	outputIds.map((id) => {
		const element = document.getElementById(id);
		if (!element) throw new Error('Missing game control ' + id);
		return [id, element];
	}),
) as Record<(typeof outputIds)[number], HTMLElement>;
const investmentRisk = elements.investStrat as HTMLSelectElement;
const picker = elements.stratPicker as HTMLSelectElement;

export const browser: Platform = {
	inputs: playerInputs(),
	setSwarmBalance(value) {
		present(() => {
			(elements.slider as HTMLInputElement).value = value;
		});
	},
	setInvestmentRisk(value) {
		present(() => {
			investmentRisk.value = value;
		});
	},
	outputs: Object.fromEntries(
		Object.entries(elements).map(([key, element]) => [
			key,
			bindOutput(element),
		]),
	) as Platform['outputs'],
	storage: localStorage,
	story,
	message: recordMessage,
	showProject(project) {
		return bindOutput(undefined, () => {
			const button = projectCard(project);
			elements.projectListTop.append(button);
			return button;
		});
	},
	resetStrategies() {
		present(() => {
			picker.options.length = 2;
		});
	},
	setStrategy(value) {
		present(() => {
			picker.value = value;
		});
	},
	addStrategy(name, index) {
		present(() => picker.add(new Option(name, String(index))));
	},
	ask: (message) => confirm(message),
	restart: () => {
		restarting = true;
		location.reload();
	},
	loadMusic(ready) {
		present(() => {
			music.src = 'test.mp3';
			music.addEventListener('canplaythrough', ready, { once: true });
		});
	},
	steadyDisplay: () => steady,
	playMusic() {
		present(() => {
			void music.play().catch(() => {});
		});
	},
	arena(width, height) {
		const canvas = elements.canvas as HTMLCanvasElement;
		present(() => {
			canvas.width = width;
			canvas.height = height;
		});
		return (frame) => present(() => paintBattle(canvas, frame));
	},
};
export let restarting = false;
let steady = false;
const preference = matchMedia('(prefers-reduced-motion: reduce)');
const background = document.querySelector<HTMLInputElement>(
	'#backgroundProgress',
);
function sample() {
	browser.backgroundProgress = background?.checked ?? false;
	browser.inputs.swarmBalance = (elements.slider as HTMLInputElement).value;
	browser.inputs.strategy = picker.value;
	browser.inputs.investmentRisk = investmentRisk.value;
	steady =
		document.documentElement.dataset.theme === 'mobile' || preference.matches;
}
sample();
beforeCalculation(sample);
