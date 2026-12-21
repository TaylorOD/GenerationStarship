import { ui } from './ui.js';
import { batchPrice } from './prices.js';
import { business, industry } from './state.js';

import { updateUpgrades } from './clippers.js';
import { formatWithCommas } from './currency.js';
import { formatLargeNumber } from './numbers.js';

export function makeFactory() {
	if (business.unusedClips >= industry.factoryCost) {
		business.unusedClips = business.unusedClips - industry.factoryCost;
		industry.factoryBill = industry.factoryBill + industry.factoryCost;
		ui.unusedClipsDisplay.textContent = String(
			formatLargeNumber(business.unusedClips),
		);
		industry.factoryLevel++;
		ui.factoryLevelDisplay.textContent = String(industry.factoryLevel);
		let fcmod = 1;
		if (industry.factoryLevel > 0 && industry.factoryLevel < 8) {
			fcmod = 11 - industry.factoryLevel;
		} else if (industry.factoryLevel > 7 && industry.factoryLevel < 13) {
			fcmod = 2;
		} else if (industry.factoryLevel > 12 && industry.factoryLevel < 20) {
			fcmod = 1.5;
		} else if (industry.factoryLevel > 19 && industry.factoryLevel < 39) {
			fcmod = 1.25;
		} else if (industry.factoryLevel > 38 && industry.factoryLevel < 79) {
			fcmod = 1.15;
		} else if (industry.factoryLevel > 78 && industry.factoryLevel < 99) {
			fcmod = 1.1;
		} else if (industry.factoryLevel > 98 && industry.factoryLevel < 199) {
			fcmod = 1.1;
		} else if (industry.factoryLevel > 198) {
			fcmod = 1.1;
		}

		if (industry.factoryLevel > industry.maxFactoryLevel) {
			industry.maxFactoryLevel = industry.factoryLevel;
		}
		updateUpgrades();

		industry.factoryCost = industry.factoryCost * fcmod;
		ui.factoryCostDisplay.textContent = String(
			formatLargeNumber(industry.factoryCost),
		);
	}
}

export function makeHarvester(amount: number) {
	for (let i = 0; i < amount; i++) {
		if (business.unusedClips >= industry.harvesterCost) {
			business.unusedClips = business.unusedClips - industry.harvesterCost;
			industry.harvesterBill = industry.harvesterBill + industry.harvesterCost;
			industry.harvesterLevel++;
			industry.harvesterCost =
				Math.pow(industry.harvesterLevel + 1, 2.25) * 1000000;
		}
	}

	ui.unusedClipsDisplay.textContent = String(
		formatLargeNumber(business.unusedClips),
	);
	ui.harvesterLevelDisplay.textContent = String(
		formatWithCommas(industry.harvesterLevel),
	);
	ui.harvesterCostDisplay.textContent = String(
		formatLargeNumber(industry.harvesterCost),
	);

	if (
		industry.harvesterLevel + industry.wireDroneLevel >
		industry.maxDroneLevel
	) {
		industry.maxDroneLevel = industry.harvesterLevel + industry.wireDroneLevel;
	}
	updateDronePrices();
	updateUpgrades();
}

export function makeWireDrone(amount: number) {
	for (let i = 0; i < amount; i++) {
		if (business.unusedClips >= industry.wireDroneCost) {
			business.unusedClips = business.unusedClips - industry.wireDroneCost;
			industry.wireDroneBill = industry.wireDroneBill + industry.wireDroneCost;
			industry.wireDroneLevel++;
			industry.wireDroneCost =
				Math.pow(industry.wireDroneLevel + 1, 2.25) * 1000000;
		}
	}

	ui.unusedClipsDisplay.textContent = String(
		formatLargeNumber(business.unusedClips),
	);
	ui.wireDroneLevelDisplay.textContent = String(
		formatWithCommas(industry.wireDroneLevel),
	);
	ui.wireDroneCostDisplay.textContent = String(
		formatLargeNumber(industry.wireDroneCost),
	);

	if (
		industry.harvesterLevel + industry.wireDroneLevel >
		industry.maxDroneLevel
	) {
		industry.maxDroneLevel = industry.harvesterLevel + industry.wireDroneLevel;
	}

	updateDronePrices();
	updateUpgrades();
}

export function updateDronePrices() {
	business.lastBatchSize = 1000;
	for (const count of [10, 100, 1000] as const) {
		industry[`harvesterCostFor${count}`] = batchPrice(
			industry.harvesterLevel,
			count,
			2.25,
			1e6,
		);
		industry[`wireDroneCostFor${count}`] = batchPrice(
			industry.wireDroneLevel,
			count,
			2.25,
			1e6,
		);
	}
}

export function updateDroneButtons() {
	if (business.unusedClips < industry.harvesterCost) {
		ui.btnMakeHarvester.disabled = true;
	} else {
		ui.btnMakeHarvester.disabled = false;
	}

	if (business.unusedClips < industry.harvesterCostFor10) {
		ui.btnHarvesterx10.disabled = true;
	} else {
		ui.btnHarvesterx10.disabled = false;
	}

	if (business.unusedClips < industry.harvesterCostFor100) {
		ui.btnHarvesterx100.disabled = true;
	} else {
		ui.btnHarvesterx100.disabled = false;
	}

	if (business.unusedClips < industry.harvesterCostFor1000) {
		ui.btnHarvesterx1000.disabled = true;
	} else {
		ui.btnHarvesterx1000.disabled = false;
	}

	if (business.unusedClips < industry.wireDroneCost) {
		ui.btnMakeWireDrone.disabled = true;
	} else {
		ui.btnMakeWireDrone.disabled = false;
	}

	if (business.unusedClips < industry.wireDroneCostFor10) {
		ui.btnWireDronex10.disabled = true;
	} else {
		ui.btnWireDronex10.disabled = false;
	}

	if (business.unusedClips < industry.wireDroneCostFor100) {
		ui.btnWireDronex100.disabled = true;
	} else {
		ui.btnWireDronex100.disabled = false;
	}

	if (business.unusedClips < industry.wireDroneCostFor1000) {
		ui.btnWireDronex1000.disabled = true;
	} else {
		ui.btnWireDronex1000.disabled = false;
	}
}

export function harvesterReboot() {
	industry.harvesterLevel = 0;
	business.unusedClips = business.unusedClips + industry.harvesterBill;
	industry.harvesterBill = 0;
	updateDronePrices();
	ui.unusedClipsDisplay.textContent = String(
		formatLargeNumber(business.unusedClips),
	);
	ui.harvesterLevelDisplay.textContent = String(industry.harvesterLevel);
	industry.harvesterCost = 1000000;
	ui.harvesterCostDisplay.textContent = String(
		formatLargeNumber(industry.harvesterCost),
	);
}

export function wireDroneReboot() {
	industry.wireDroneLevel = 0;
	business.unusedClips = business.unusedClips + industry.wireDroneBill;
	industry.wireDroneBill = 0;
	updateDronePrices();
	ui.unusedClipsDisplay.textContent = String(
		formatLargeNumber(business.unusedClips),
	);
	ui.wireDroneLevelDisplay.textContent = String(industry.wireDroneLevel);
	industry.wireDroneCost = 1000000;
	ui.wireDroneCostDisplay.textContent = String(
		formatLargeNumber(industry.wireDroneCost),
	);
}

export function factoryReboot() {
	industry.factoryLevel = 0;
	business.unusedClips = business.unusedClips + industry.factoryBill;
	industry.factoryBill = 0;
	ui.unusedClipsDisplay.textContent = String(
		formatLargeNumber(business.unusedClips),
	);
	ui.factoryLevelDisplay.textContent = String(industry.factoryLevel);
	industry.factoryCost = 100000000;
	ui.factoryCostDisplay.textContent = String(
		formatLargeNumber(industry.factoryCost),
	);
}

export function initFactories() {
	industry.harvesterCostFor10 = 0;
	industry.harvesterCostFor100 = 0;
	industry.harvesterCostFor1000 = 0;
	industry.wireDroneCostFor10 = 0;
	industry.wireDroneCostFor100 = 0;
	industry.wireDroneCostFor1000 = 0;
}
