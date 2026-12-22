import type { OutputId } from './output-ids.js';
import type { Project } from './model.js';
export interface Output {
	textContent: string | null;
	disabled: boolean;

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
export interface Sprite {
	x: number;
	y: number;
	color: string;
	explosion?: number;
}
export function playerInputs() {
	return { swarmBalance: '0', investmentRisk: 'low', strategy: '10' };
}
export interface Platform {
	backgroundProgress?: boolean;
	replaying?: boolean;
	inputs: ReturnType<typeof playerInputs>;
	setSwarmBalance?: (value: string) => void;
	setInvestmentRisk?: (value: string) => void;
	outputs: Record<OutputId, Output>;
	storage: Store;
	message?: (text: string) => void;
	story?: {
		save(slot: string): void;
		load(slot: string): readonly string[];
		reset(): void;
	};
	showProject: (project: Project) => Output;
	resetStrategies: () => void;
	setStrategy?: (value: string) => void;
	addStrategy: (name: string, index: number) => void;
	ask: (message: string) => boolean;
	restart: () => void;
	loadMusic: (ready: () => void) => void;
	steadyDisplay?: () => boolean;
	playMusic: () => void;
	arena: (width: number, height: number) => (frame: readonly Sprite[]) => void;
}
export let host: Platform;
export let ui: Platform['outputs'];
export function configure(platform: Platform) {
	host = platform;
	ui = platform.outputs;
}
