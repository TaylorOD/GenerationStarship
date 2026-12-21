import { state } from './state.js';
import { ui } from './ui.js';
import { formatWithCommas } from './currency.js';
import { formatLargeNumber } from './numbers.js';

export function updateStats() {
	if (state.wire === 1) {
		ui.inchSpan.innerHTML = 'inch';
	} else {
		ui.inchSpan.innerHTML = 'inches';
	}

	if (state.milestoneFlag < 15) {
		ui.clips.innerHTML = String(formatWithCommas(Math.ceil(state.clips), 0));
	}

	if (state.milestoneFlag === 15 && state.dismantle == 0) {
		ui.clips.innerHTML =
			'29,999,999,999,999,900,000,000,000,000,000,000,000,000,000,000,000,000,000';
		ui.clipCountCrunched.innerHTML = '29.9 septendecillion';
	}

	if (state.dismantle === 1) {
		ui.clips.innerHTML =
			'29,999,999,999,999,999,999,999,999,999,999,999,999,000,000,000,000,000,000';
		ui.clipCountCrunched.innerHTML = '29.9 septendecillion';
	}

	if (state.dismantle === 2) {
		ui.clips.innerHTML =
			'29,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,000,000,000';
		ui.clipCountCrunched.innerHTML = '29.9 septendecillion';
	}

	if (state.dismantle === 3) {
		ui.clips.innerHTML =
			'29,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,900';
		ui.clipCountCrunched.innerHTML = '29.9 septendecillion';
	}

	if (state.dismantle >= 4) {
		if (state.finalClips < 10) {
			ui.clips.innerHTML = String(
				'29,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,' +
					'90' +
					state.finalClips,
			);
			ui.clipCountCrunched.innerHTML = '29.9 septendecillion';
		} else if (state.finalClips > 9 && state.finalClips < 100) {
			ui.clips.innerHTML = String(
				'29,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,' +
					'9' +
					state.finalClips,
			);
			ui.clipCountCrunched.innerHTML = '29.9 septendecillion';
		} else if (state.finalClips === 100) {
			ui.clips.innerHTML =
				'30,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000';
			ui.clipCountCrunched.innerHTML = '30.0 septendecillion';
		}
	}

	ui.clipmakerRate.innerHTML = String(
		formatWithCommas(Math.round(state.clipRate)),
	);
	if (state.humanFlag === 1) {
		ui.clipmakerRate2.innerHTML = String(formatWithCommas(state.clipRate));
	} else {
		ui.clipmakerRate2.innerHTML = String(formatLargeNumber(state.clipRate));
	}
	ui.nanoWire.innerHTML = String(formatLargeNumber(state.wire));
	ui.funds.innerHTML = String(formatWithCommas(state.funds, 2));
	ui.unsoldClips.innerHTML = String(formatWithCommas(state.unsoldClips, 0));

	ui.demand.innerHTML = String(formatWithCommas(state.demand * 10, 0));
	ui.operations.innerHTML = String(formatWithCommas(state.operations));
	ui.trust.innerHTML = String(formatWithCommas(state.trust));
	ui.nextTrust.innerHTML = String(
		formatWithCommas(Math.floor(state.nextTrust)),
	);
	if (state.creativityOn) {
		ui.creativity.innerHTML = String(formatWithCommas(state.creativity));
	}

	ui.factoryLevelDisplaySpace.innerHTML = String(
		formatLargeNumber(state.factoryLevel),
	);
	ui.harvesterLevelSpace.innerHTML = String(
		formatLargeNumber(state.harvesterLevel),
	);
	ui.wireDroneLevelSpace.innerHTML = String(
		formatLargeNumber(state.wireDroneLevel),
	);
	ui.maxOps.innerHTML = String(formatWithCommas(state.memory * 1000));
}
