import { business } from './state.js';
import { ui } from './ui.js';
import { formatWithCommas } from './currency.js';

export function calculateRev() {
	business.incomeThen = business.incomeNow;
	business.incomeNow = business.income;
	business.incomeLastSecond =
		Math.round((business.incomeNow - business.incomeThen) * 100) / 100;

	business.incomeTracker.push(business.incomeLastSecond);

	if (business.incomeTracker.length > 10) {
		business.incomeTracker.splice(0, 1);
	}

	business.sum = 0;

	for (let i = 0; i < business.incomeTracker.length; i++) {
		business.sum =
			Math.round((business.sum + business.incomeTracker[i]) * 100) / 100;
	}

	business.trueAvgRev = business.sum / business.incomeTracker.length;

	let chanceOfPurchase = business.demand / 100;
	if (chanceOfPurchase > 1) {
		chanceOfPurchase = 1;
	}
	if (business.unsoldClips < 1) {
		chanceOfPurchase = 0;
	}

	business.avgSales =
		chanceOfPurchase * (0.7 * Math.pow(business.demand, 1.15)) * 10;
	business.avgRev =
		chanceOfPurchase *
		(0.7 * Math.pow(business.demand, 1.15)) *
		business.margin *
		10;

	if (business.demand > business.unsoldClips) {
		business.avgRev = business.trueAvgRev;
		business.avgSales = business.avgRev / business.margin;
	}

	ui.avgSales.innerHTML = String(
		formatWithCommas(Math.round(business.avgSales)),
	);
	ui.avgRev.innerHTML = String(formatWithCommas(business.avgRev, 2));
}

export function initEarnings() {
	business.revTimer = 0;
}
