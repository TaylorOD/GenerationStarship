import { state } from './state.js';
import { ui } from './ui.js';
import { displayMessage } from './messages.js';
import { formatWithCommas } from './currency.js';
import { formatDuration } from './clock.js';
import { formatLargeNumber } from './numbers.js';

export function updateSwarm() {
	if (isNaN(parseFloat(state.swarmGifts)) || state.swarmGifts < 0) {
		state.swarmGifts = 0;
	}

	if (state.swarmFlag == 1) {
		state.sliderPos = ui.slider.value;
	}

	if (state.yomi < state.synchCost) {
		ui.btnSynchSwarm.disabled = true;
	} else {
		ui.btnSynchSwarm.disabled = false;
	}

	if (state.creativity < state.entertainCost) {
		ui.btnEntertainSwarm.disabled = true;
	} else {
		ui.btnEntertainSwarm.disabled = false;
	}

	if (
		state.availableMatter == 0 &&
		state.harvesterLevel + state.wireDroneLevel >= 1
	) {
		state.boredomLevel = state.boredomLevel + 1;
	} else if (state.availableMatter > 0 && state.boredomLevel > 0) {
		state.boredomLevel = state.boredomLevel - 1;
	}

	if (state.boredomLevel >= 30000) {
		state.boredomFlag = 1;
		state.boredomLevel = 0;
		if (state.boredomMsg == 0) {
			displayMessage(
				'No matter to harvest. Inactivity has caused the Swarm to become bored',
			);
			state.boredomMsg = 1;
		}
	}

	const droneRatio =
		Math.max(state.harvesterLevel + 1, state.wireDroneLevel + 1) /
		Math.min(state.harvesterLevel + 1, state.wireDroneLevel + 1);

	if (droneRatio < 1.5 && state.disorgCounter > 1) {
		state.disorgCounter = state.disorgCounter - 0.01;
	} else if (droneRatio > 1.5) {
		let x = droneRatio / 10000;
		if (x > 0.01) {
			x = 0.01;
		}
		state.disorgCounter = state.disorgCounter + x;
	}

	if (state.disorgCounter >= 100) {
		state.disorgFlag = 1;
		if (state.disorgMsg == 0) {
			displayMessage(
				'Imbalance between Harvester and Wire Drone levels has disorganized the Swarm',
			);
			state.disorgMsg = 1;
		}
	}

	const d = Math.floor(state.harvesterLevel + state.wireDroneLevel);

	ui.swarmSize.innerHTML = formatLargeNumber(d);
	ui.swarmGifts.innerHTML = formatWithCommas(state.swarmGifts, 0);

	if (state.giftCountdown <= 0) {
		state.nextGift = Math.round((Math.log10(d) * state.sliderPos) / 100);
		if (state.nextGift <= 0) {
			state.nextGift = 1;
		}
		state.swarmGifts = state.swarmGifts + state.nextGift;
		ui.swarmGifts.innerHTML = formatWithCommas(state.swarmGifts, 0);
		if (state.milestoneFlag < 15) {
			displayMessage(
				'The swarm has generated a gift of ' +
					state.nextGift +
					' additional computational capacity',
			);
		}

		//        THE OLD WAY
		//        giftCountdown = giftPeriod;
		//        elapsedTime = 0;

		//        THE NEW WAY
		state.giftBits = 0;
	}

	if (state.powMod == 0) {
		state.swarmStatus = 6;
	} else {
		state.swarmStatus = 0;
	}

	if (state.spaceFlag == 1 && state.project130.flag == 0) {
		state.swarmStatus = 9;
	}

	if (d == 0) {
		state.swarmStatus = 7;
	} else if (d == 1) {
		state.swarmStatus = 8;
	}

	if (state.swarmFlag == 0) {
		state.swarmStatus = 6;
	}

	if (state.boredomFlag == 1) {
		state.swarmStatus = 3;
	}

	if (state.disorgFlag == 1) {
		state.swarmStatus = 5;
	}

	if (state.swarmStatus == 0) {
		//       THE OLD WAY
		//      elapsedTime = elapsedTime + 1;
		//      giftCountdown = ((giftPeriod/Math.log(d)) / (sliderPos/100)) - elapsedTime;

		//      THE NEW WAY
		state.giftBitGenerationRate = Math.log(d) * (state.sliderPos / 100);
		state.giftBits = state.giftBits + state.giftBitGenerationRate;
		state.giftCountdown =
			(state.giftPeriod - state.giftBits) / state.giftBitGenerationRate;

		ui.swarmStatus.innerHTML = 'Active';
		ui.giftCountdown.innerHTML = formatDuration(state.giftCountdown);
		ui.giftTimer.style.display = '';
	} else {
		ui.giftTimer.style.display = 'none';
	}

	if (state.swarmStatus == 3) {
		ui.swarmEntertainCost.innerHTML = formatWithCommas(state.entertainCost);
		ui.swarmStatus.innerHTML = 'Bored';
		ui.entertainButtonDiv.style.display = '';
	} else {
		ui.entertainButtonDiv.style.display = 'none';
	}

	if (state.swarmStatus == 5) {
		ui.swarmStatus.innerHTML = 'Disorganized';
		ui.synchButtonDiv.style.display = '';
	} else {
		ui.synchButtonDiv.style.display = 'none';
	}

	if (state.swarmStatus == 6) {
		ui.swarmStatus.innerHTML = 'Sleeping';
	}

	if (state.swarmStatus == 7) {
		ui.swarmStatusDiv.style.display = 'none';
	} else {
		ui.swarmStatusDiv.style.display = '';
	}

	if (state.swarmStatus == 8) {
		ui.swarmStatus.innerHTML = 'Lonely';
	}

	if (state.swarmStatus == 9) {
		ui.swarmStatus.innerHTML = 'NO RESPONSE...';
	}
}

export function synchSwarm() {
	state.yomi = state.yomi - state.synchCost;
	ui.yomiDisplay.innerHTML = formatWithCommas(state.yomi);
	state.disorgFlag = 0;
	state.disorgCounter = 0;
	state.disorgMsg = 0;
}

export function entertainSwarm() {
	state.creativity = state.creativity - state.entertainCost;
	state.entertainCost = state.entertainCost + 10000;
	state.boredomFlag = 0;
	state.boredomLevel = 0;
	state.boredomMsg = 0;
}

export function initSwarm() {
	// SWARM
	state.giftBits = 0;
	state.giftBitGenerationRate = 0;
}
