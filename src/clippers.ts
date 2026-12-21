import { state } from './state.js';
import { ui } from './ui.js';
import { formatWithCommas } from './currency.js';
import { formatLargeNumber } from './numbers.js';

export function clipClick(number: number) {
	if (state.dismantle >= 4) {
		state.finalClips++;
	}

	if (state.wire >= 1) {
		if (number > state.wire) {
			number = state.wire;
		}

		state.clips = state.clips + number;
		state.unsoldClips = state.unsoldClips + number;
		state.wire = state.wire - number;
		state.unusedClips = state.unusedClips + number;

		if (state.humanFlag == 0) {
			ui.unusedClipsDisplay.innerHTML = String(
				formatLargeNumber(state.unusedClips),
			);
		}

		if (state.humanFlag == 0 && state.dismantle < 1) {
			ui.transWire.innerHTML = String(formatLargeNumber(state.wire));
			ui.nanoWire.innerHTML = String(formatLargeNumber(state.wire));
		}

		if (state.milestoneFlag < 15) {
			ui.clips.innerHTML = String(formatWithCommas(Math.ceil(state.clips), 0));
		}
		ui.wire.innerHTML = String(formatWithCommas(state.wire));
		ui.unsoldClips.innerHTML = String(formatWithCommas(state.unsoldClips, 0));
	}

	if (state.dismantle >= 4) {
		ui.transWire.innerHTML = String(formatWithCommas(state.wire));
	}
}

export function makeClipper() {
	if (state.funds >= state.clipperCost) {
		// thank you @luzi82
		state.clipmakerLevel = state.clipmakerLevel + 1;
		state.funds = state.funds - state.clipperCost;
		ui.clipmakerLevel2.innerHTML = String(state.clipmakerLevel);
	}

	state.clipperCost = Math.pow(1.1, state.clipmakerLevel) + 5;
	ui.clipperCost.innerHTML = String(formatWithCommas(state.clipperCost, 2));
}

export function makeMegaClipper() {
	if (state.funds >= state.megaClipperCost) {
		state.megaClipperLevel = state.megaClipperLevel + 1;
		state.funds = state.funds - state.megaClipperCost;
		ui.megaClipperLevel.innerHTML = String(state.megaClipperLevel);
		ui.funds.innerHTML = String(formatWithCommas(state.funds, 2));
	}

	state.megaClipperCost = Math.pow(1.07, state.megaClipperLevel) * 1000;
	ui.megaClipperCost.innerHTML = String(
		formatWithCommas(state.megaClipperCost, 2),
	);
}

export function updateUpgrades() {
	let nfup = 0;
	let ndup = 0;

	if (state.maxFactoryLevel < 10) {
		nfup = 10;
	} else if (state.maxFactoryLevel < 20) {
		nfup = 20;
	} else if (state.maxFactoryLevel < 50) {
		nfup = 50;
	}

	if (state.maxDroneLevel < 500) {
		ndup = 500;
	} else if (state.maxDroneLevel < 5000) {
		ndup = 5000;
	} else if (state.maxDroneLevel < 50000) {
		ndup = 50000;
	}

	ui.nextFactoryUpgrade.innerHTML = String(formatWithCommas(nfup));
	ui.nextDroneUpgrade.innerHTML = String(formatWithCommas(ndup));
}

export function initClippers() {
	state.maxFactoryLevel = 0;
	state.maxDroneLevel = 0;
}
