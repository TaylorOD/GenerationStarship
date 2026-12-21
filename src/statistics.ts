import { ui } from './ui.js';
import { business, run, computer, industry } from './state.js';

import { formatWithCommas } from './currency.js';
import { formatLargeNumber } from './numbers.js';

export function updateStats() {
	if (business.wire === 1) {
		ui.inchSpan.innerHTML = 'inch';
	} else {
		ui.inchSpan.innerHTML = 'inches';
	}

	if (run.milestoneFlag < 15) {
		ui.clips.innerHTML = String(formatWithCommas(Math.ceil(business.clips), 0));
	}

	if (run.milestoneFlag === 15 && run.dismantle == 0) {
		ui.clips.innerHTML =
			'29,999,999,999,999,900,000,000,000,000,000,000,000,000,000,000,000,000,000';
		ui.clipCountCrunched.innerHTML = '29.9 septendecillion';
	}

	if (run.dismantle === 1) {
		ui.clips.innerHTML =
			'29,999,999,999,999,999,999,999,999,999,999,999,999,000,000,000,000,000,000';
		ui.clipCountCrunched.innerHTML = '29.9 septendecillion';
	}

	if (run.dismantle === 2) {
		ui.clips.innerHTML =
			'29,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,000,000,000';
		ui.clipCountCrunched.innerHTML = '29.9 septendecillion';
	}

	if (run.dismantle === 3) {
		ui.clips.innerHTML =
			'29,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,900';
		ui.clipCountCrunched.innerHTML = '29.9 septendecillion';
	}

	if (run.dismantle >= 4) {
		if (run.finalClips < 10) {
			ui.clips.innerHTML = String(
				'29,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,' +
					'90' +
					run.finalClips,
			);
			ui.clipCountCrunched.innerHTML = '29.9 septendecillion';
		} else if (run.finalClips > 9 && run.finalClips < 100) {
			ui.clips.innerHTML = String(
				'29,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,' +
					'9' +
					run.finalClips,
			);
			ui.clipCountCrunched.innerHTML = '29.9 septendecillion';
		} else if (run.finalClips === 100) {
			ui.clips.innerHTML =
				'30,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000';
			ui.clipCountCrunched.innerHTML = '30.0 septendecillion';
		}
	}

	ui.clipmakerRate.innerHTML = String(
		formatWithCommas(Math.round(business.clipRate)),
	);
	if (run.humanFlag === 1) {
		ui.clipmakerRate2.innerHTML = String(formatWithCommas(business.clipRate));
	} else {
		ui.clipmakerRate2.innerHTML = String(formatLargeNumber(business.clipRate));
	}
	ui.nanoWire.innerHTML = String(formatLargeNumber(business.wire));
	ui.funds.innerHTML = String(formatWithCommas(business.funds, 2));
	ui.unsoldClips.innerHTML = String(formatWithCommas(business.unsoldClips, 0));

	ui.demand.innerHTML = String(formatWithCommas(business.demand * 10, 0));
	ui.operations.innerHTML = String(formatWithCommas(computer.operations));
	ui.trust.innerHTML = String(formatWithCommas(computer.trust));
	ui.nextTrust.innerHTML = String(
		formatWithCommas(Math.floor(computer.nextTrust)),
	);
	if (computer.creativityOn) {
		ui.creativity.innerHTML = String(formatWithCommas(computer.creativity));
	}

	ui.factoryLevelDisplaySpace.innerHTML = String(
		formatLargeNumber(industry.factoryLevel),
	);
	ui.harvesterLevelSpace.innerHTML = String(
		formatLargeNumber(industry.harvesterLevel),
	);
	ui.wireDroneLevelSpace.innerHTML = String(
		formatLargeNumber(industry.wireDroneLevel),
	);
	ui.maxOps.innerHTML = String(formatWithCommas(computer.memory * 1000));
}
