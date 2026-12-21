import { state } from './state.js';
import { ui } from './ui.js';
import { formatWithCommas } from './currency.js';

export function buyAds() {
	if (state.funds >= state.adCost) {
		state.marketingLvl = state.marketingLvl + 1;
		state.funds = state.funds - state.adCost;
		state.adCost = Math.floor(state.adCost * 2);
		ui.adCost.innerHTML = formatWithCommas(state.adCost, 2);
		ui.funds.innerHTML = formatWithCommas(state.funds, 2);
		ui.marketingLvl.innerHTML = state.marketingLvl;
	}
}

export function sellClips(clipsDemanded) {
	if (state.unsoldClips > 0) {
		if (clipsDemanded > state.unsoldClips) {
			state.transaction =
				Math.floor(state.unsoldClips * state.margin * 1000) / 1000;
			state.funds = state.funds + state.transaction;
			state.income = state.income + state.transaction;
			state.clipsSold = state.clipsSold + state.unsoldClips;
			state.unsoldClips = 0;
		} else {
			state.transaction =
				Math.floor(clipsDemanded * state.margin * 1000) / 1000;
			state.funds = Math.floor((state.funds + state.transaction) * 100) / 100;
			state.income = state.income + state.transaction;
			state.clipsSold = state.clipsSold + clipsDemanded;
			state.unsoldClips = state.unsoldClips - clipsDemanded;
		}
	}
}

export function raisePrice() {
	state.margin = Math.round((state.margin + 0.01) * 100) / 100;
	ui.demand.innerHTML = state.demand.toFixed(2);
	ui.margin.innerHTML = state.margin.toFixed(2);
}

export function lowerPrice() {
	if (state.margin >= 0.01) {
		state.margin = Math.round((state.margin - 0.01) * 100) / 100;
		ui.demand.innerHTML = state.demand.toFixed(2);
		ui.margin.innerHTML = state.margin.toFixed(2);
	}
}
