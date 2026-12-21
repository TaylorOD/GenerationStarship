import type { OutputId } from './output-ids.js';
import type { Project } from './model.js';
export interface Output {
	textContent: string | null;
	disabled: boolean;
	value: string;
	style: {
		display: string;
		visibility: string;
		opacity: string;
		backgroundColor: string;
		fontWeight: string;
	};
	remove(): void;
}
export type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
export interface Platform {
	outputs: Record<OutputId, Output>;
	storage: Store;
	message?: (text: string) => void;
	showProject: (project: Project) => Output;
	resetStrategies: () => void;
	addStrategy: (name: string, index: number) => void;
	ask: (message: string) => boolean;
	restart: () => void;
	loadMusic: (ready: () => void) => void;
	steadyDisplay?: () => boolean;
	playMusic: () => void;
	arena: (
		width: number,
		height: number,
	) => {
		fillStyle: string | CanvasGradient | CanvasPattern;
		fillRect: (x: number, y: number, width: number, height: number) => void;
		clear: () => void;
	};
}
export let host: Platform;
export let ui: Platform['outputs'];
export function configure(platform: Platform) {
	host = platform;
	ui = platform.outputs;
}
