import { state } from './state.js';
import { ui } from './ui.js';
import { formatWithCommas } from './currency.js';

export function calculateRev() {
	state.incomeThen = state.incomeNow;
	state.incomeNow = state.income;
	state.incomeLastSecond =
		Math.round((state.incomeNow - state.incomeThen) * 100) / 100;

	state.incomeTracker.push(state.incomeLastSecond);

	if (state.incomeTracker.length > 10) {
		state.incomeTracker.splice(0, 1);
	}

	state.sum = 0;

	for (let i = 0; i < state.incomeTracker.length; i++) {
		state.sum = Math.round((state.sum + state.incomeTracker[i]) * 100) / 100;
	}

	state.trueAvgRev = state.sum / state.incomeTracker.length;

	let chanceOfPurchase = state.demand / 100;
	if (chanceOfPurchase > 1) {
		chanceOfPurchase = 1;
	}
	if (state.unsoldClips < 1) {
		chanceOfPurchase = 0;
	}

	state.avgSales = chanceOfPurchase * (0.7 * Math.pow(state.demand, 1.15)) * 10;
	state.avgRev =
		chanceOfPurchase * (0.7 * Math.pow(state.demand, 1.15)) * state.margin * 10;

	if (state.demand > state.unsoldClips) {
		state.avgRev = state.trueAvgRev;
		state.avgSales = state.avgRev / state.margin;
	}

	ui.avgSales.innerHTML = String(formatWithCommas(Math.round(state.avgSales)));
	ui.avgRev.innerHTML = String(formatWithCommas(state.avgRev, 2));
}

export function initEarnings() {
	state.revTimer = 0;
}
