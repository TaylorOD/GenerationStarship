import { ui } from './ui.js';
import { batchPrice } from './prices.js';
import { business, industry, run, fleet } from './state.js';

import { formatWithCommas } from './currency.js';
import { formatLargeNumber } from './numbers.js';

export function updatePowerPrices() {
	business.lastBatchSize = 100;
	for (const count of [10, 100] as const) {
		industry[`farmCostFor${count}`] = batchPrice(
			industry.farmLevel,
			count,
			2.78,
			1e8,
		);
		industry[`batteryCostFor${count}`] = batchPrice(
			industry.batteryLevel,
			count,
			2.54,
			1e7,
		);
	}
}

export function makeFarm(amount: number) {
	for (let i = 0; i < amount; i++) {
		if (business.unusedClips >= industry.farmCost) {
			business.unusedClips = business.unusedClips - industry.farmCost;
			industry.farmBill = industry.farmBill + industry.farmCost;
			industry.farmLevel++;
			industry.farmCost = Math.pow(industry.farmLevel + 1, 2.78) * 100000000;
		}
	}

	ui.unusedClipsDisplay.textContent = String(
		formatLargeNumber(business.unusedClips),
	);
	ui.farmLevel.textContent = String(formatWithCommas(industry.farmLevel));
	ui.farmCost.textContent = String(formatLargeNumber(industry.farmCost));

	updatePowerPrices();
}

export function farmReboot() {
	industry.farmLevel = 0;
	business.unusedClips = business.unusedClips + industry.farmBill;
	industry.farmBill = 0;
	updatePowerPrices();
	ui.unusedClipsDisplay.textContent = String(
		formatLargeNumber(business.unusedClips),
	);
	ui.farmLevel.textContent = String(formatWithCommas(industry.farmLevel));
	industry.farmCost = 10000000;
	ui.farmCost.textContent = String(formatLargeNumber(industry.farmCost));
}

export function makeBattery(amount: number) {
	for (let i = 0; i < amount; i++) {
		if (business.unusedClips >= industry.batteryCost) {
			business.unusedClips = business.unusedClips - industry.batteryCost;
			industry.batteryBill = industry.batteryBill + industry.batteryCost;
			industry.batteryLevel++;
			industry.batteryCost =
				Math.pow(industry.batteryLevel + 1, 2.54) * 10000000;
		}
	}

	ui.unusedClipsDisplay.textContent = String(
		formatLargeNumber(business.unusedClips),
	);
	ui.batteryLevel.textContent = String(formatWithCommas(industry.batteryLevel));
	ui.batteryCost.textContent = String(formatLargeNumber(industry.batteryCost));

	updatePowerPrices();
}

export function batteryReboot() {
	industry.batteryLevel = 0;
	business.unusedClips = business.unusedClips + industry.batteryBill;
	industry.batteryBill = 0;
	updatePowerPrices();
	industry.storedPower = 0;
	ui.unusedClipsDisplay.textContent = String(
		formatLargeNumber(business.unusedClips),
	);
	ui.batteryLevel.textContent = String(formatWithCommas(industry.batteryLevel));
	industry.batteryCost = 1000000;
	ui.batteryCost.textContent = String(formatLargeNumber(industry.batteryCost));
}

export function updatePower() {
	if (run.humanFlag == 0 && fleet.spaceFlag == 0) {
		const supply = (industry.farmLevel * industry.farmRate) / 100;
		const dDemand =
			(industry.harvesterLevel * industry.dronePowerRate) / 100 +
			(industry.wireDroneLevel * industry.dronePowerRate) / 100;
		const fDemand = (industry.factoryLevel * industry.factoryPowerRate) / 100;
		const demand = dDemand + fDemand;
		let nuSupply = 0;
		let xsDemand = 0;
		let xsSupply = 0;
		const cap = industry.batteryLevel * industry.batterySize;

		if (supply >= demand) {
			xsSupply = supply - demand;
			if (industry.storedPower < cap) {
				if (xsSupply > cap - industry.storedPower) {
					xsSupply = cap - industry.storedPower;
				}
				industry.storedPower = industry.storedPower + xsSupply;
			}

			if (industry.powerMultiplier < 1) {
				industry.powerMultiplier = 1;
			}

			if (industry.momentum == 1) {
				industry.powerMultiplier = industry.powerMultiplier + 0.0005;
			}
		} else if (supply < demand) {
			xsDemand = demand - supply;
			if (industry.storedPower > 0) {
				if (industry.storedPower >= xsDemand) {
					if (industry.momentum == 1) {
						industry.powerMultiplier = industry.powerMultiplier + 0.0005;
					}

					industry.storedPower = industry.storedPower - xsDemand;
				} else if (industry.storedPower < xsDemand) {
					xsDemand = xsDemand - industry.storedPower;
					industry.storedPower = 0;
					nuSupply = supply - xsDemand;
					industry.powerMultiplier = nuSupply / demand;
				}
			} else if (industry.storedPower <= 0) {
				industry.powerMultiplier = supply / demand;
			}
		}

		ui.powerProductionRate.textContent = String(
			formatWithCommas(Math.round(supply * 100)),
		);
		ui.powerConsumptionRate.textContent = String(
			formatWithCommas(Math.round(demand * 100)),
		);
		ui.storedPower.textContent = String(
			formatWithCommas(Math.round(industry.storedPower)),
		);
		ui.facPowConRate.textContent = String(
			formatWithCommas(Math.round(fDemand * 100)),
		);
		ui.dronePowConRate.textContent = String(
			formatWithCommas(Math.round(dDemand * 100)),
		);
		ui.maxStorage.textContent = String(formatWithCommas(Math.round(cap)));

		if (
			industry.factoryLevel == 0 &&
			industry.harvesterLevel == 0 &&
			industry.wireDroneLevel == 0
		) {
			ui.performance.textContent = String(0);
		} else {
			ui.performance.textContent = String(
				formatWithCommas(Math.round(industry.powerMultiplier * 100)),
			);
		}

		if (business.unusedClips < industry.farmCost) {
			ui.btnMakeFarm.disabled = true;
		} else {
			ui.btnMakeFarm.disabled = false;
		}

		if (business.unusedClips < industry.batteryCost) {
			ui.btnMakeBattery.disabled = true;
		} else {
			ui.btnMakeBattery.disabled = false;
		}

		if (industry.farmLevel < 1) {
			ui.btnFarmReboot.disabled = true;
		} else {
			ui.btnFarmReboot.disabled = false;
		}

		if (industry.batteryLevel < 1) {
			ui.btnBatteryReboot.disabled = true;
		} else {
			ui.btnBatteryReboot.disabled = false;
		}

		if (business.unusedClips < industry.farmCostFor10) {
			ui.btnFarmx10.disabled = true;
		} else {
			ui.btnFarmx10.disabled = false;
		}

		if (business.unusedClips < industry.farmCostFor100) {
			ui.btnFarmx100.disabled = true;
		} else {
			ui.btnFarmx100.disabled = false;
		}

		if (business.unusedClips < industry.batteryCostFor10) {
			ui.btnBatteryx10.disabled = true;
		} else {
			ui.btnBatteryx10.disabled = false;
		}

		if (business.unusedClips < industry.batteryCostFor100) {
			ui.btnBatteryx100.disabled = true;
		} else {
			ui.btnBatteryx100.disabled = false;
		}
	}
}

export function initPower() {
	// POWER
	industry.farmCostFor10 = 0;
	industry.farmCostFor100 = 0;
	industry.batteryCostFor10 = 0;
	industry.batteryCostFor100 = 0;
}
