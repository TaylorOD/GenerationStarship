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
			ui.unusedClipsDisplay.innerHTML = String(
				formatLargeNumber(business.unusedClips),
			);
		}

		if (run.humanFlag == 0 && run.dismantle < 1) {
			ui.transWire.innerHTML = String(formatLargeNumber(business.wire));
			ui.nanoWire.innerHTML = String(formatLargeNumber(business.wire));
		}

		if (run.milestoneFlag < 15) {
			ui.clips.innerHTML = String(
				formatWithCommas(Math.ceil(business.clips), 0),
			);
		}
		ui.wire.innerHTML = String(formatWithCommas(business.wire));
		ui.unsoldClips.innerHTML = String(
			formatWithCommas(business.unsoldClips, 0),
		);
	}

	if (run.dismantle >= 4) {
		ui.transWire.innerHTML = String(formatWithCommas(business.wire));
	}
}

export function makeClipper() {
	if (business.funds >= business.clipperCost) {
		// thank you @luzi82
		business.clipmakerLevel = business.clipmakerLevel + 1;
		business.funds = business.funds - business.clipperCost;
		ui.clipmakerLevel2.innerHTML = String(business.clipmakerLevel);
	}

	business.clipperCost = Math.pow(1.1, business.clipmakerLevel) + 5;
	ui.clipperCost.innerHTML = String(formatWithCommas(business.clipperCost, 2));
}

export function makeMegaClipper() {
	if (business.funds >= business.megaClipperCost) {
		business.megaClipperLevel = business.megaClipperLevel + 1;
		business.funds = business.funds - business.megaClipperCost;
		ui.megaClipperLevel.innerHTML = String(business.megaClipperLevel);
		ui.funds.innerHTML = String(formatWithCommas(business.funds, 2));
	}

	business.megaClipperCost = Math.pow(1.07, business.megaClipperLevel) * 1000;
	ui.megaClipperCost.innerHTML = String(
		formatWithCommas(business.megaClipperCost, 2),
	);
}

export function updateUpgrades() {
	let nfup = 0;
	let ndup = 0;

	if (industry.maxFactoryLevel < 10) {
		nfup = 10;
	} else if (industry.maxFactoryLevel < 20) {
		nfup = 20;
	} else if (industry.maxFactoryLevel < 50) {
		nfup = 50;
	}

	if (industry.maxDroneLevel < 500) {
		ndup = 500;
	} else if (industry.maxDroneLevel < 5000) {
		ndup = 5000;
	} else if (industry.maxDroneLevel < 50000) {
		ndup = 50000;
	}

	ui.nextFactoryUpgrade.innerHTML = String(formatWithCommas(nfup));
	ui.nextDroneUpgrade.innerHTML = String(formatWithCommas(ndup));
}

export function initClippers() {
	industry.maxFactoryLevel = 0;
	industry.maxDroneLevel = 0;
}
