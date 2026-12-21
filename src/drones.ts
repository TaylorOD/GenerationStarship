import { industry, business } from './state.js';
import { ui } from './ui.js';
import { formatLargeNumber } from './numbers.js';

// DRONES
export function acquireMatter() {
	if (industry.availableMatter > 0) {
		let dbsth = 1;
		if (industry.droneBoost > 1) {
			dbsth = industry.droneBoost * Math.floor(industry.harvesterLevel);
		}

		let mtr =
			industry.powMod *
			dbsth *
			Math.floor(industry.harvesterLevel) *
			industry.harvesterRate;

		mtr = mtr * ((200 - Number(industry.sliderPos)) / 100);

		if (mtr > industry.availableMatter) {
			mtr = industry.availableMatter;
		}

		industry.availableMatter = industry.availableMatter - mtr;

		industry.acquiredMatter = industry.acquiredMatter + mtr;
		ui.availableMatterDisplay.innerHTML = String(
			formatLargeNumber(industry.availableMatter),
		);
		ui.acquiredMatterDisplay.innerHTML = String(
			formatLargeNumber(industry.acquiredMatter),
		);

		ui.maps.innerHTML = String(formatLargeNumber(mtr * 100));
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

		let a =
			industry.powMod *
			dbstw *
			Math.floor(industry.wireDroneLevel) *
			industry.wireDroneRate;

		a = a * ((200 - Number(industry.sliderPos)) / 100);

		if (a > industry.acquiredMatter) {
			a = industry.acquiredMatter;
		}

		industry.acquiredMatter = industry.acquiredMatter - a;
		business.wire = business.wire + a;
		ui.acquiredMatterDisplay.innerHTML = String(
			formatLargeNumber(industry.acquiredMatter),
		);
		ui.nanoWire.innerHTML = String(formatLargeNumber(business.wire));

		ui.wpps.innerHTML = String(formatLargeNumber(a * 100));
	} else {
		ui.wpps.innerHTML = String(0);
	}
}
