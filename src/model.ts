import { type Output } from './ui.js';
export interface ProjectDefinition {
	id: string;
	title: string;
	priceTag: string;
	description: string;
	trigger(): boolean;
	cost(): boolean;
	effect(): void;
	uses?: number;
	flag?: number;
	element?: Output | null;
}
export interface Project extends ProjectDefinition {
	uses: number;
	flag: number;
	element: Output | null;
}
export interface Strategy {
	name: string;
	active: number;
	currentScore: number;
	currentPos: number;
	pickMove(): number;
}
export interface Stock {
	id: number;
	symbol: string;
	price: number;
	amount: number;
	total: number;
	profit: number;
	age: number;
}
export interface Chip {
	waveSeed: number;
	value: number;
	active: number;
}
export interface Battle {
	id: number;
	clipProbes: number;
	drifterProbes: number;
	victory: boolean;
	loss: boolean;
	whiteFlag: number;
	territory: number;
	reportCount: number;
	garbageFlag: number;
}
