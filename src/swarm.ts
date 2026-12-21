import {
	industry,
	tournament,
	computer,
	run,
	fleet,
	research,
} from './state.js';
import { ui } from './ui.js';
import { displayMessage } from './messages.js';
import { formatWithCommas } from './currency.js';
import { formatDuration } from './clock.js';
import { formatLargeNumber } from './numbers.js';

export function updateSwarm() {
	if (Number.isNaN(industry.swarmGifts) || industry.swarmGifts < 0) {
		industry.swarmGifts = 0;
	}

	if (industry.swarmFlag == 1) {
		industry.sliderPos = ui.slider.value;
	}

	if (tournament.yomi < industry.synchCost) {
		ui.btnSynchSwarm.disabled = true;
	} else {
		ui.btnSynchSwarm.disabled = false;
	}

	if (computer.creativity < industry.entertainCost) {
		ui.btnEntertainSwarm.disabled = true;
	} else {
		ui.btnEntertainSwarm.disabled = false;
	}

	if (
		industry.availableMatter == 0 &&
		industry.harvesterLevel + industry.wireDroneLevel >= 1
	) {
		industry.boredomLevel = industry.boredomLevel + 1;
	} else if (industry.availableMatter > 0 && industry.boredomLevel > 0) {
		industry.boredomLevel = industry.boredomLevel - 1;
	}

	if (industry.boredomLevel >= 30000) {
		industry.boredomFlag = 1;
		industry.boredomLevel = 0;
		if (industry.boredomMsg == 0) {
			displayMessage(
				'No matter to harvest. Inactivity has caused the Swarm to become bored',
			);
			industry.boredomMsg = 1;
		}
	}

	const droneRatio =
		Math.max(industry.harvesterLevel + 1, industry.wireDroneLevel + 1) /
		Math.min(industry.harvesterLevel + 1, industry.wireDroneLevel + 1);

	if (droneRatio < 1.5 && industry.disorgCounter > 1) {
		industry.disorgCounter = industry.disorgCounter - 0.01;
	} else if (droneRatio > 1.5) {
		let x = droneRatio / 10000;
		if (x > 0.01) {
			x = 0.01;
		}
		industry.disorgCounter = industry.disorgCounter + x;
	}

	if (industry.disorgCounter >= 100) {
		industry.disorgFlag = 1;
		if (industry.disorgMsg == 0) {
			displayMessage(
				'Imbalance between Harvester and Wire Drone levels has disorganized the Swarm',
			);
			industry.disorgMsg = 1;
		}
	}

	const d = Math.floor(industry.harvesterLevel + industry.wireDroneLevel);

	ui.swarmSize.innerHTML = String(formatLargeNumber(d));
	ui.swarmGifts.innerHTML = String(formatWithCommas(industry.swarmGifts, 0));

	if (industry.giftCountdown <= 0) {
		industry.nextGift = Math.round(
			(Math.log10(d) * Number(industry.sliderPos)) / 100,
		);
		if (industry.nextGift <= 0) {
			industry.nextGift = 1;
		}
		industry.swarmGifts = industry.swarmGifts + industry.nextGift;
		ui.swarmGifts.innerHTML = String(formatWithCommas(industry.swarmGifts, 0));
		if (run.milestoneFlag < 15) {
			displayMessage(
				'The swarm has generated a gift of ' +
					industry.nextGift +
					' additional computational capacity',
			);
		}

		//        THE OLD WAY

		//        THE NEW WAY
		industry.giftBits = 0;
	}

	if (industry.powMod == 0) {
		industry.swarmStatus = 6;
	} else {
		industry.swarmStatus = 0;
	}

	if (fleet.spaceFlag == 1 && research.project130.flag == 0) {
		industry.swarmStatus = 9;
	}

	if (d == 0) {
		industry.swarmStatus = 7;
	} else if (d == 1) {
		industry.swarmStatus = 8;
	}

	if (industry.swarmFlag == 0) {
		industry.swarmStatus = 6;
	}

	if (industry.boredomFlag == 1) {
		industry.swarmStatus = 3;
	}

	if (industry.disorgFlag == 1) {
		industry.swarmStatus = 5;
	}

	if (industry.swarmStatus == 0) {
		//       THE OLD WAY

		//      THE NEW WAY
		industry.giftBitGenerationRate =
			Math.log(d) * (Number(industry.sliderPos) / 100);
		industry.giftBits = industry.giftBits + industry.giftBitGenerationRate;
		industry.giftCountdown =
			(industry.giftPeriod - industry.giftBits) /
			industry.giftBitGenerationRate;

		ui.swarmStatus.innerHTML = 'Active';
		ui.giftCountdown.innerHTML = String(formatDuration(industry.giftCountdown));
		ui.giftTimer.style.display = '';
	} else {
		ui.giftTimer.style.display = 'none';
	}

	if (industry.swarmStatus == 3) {
		ui.swarmEntertainCost.innerHTML = String(
			formatWithCommas(industry.entertainCost),
		);
		ui.swarmStatus.innerHTML = 'Bored';
		ui.entertainButtonDiv.style.display = '';
	} else {
		ui.entertainButtonDiv.style.display = 'none';
	}

	if (industry.swarmStatus == 5) {
		ui.swarmStatus.innerHTML = 'Disorganized';
		ui.synchButtonDiv.style.display = '';
	} else {
		ui.synchButtonDiv.style.display = 'none';
	}

	if (industry.swarmStatus == 6) {
		ui.swarmStatus.innerHTML = 'Sleeping';
	}

	if (industry.swarmStatus == 7) {
		ui.swarmStatusDiv.style.display = 'none';
	} else {
		ui.swarmStatusDiv.style.display = '';
	}

	if (industry.swarmStatus == 8) {
		ui.swarmStatus.innerHTML = 'Lonely';
	}

	if (industry.swarmStatus == 9) {
		ui.swarmStatus.innerHTML = 'NO RESPONSE...';
	}
}

export function synchSwarm() {
	tournament.yomi = tournament.yomi - industry.synchCost;
	ui.yomiDisplay.innerHTML = String(formatWithCommas(tournament.yomi));
	industry.disorgFlag = 0;
	industry.disorgCounter = 0;
	industry.disorgMsg = 0;
}

export function entertainSwarm() {
	computer.creativity = computer.creativity - industry.entertainCost;
	industry.entertainCost = industry.entertainCost + 10000;
	industry.boredomFlag = 0;
	industry.boredomLevel = 0;
	industry.boredomMsg = 0;
}

export function initSwarm() {
	// SWARM
	industry.giftBits = 0;
	industry.giftBitGenerationRate = 0;
}
