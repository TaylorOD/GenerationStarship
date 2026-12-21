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
			harvestedMatter * ((200 - Number(industry.sliderPos)) / 100);

		if (harvestedMatter > industry.availableMatter) {
			harvestedMatter = industry.availableMatter;
		}

		industry.availableMatter = industry.availableMatter - harvestedMatter;

		industry.acquiredMatter = industry.acquiredMatter + harvestedMatter;
		ui.availableMatterDisplay.innerHTML = String(
			formatLargeNumber(industry.availableMatter),
		);
		ui.acquiredMatterDisplay.innerHTML = String(
			formatLargeNumber(industry.acquiredMatter),
		);

		ui.maps.innerHTML = String(formatLargeNumber(harvestedMatter * 100));
	} else {
		ui.maps.innerHTML = String(0);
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
			processedAmount * ((200 - Number(industry.sliderPos)) / 100);

		if (processedAmount > industry.acquiredMatter) {
			processedAmount = industry.acquiredMatter;
		}

		industry.acquiredMatter = industry.acquiredMatter - processedAmount;
		business.wire = business.wire + processedAmount;
		ui.acquiredMatterDisplay.innerHTML = String(
			formatLargeNumber(industry.acquiredMatter),
		);
		ui.nanoWire.innerHTML = String(formatLargeNumber(business.wire));

		ui.wpps.innerHTML = String(formatLargeNumber(processedAmount * 100));
	} else {
		ui.wpps.innerHTML = String(0);
	}
}
