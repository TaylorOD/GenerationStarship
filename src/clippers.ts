import { ui } from './ui.js';
import { run, business, industry } from './state.js';

import { formatWithCommas } from './currency.js';
import { formatLargeNumber } from './numbers.js';

export function clipClick(number: number) {
	if (run.dismantle >= 4) {
		run.finalClips++;
	}

	if (business.wire >= 1) {
		if (number > business.wire) {
			number = business.wire;
		}

		business.clips = business.clips + number;
		business.unsoldClips = business.unsoldClips + number;
		business.wire = business.wire - number;
		business.unusedClips = business.unusedClips + number;

		if (run.humanFlag == 0) {
			ui.unusedClipsDisplay.textContent = String(
				formatLargeNumber(business.unusedClips),
			);
		}

		if (run.humanFlag == 0 && run.dismantle < 1) {
			ui.transWire.textContent = String(formatLargeNumber(business.wire));
			ui.nanoWire.textContent = String(formatLargeNumber(business.wire));
		}

		if (run.milestoneFlag < 15) {
			ui.clips.textContent = String(
				formatWithCommas(Math.ceil(business.clips), 0),
			);
		}
		ui.wire.textContent = String(formatWithCommas(business.wire));
		ui.unsoldClips.textContent = String(
			formatWithCommas(business.unsoldClips, 0),
		);
	}

	if (run.dismantle >= 4) {
		ui.transWire.textContent = String(formatWithCommas(business.wire));
	}
}

export function makeClipper() {
	if (business.funds >= business.clipperCost) {
		// thank you @luzi82
		business.clipmakerLevel = business.clipmakerLevel + 1;
		business.funds = business.funds - business.clipperCost;
		ui.clipmakerLevel2.textContent = String(business.clipmakerLevel);
	}

	business.clipperCost = Math.pow(1.1, business.clipmakerLevel) + 5;
	ui.clipperCost.textContent = String(
		formatWithCommas(business.clipperCost, 2),
	);
}

export function makeMegaClipper() {
	if (business.funds >= business.megaClipperCost) {
		business.megaClipperLevel = business.megaClipperLevel + 1;
		business.funds = business.funds - business.megaClipperCost;
		ui.megaClipperLevel.textContent = String(business.megaClipperLevel);
		ui.funds.textContent = String(formatWithCommas(business.funds, 2));
	}

	business.megaClipperCost = Math.pow(1.07, business.megaClipperLevel) * 1000;
	ui.megaClipperCost.textContent = String(
		formatWithCommas(business.megaClipperCost, 2),
	);
}

export function updateUpgrades() {
	let nextFactoryUpgrade = 0;
	let nextDroneUpgrade = 0;

	if (industry.maxFactoryLevel < 10) {
		nextFactoryUpgrade = 10;
	} else if (industry.maxFactoryLevel < 20) {
		nextFactoryUpgrade = 20;
	} else if (industry.maxFactoryLevel < 50) {
		nextFactoryUpgrade = 50;
	}

	if (industry.maxDroneLevel < 500) {
		nextDroneUpgrade = 500;
	} else if (industry.maxDroneLevel < 5000) {
		nextDroneUpgrade = 5000;
	} else if (industry.maxDroneLevel < 50000) {
		nextDroneUpgrade = 50000;
	}

	ui.nextFactoryUpgrade.textContent = String(
		formatWithCommas(nextFactoryUpgrade),
	);
	ui.nextDroneUpgrade.textContent = String(formatWithCommas(nextDroneUpgrade));
}

export function initClippers() {
	industry.maxFactoryLevel = 0;
	industry.maxDroneLevel = 0;
}
