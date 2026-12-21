import { batchPrice } from './prices.js';
import { state } from './state.js';
import { ui } from './ui.js';
import { updateUpgrades } from './clippers.js';
import { formatWithCommas } from './currency.js';
import { formatLargeNumber } from './numbers.js';

export function makeFactory() {
	if (state.unusedClips >= state.factoryCost) {
		state.unusedClips = state.unusedClips - state.factoryCost;
		state.factoryBill = state.factoryBill + state.factoryCost;
		ui.unusedClipsDisplay.innerHTML = String(
			formatLargeNumber(state.unusedClips),
		);
		state.factoryLevel++;
		ui.factoryLevelDisplay.innerHTML = String(state.factoryLevel);
		let fcmod = 1;
		if (state.factoryLevel > 0 && state.factoryLevel < 8) {
			fcmod = 11 - state.factoryLevel;
		} else if (state.factoryLevel > 7 && state.factoryLevel < 13) {
			fcmod = 2;
		} else if (state.factoryLevel > 12 && state.factoryLevel < 20) {
			fcmod = 1.5;
		} else if (state.factoryLevel > 19 && state.factoryLevel < 39) {
			fcmod = 1.25;
		} else if (state.factoryLevel > 38 && state.factoryLevel < 79) {
			fcmod = 1.15;
		} else if (state.factoryLevel > 78 && state.factoryLevel < 99) {
			fcmod = 1.1;
		} else if (state.factoryLevel > 98 && state.factoryLevel < 199) {
			fcmod = 1.1;
		} else if (state.factoryLevel > 198) {
			fcmod = 1.1;
		}

		if (state.factoryLevel > state.maxFactoryLevel) {
			state.maxFactoryLevel = state.factoryLevel;
		}
		updateUpgrades();

		state.factoryCost = state.factoryCost * fcmod;
		ui.factoryCostDisplay.innerHTML = String(
			formatLargeNumber(state.factoryCost),
		);
	}
}

export function makeHarvester(amount: number) {
	for (let i = 0; i < amount; i++) {
		if (state.unusedClips >= state.harvesterCost) {
			state.unusedClips = state.unusedClips - state.harvesterCost;
			state.harvesterBill = state.harvesterBill + state.harvesterCost;
			state.harvesterLevel++;
			state.harvesterCost = Math.pow(state.harvesterLevel + 1, 2.25) * 1000000;
		}
	}

	ui.unusedClipsDisplay.innerHTML = String(
		formatLargeNumber(state.unusedClips),
	);
	ui.harvesterLevelDisplay.innerHTML = String(
		formatWithCommas(state.harvesterLevel),
	);
	ui.harvesterCostDisplay.innerHTML = String(
		formatLargeNumber(state.harvesterCost),
	);

	if (state.harvesterLevel + state.wireDroneLevel > state.maxDroneLevel) {
		state.maxDroneLevel = state.harvesterLevel + state.wireDroneLevel;
	}
	updateDronePrices();
	updateUpgrades();
}

export function makeWireDrone(amount: number) {
	for (let i = 0; i < amount; i++) {
		if (state.unusedClips >= state.wireDroneCost) {
			state.unusedClips = state.unusedClips - state.wireDroneCost;
			state.wireDroneBill = state.wireDroneBill + state.wireDroneCost;
			state.wireDroneLevel++;
			state.wireDroneCost = Math.pow(state.wireDroneLevel + 1, 2.25) * 1000000;
		}
	}

	ui.unusedClipsDisplay.innerHTML = String(
		formatLargeNumber(state.unusedClips),
	);
	ui.wireDroneLevelDisplay.innerHTML = String(
		formatWithCommas(state.wireDroneLevel),
	);
	ui.wireDroneCostDisplay.innerHTML = String(
		formatLargeNumber(state.wireDroneCost),
	);

	if (state.harvesterLevel + state.wireDroneLevel > state.maxDroneLevel) {
		state.maxDroneLevel = state.harvesterLevel + state.wireDroneLevel;
	}

	updateDronePrices();
	updateUpgrades();
}

export function updateDronePrices() {
	state.x = 1000;
	for (const count of [10, 100, 1000] as const) {
		state[`p${count}h`] = batchPrice(state.harvesterLevel, count, 2.25, 1e6);
		state[`p${count}w`] = batchPrice(state.wireDroneLevel, count, 2.25, 1e6);
	}
}

export function updateDroneButtons() {
	if (state.unusedClips < state.harvesterCost) {
		ui.btnMakeHarvester.disabled = true;
	} else {
		ui.btnMakeHarvester.disabled = false;
	}

	if (state.unusedClips < state.p10h) {
		ui.btnHarvesterx10.disabled = true;
	} else {
		ui.btnHarvesterx10.disabled = false;
	}

	if (state.unusedClips < state.p100h) {
		ui.btnHarvesterx100.disabled = true;
	} else {
		ui.btnHarvesterx100.disabled = false;
	}

	if (state.unusedClips < state.p1000h) {
		ui.btnHarvesterx1000.disabled = true;
	} else {
		ui.btnHarvesterx1000.disabled = false;
	}

	if (state.unusedClips < state.wireDroneCost) {
		ui.btnMakeWireDrone.disabled = true;
	} else {
		ui.btnMakeWireDrone.disabled = false;
	}

	if (state.unusedClips < state.p10w) {
		ui.btnWireDronex10.disabled = true;
	} else {
		ui.btnWireDronex10.disabled = false;
	}

	if (state.unusedClips < state.p100w) {
		ui.btnWireDronex100.disabled = true;
	} else {
		ui.btnWireDronex100.disabled = false;
	}

	if (state.unusedClips < state.p1000w) {
		ui.btnWireDronex1000.disabled = true;
	} else {
		ui.btnWireDronex1000.disabled = false;
	}
}

export function harvesterReboot() {
	state.harvesterLevel = 0;
	state.unusedClips = state.unusedClips + state.harvesterBill;
	state.harvesterBill = 0;
	updateDronePrices();
	ui.unusedClipsDisplay.innerHTML = String(
		formatLargeNumber(state.unusedClips),
	);
	ui.harvesterLevelDisplay.innerHTML = String(state.harvesterLevel);
	state.harvesterCost = 1000000;
	ui.harvesterCostDisplay.innerHTML = String(
		formatLargeNumber(state.harvesterCost),
	);
}

export function wireDroneReboot() {
	state.wireDroneLevel = 0;
	state.unusedClips = state.unusedClips + state.wireDroneBill;
	state.wireDroneBill = 0;
	updateDronePrices();
	ui.unusedClipsDisplay.innerHTML = String(
		formatLargeNumber(state.unusedClips),
	);
	ui.wireDroneLevelDisplay.innerHTML = String(state.wireDroneLevel);
	state.wireDroneCost = 1000000;
	ui.wireDroneCostDisplay.innerHTML = String(
		formatLargeNumber(state.wireDroneCost),
	);
}

export function factoryReboot() {
	state.factoryLevel = 0;
	state.unusedClips = state.unusedClips + state.factoryBill;
	state.factoryBill = 0;
	ui.unusedClipsDisplay.innerHTML = String(
		formatLargeNumber(state.unusedClips),
	);
	ui.factoryLevelDisplay.innerHTML = String(state.factoryLevel);
	state.factoryCost = 100000000;
	ui.factoryCostDisplay.innerHTML = String(
		formatLargeNumber(state.factoryCost),
	);
}

export function initFactories() {
	state.p10h = 0;
	state.p100h = 0;
	state.p1000h = 0;
	state.p10w = 0;
	state.p100w = 0;
	state.p1000w = 0;
}
