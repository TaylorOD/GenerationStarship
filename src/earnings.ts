import { ui } from './ui.js';
import { business } from './state.js';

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

	business.rollingRevenue = business.sum / business.incomeTracker.length;

	let chanceOfPurchase = business.demand / 100;
	if (chanceOfPurchase > 1) {
		chanceOfPurchase = 1;
	}
	if (business.unsoldClips < 1) {
		chanceOfPurchase = 0;
	}

	business.averageSales =
		chanceOfPurchase * (0.7 * Math.pow(business.demand, 1.15)) * 10;
	business.averageRevenue =
		chanceOfPurchase *
		(0.7 * Math.pow(business.demand, 1.15)) *
		business.margin *
		10;

	if (business.demand > business.unsoldClips) {
		business.averageRevenue = business.rollingRevenue;
		business.averageSales = business.averageRevenue / business.margin;
	}

	ui.avgSales.textContent = String(
		formatWithCommas(Math.round(business.averageSales)),
	);
	ui.avgRev.textContent = String(formatWithCommas(business.averageRevenue, 2));
}

export function initEarnings() {
	business.revenueTimer = 0;
}
