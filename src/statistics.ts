import { ui } from './ui.js';
import { business, run, computer, industry } from './state.js';

import { formatWithCommas } from './currency.js';
import { formatLargeNumber } from './numbers.js';

export function updateStats() {
	if (business.wire === 1) {
		ui.inchSpan.textContent = 'inch';
	} else {
		ui.inchSpan.textContent = 'inches';
	}

	if (run.milestoneFlag < 15) {
		ui.clips.textContent = String(
			formatWithCommas(Math.ceil(business.clips), 0),
		);
	}

	if (run.milestoneFlag === 15 && run.dismantle == 0) {
		ui.clips.textContent =
			'29,999,999,999,999,900,000,000,000,000,000,000,000,000,000,000,000,000,000';
		ui.clipCountCrunched.textContent = '29.9 septendecillion';
	}

	if (run.dismantle === 1) {
		ui.clips.textContent =
			'29,999,999,999,999,999,999,999,999,999,999,999,999,000,000,000,000,000,000';
		ui.clipCountCrunched.textContent = '29.9 septendecillion';
	}

	if (run.dismantle === 2) {
		ui.clips.textContent =
			'29,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,000,000,000';
		ui.clipCountCrunched.textContent = '29.9 septendecillion';
	}

	if (run.dismantle === 3) {
		ui.clips.textContent =
			'29,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,900';
		ui.clipCountCrunched.textContent = '29.9 septendecillion';
	}

	if (run.dismantle >= 4) {
		if (run.finalClips < 10) {
			ui.clips.textContent = String(
				'29,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,' +
					'90' +
					run.finalClips,
			);
			ui.clipCountCrunched.textContent = '29.9 septendecillion';
		} else if (run.finalClips > 9 && run.finalClips < 100) {
			ui.clips.textContent = String(
				'29,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,999,' +
					'9' +
					run.finalClips,
			);
			ui.clipCountCrunched.textContent = '29.9 septendecillion';
		} else if (run.finalClips === 100) {
			ui.clips.textContent =
				'30,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000';
			ui.clipCountCrunched.textContent = '30.0 septendecillion';
		}
	}

	ui.clipmakerRate.textContent = String(
		formatWithCommas(Math.round(business.clipRate)),
	);
	if (run.humanFlag === 1) {
		ui.clipmakerRate2.textContent = String(formatWithCommas(business.clipRate));
	} else {
		ui.clipmakerRate2.textContent = String(
			formatLargeNumber(business.clipRate),
		);
	}
	ui.nanoWire.textContent = String(formatLargeNumber(business.wire));
	ui.funds.textContent = String(formatWithCommas(business.funds, 2));
	ui.unsoldClips.textContent = String(
		formatWithCommas(business.unsoldClips, 0),
	);

	ui.demand.textContent = String(formatWithCommas(business.demand * 10, 0));
	ui.operations.textContent = String(formatWithCommas(computer.operations));
	ui.trust.textContent = String(formatWithCommas(computer.trust));
	ui.nextTrust.textContent = String(
		formatWithCommas(Math.floor(computer.nextTrust)),
	);
	if (computer.creativityOn) {
		ui.creativity.textContent = String(formatWithCommas(computer.creativity));
	}

	ui.factoryLevelDisplaySpace.textContent = String(
		formatLargeNumber(industry.factoryLevel),
	);
	ui.harvesterLevelSpace.textContent = String(
		formatLargeNumber(industry.harvesterLevel),
	);
	ui.wireDroneLevelSpace.textContent = String(
		formatLargeNumber(industry.wireDroneLevel),
	);
	ui.maxOps.textContent = String(formatWithCommas(computer.memory * 1000));
}
