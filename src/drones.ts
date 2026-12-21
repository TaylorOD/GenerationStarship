import { ui } from './ui.js';
import { industry, business } from './state.js';

import { formatLargeNumber } from './numbers.js';

// DRONES
export function acquireMatter() {
	if (industry.availableMatter > 0) {
		let dbsth = 1;
		if (industry.droneBoost > 1) {
			dbsth = industry.droneBoost * Math.floor(industry.harvesterLevel);
		}

		let harvestedMatter =
			industry.powerMultiplier *
			dbsth *
			Math.floor(industry.harvesterLevel) *
			industry.harvesterRate;

		harvestedMatter =
			harvestedMatter * ((200 - Number(industry.swarmSliderPosition)) / 100);

		if (harvestedMatter > industry.availableMatter) {
			harvestedMatter = industry.availableMatter;
		}

		industry.availableMatter = industry.availableMatter - harvestedMatter;

		industry.acquiredMatter = industry.acquiredMatter + harvestedMatter;
		ui.availableMatterDisplay.textContent = String(
			formatLargeNumber(industry.availableMatter),
		);
		ui.acquiredMatterDisplay.textContent = String(
			formatLargeNumber(industry.acquiredMatter),
		);

		ui.maps.textContent = String(formatLargeNumber(harvestedMatter * 100));
	} else {
		ui.maps.textContent = String(0);
	}
}

export function processMatter() {
	if (industry.acquiredMatter > 0) {
		let dbstw = 1;
		if (industry.droneBoost > 1) {
			dbstw = industry.droneBoost * Math.floor(industry.wireDroneLevel);
		}

		let processedAmount =
			industry.powerMultiplier *
			dbstw *
			Math.floor(industry.wireDroneLevel) *
			industry.wireDroneRate;

		processedAmount =
			processedAmount * ((200 - Number(industry.swarmSliderPosition)) / 100);

		if (processedAmount > industry.acquiredMatter) {
			processedAmount = industry.acquiredMatter;
		}

		industry.acquiredMatter = industry.acquiredMatter - processedAmount;
		business.wire = business.wire + processedAmount;
		ui.acquiredMatterDisplay.textContent = String(
			formatLargeNumber(industry.acquiredMatter),
		);
		ui.nanoWire.textContent = String(formatLargeNumber(business.wire));

		ui.wpps.textContent = String(formatLargeNumber(processedAmount * 100));
	} else {
		ui.wpps.textContent = String(0);
	}
}
