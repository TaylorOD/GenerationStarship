import { state } from './state.js';
import { ui } from './ui.js';
import { formatLargeNumber } from './numbers.js';

// DRONES
export function acquireMatter() {
	if (state.availableMatter > 0) {
		let dbsth = 1;
		if (state.droneBoost > 1) {
			dbsth = state.droneBoost * Math.floor(state.harvesterLevel);
		}

		let mtr =
			state.powMod *
			dbsth *
			Math.floor(state.harvesterLevel) *
			state.harvesterRate;

		mtr = mtr * ((200 - state.sliderPos) / 100);

		if (mtr > state.availableMatter) {
			mtr = state.availableMatter;
		}

		state.availableMatter = state.availableMatter - mtr;

		state.acquiredMatter = state.acquiredMatter + mtr;
		ui.availableMatterDisplay.innerHTML = formatLargeNumber(
			state.availableMatter,
		);
		ui.acquiredMatterDisplay.innerHTML = formatLargeNumber(
			state.acquiredMatter,
		);

		ui.maps.innerHTML = formatLargeNumber(mtr * 100);
	} else {
		ui.maps.innerHTML = 0;
	}
}

export function processMatter() {
	if (state.acquiredMatter > 0) {
		let dbstw = 1;
		if (state.droneBoost > 1) {
			dbstw = state.droneBoost * Math.floor(state.wireDroneLevel);
		}

		let a =
			state.powMod *
			dbstw *
			Math.floor(state.wireDroneLevel) *
			state.wireDroneRate;

		a = a * ((200 - state.sliderPos) / 100);

		if (a > state.acquiredMatter) {
			a = state.acquiredMatter;
		}

		state.acquiredMatter = state.acquiredMatter - a;
		state.wire = state.wire + a;
		ui.acquiredMatterDisplay.innerHTML = formatLargeNumber(
			state.acquiredMatter,
		);
		ui.nanoWire.innerHTML = formatLargeNumber(state.wire);

		ui.wpps.innerHTML = formatLargeNumber(a * 100);
	} else {
		ui.wpps.innerHTML = 0;
	}
}
