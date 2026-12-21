import { ui } from './ui.js';
import { business } from './state.js';

import { formatWithCommas } from './currency.js';

export function buyAds() {
	if (business.funds >= business.adCost) {
		business.marketingLevel = business.marketingLevel + 1;
		business.funds = business.funds - business.adCost;
		business.adCost = Math.floor(business.adCost * 2);
		ui.adCost.textContent = String(formatWithCommas(business.adCost, 2));
		ui.funds.textContent = String(formatWithCommas(business.funds, 2));
		ui.marketingLvl.textContent = String(business.marketingLevel);
	}
}

export function sellClips(clipsDemanded: number) {
	if (business.unsoldClips > 0) {
		if (clipsDemanded > business.unsoldClips) {
			business.transaction =
				Math.floor(business.unsoldClips * business.margin * 1000) / 1000;
			business.funds = business.funds + business.transaction;
			business.income = business.income + business.transaction;
			business.clipsSold = business.clipsSold + business.unsoldClips;
			business.unsoldClips = 0;
		} else {
			business.transaction =
				Math.floor(clipsDemanded * business.margin * 1000) / 1000;
			business.funds =
				Math.floor((business.funds + business.transaction) * 100) / 100;
			business.income = business.income + business.transaction;
			business.clipsSold = business.clipsSold + clipsDemanded;
			business.unsoldClips = business.unsoldClips - clipsDemanded;
		}
	}
}

export function raisePrice() {
	business.margin = Math.round((business.margin + 0.01) * 100) / 100;
	ui.demand.textContent = String(business.demand.toFixed(2));
	ui.margin.textContent = String(business.margin.toFixed(2));
}

export function lowerPrice() {
	if (business.margin >= 0.01) {
		business.margin = Math.round((business.margin - 0.01) * 100) / 100;
		ui.demand.textContent = String(business.demand.toFixed(2));
		ui.margin.textContent = String(business.margin.toFixed(2));
	}
}
