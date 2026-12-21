import { batchPrice } from './prices.js';
import { state } from './state.js';
import { ui } from './ui.js';
import { formatWithCommas } from './currency.js';
import { formatLargeNumber } from './numbers.js';

export function updatePowerPrices() {
	state.x = 100;
	for (const count of [10, 100] as const) {
		state[`p${count}f`] = batchPrice(state.farmLevel, count, 2.78, 1e8);
		state[`p${count}b`] = batchPrice(state.batteryLevel, count, 2.54, 1e7);
	}
}

export function makeFarm(amount: number) {
	for (let i = 0; i < amount; i++) {
		if (state.unusedClips >= state.farmCost) {
			state.unusedClips = state.unusedClips - state.farmCost;
			state.farmBill = state.farmBill + state.farmCost;
			state.farmLevel++;
			state.farmCost = Math.pow(state.farmLevel + 1, 2.78) * 100000000;
		}
	}

	ui.unusedClipsDisplay.innerHTML = String(
		formatLargeNumber(state.unusedClips),
	);
	ui.farmLevel.innerHTML = String(formatWithCommas(state.farmLevel));
	ui.farmCost.innerHTML = String(formatLargeNumber(state.farmCost));

	updatePowerPrices();
}

export function farmReboot() {
	state.farmLevel = 0;
	state.unusedClips = state.unusedClips + state.farmBill;
	state.farmBill = 0;
	updatePowerPrices();
	ui.unusedClipsDisplay.innerHTML = String(
		formatLargeNumber(state.unusedClips),
	);
	ui.farmLevel.innerHTML = String(formatWithCommas(state.farmLevel));
	state.farmCost = 10000000;
	ui.farmCost.innerHTML = String(formatLargeNumber(state.farmCost));
}

export function makeBattery(amount: number) {
	for (let i = 0; i < amount; i++) {
		if (state.unusedClips >= state.batteryCost) {
			state.unusedClips = state.unusedClips - state.batteryCost;
			state.batteryBill = state.batteryBill + state.batteryCost;
			state.batteryLevel++;
			state.batteryCost = Math.pow(state.batteryLevel + 1, 2.54) * 10000000;
		}
	}

	ui.unusedClipsDisplay.innerHTML = String(
		formatLargeNumber(state.unusedClips),
	);
	ui.batteryLevel.innerHTML = String(formatWithCommas(state.batteryLevel));
	ui.batteryCost.innerHTML = String(formatLargeNumber(state.batteryCost));

	updatePowerPrices();
}

export function batteryReboot() {
	state.batteryLevel = 0;
	state.unusedClips = state.unusedClips + state.batteryBill;
	state.batteryBill = 0;
	updatePowerPrices();
	state.storedPower = 0;
	ui.unusedClipsDisplay.innerHTML = String(
		formatLargeNumber(state.unusedClips),
	);
	ui.batteryLevel.innerHTML = String(formatWithCommas(state.batteryLevel));
	state.batteryCost = 1000000;
	ui.batteryCost.innerHTML = String(formatLargeNumber(state.batteryCost));
}

export function updatePower() {
	if (state.humanFlag == 0 && state.spaceFlag == 0) {
		const supply = (state.farmLevel * state.farmRate) / 100;
		const dDemand =
			(state.harvesterLevel * state.dronePowerRate) / 100 +
			(state.wireDroneLevel * state.dronePowerRate) / 100;
		const fDemand = (state.factoryLevel * state.factoryPowerRate) / 100;
		const demand = dDemand + fDemand;
		let nuSupply = 0;
		let xsDemand = 0;
		let xsSupply = 0;
		const cap = state.batteryLevel * state.batterySize;

		if (supply >= demand) {
			xsSupply = supply - demand;
			if (state.storedPower < cap) {
				if (xsSupply > cap - state.storedPower) {
					xsSupply = cap - state.storedPower;
				}
				state.storedPower = state.storedPower + xsSupply;
			}

			if (state.powMod < 1) {
				state.powMod = 1;
			}

			if (state.momentum == 1) {
				state.powMod = state.powMod + 0.0005;
			}
		} else if (supply < demand) {
			xsDemand = demand - supply;
			if (state.storedPower > 0) {
				if (state.storedPower >= xsDemand) {
					if (state.momentum == 1) {
						state.powMod = state.powMod + 0.0005;
					}

					state.storedPower = state.storedPower - xsDemand;
				} else if (state.storedPower < xsDemand) {
					xsDemand = xsDemand - state.storedPower;
					state.storedPower = 0;
					nuSupply = supply - xsDemand;
					state.powMod = nuSupply / demand;
				}
			} else if (state.storedPower <= 0) {
				state.powMod = supply / demand;
			}
		}

		ui.powerProductionRate.innerHTML = String(
			formatWithCommas(Math.round(supply * 100)),
		);
		ui.powerConsumptionRate.innerHTML = String(
			formatWithCommas(Math.round(demand * 100)),
		);
		ui.storedPower.innerHTML = String(
			formatWithCommas(Math.round(state.storedPower)),
		);
		ui.facPowConRate.innerHTML = String(
			formatWithCommas(Math.round(fDemand * 100)),
		);
		ui.dronePowConRate.innerHTML = String(
			formatWithCommas(Math.round(dDemand * 100)),
		);
		ui.maxStorage.innerHTML = String(formatWithCommas(Math.round(cap)));

		if (
			state.factoryLevel == 0 &&
			state.harvesterLevel == 0 &&
			state.wireDroneLevel == 0
		) {
			ui.performance.innerHTML = String(0);
		} else {
			ui.performance.innerHTML = String(
				formatWithCommas(Math.round(state.powMod * 100)),
			);
		}

		if (state.unusedClips < state.farmCost) {
			ui.btnMakeFarm.disabled = true;
		} else {
			ui.btnMakeFarm.disabled = false;
		}

		if (state.unusedClips < state.batteryCost) {
			ui.btnMakeBattery.disabled = true;
		} else {
			ui.btnMakeBattery.disabled = false;
		}

		if (state.farmLevel < 1) {
			ui.btnFarmReboot.disabled = true;
		} else {
			ui.btnFarmReboot.disabled = false;
		}

		if (state.batteryLevel < 1) {
			ui.btnBatteryReboot.disabled = true;
		} else {
			ui.btnBatteryReboot.disabled = false;
		}

		if (state.unusedClips < state.p10f) {
			ui.btnFarmx10.disabled = true;
		} else {
			ui.btnFarmx10.disabled = false;
		}

		if (state.unusedClips < state.p100f) {
			ui.btnFarmx100.disabled = true;
		} else {
			ui.btnFarmx100.disabled = false;
		}

		if (state.unusedClips < state.p10b) {
			ui.btnBatteryx10.disabled = true;
		} else {
			ui.btnBatteryx10.disabled = false;
		}

		if (state.unusedClips < state.p100b) {
			ui.btnBatteryx100.disabled = true;
		} else {
			ui.btnBatteryx100.disabled = false;
		}
	}
}

export function initPower() {
	// POWER
	state.p10f = 0;
	state.p100f = 0;
	state.p10b = 0;
	state.p100b = 0;
}
