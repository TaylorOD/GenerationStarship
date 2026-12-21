import { state } from './state.js';
import { ui } from './ui.js';
import { checkForBattles } from './battles.js';
import { displayMessage } from './messages.js';
import { formatWithCommas } from './currency.js';
import { formatLargeNumber } from './numbers.js';

export function increaseProbeTrust() {
	if (state.yomi >= state.probeTrustCost && state.probeTrust < state.maxTrust) {
		state.yomi = state.yomi - state.probeTrustCost;
		ui.yomiDisplay.innerHTML = formatWithCommas(state.yomi);
		state.probeTrust++;
		state.probeTrustCost = Math.floor(
			Math.pow(state.probeTrust + 1, 1.47) * 500,
		);
		ui.probeTrustDisplay.innerHTML = state.probeTrust;
		ui.probeTrustCostDisplay.innerHTML = formatWithCommas(
			Math.floor(state.probeTrustCost),
		);
		displayMessage('WARNING: Risk of value drift increased');
	}
}

export function increaseMaxTrust() {
	if (state.honor >= state.maxTrustCost) {
		state.honor = state.honor - state.maxTrustCost;
		ui.honorDisplay.innerHTML = formatWithCommas(Math.round(state.honor));
		state.maxTrust = state.maxTrust + 10;
		// maxTrustCost = Math.floor(Math.pow(maxTrust, 1.17)*1000);
		ui.maxTrustDisplay.innerHTML = formatWithCommas(state.maxTrust);

		displayMessage('Maximum trust increased, probe design space expanded');
	}
}

export function adjustProbe(attribute, delta) {
	const key = 'probe' + attribute;
	if (delta > 0 ? state.probeUsedTrust >= state.probeTrust : state[key] <= 0)
		return;
	if (attribute === 'Speed') state.attackSpeed += delta * state.attackSpeedMod;
	state[key] += delta;
	ui[key + 'Display'].textContent = state[key];
}

export function makeProbe() {
	if (state.unusedClips > state.probeCost) {
		state.unusedClips = state.unusedClips - state.probeCost;
		ui.unusedClipsDisplay.innerHTML = formatLargeNumber(state.unusedClips);
		state.probeLaunchLevel++;
		state.probeCount++;
		ui.probesLaunchedDisplay.innerHTML = formatWithCommas(
			state.probeLaunchLevel,
		);

		// probeCost = Math.pow((probeLaunchLevel+1), 1.23)*Math.pow(10, 20);
		// probeCost = Math.pow(10, 20);

		ui.probeCostDisplay.innerHTML = formatLargeNumber(state.probeCost);
	}
}

export function spawnProbes() {
	let nextGen = state.probeCount * state.probeRepBaseRate * state.probeRep;

	// Cap Probe Growth
	if (state.probeCount >= 999999999999999999999999999999999999999999999999) {
		nextGen = 0;
	}

	// Partial Spawn = early slow growth
	if (nextGen > 0 && nextGen < 1) {
		state.partialProbeSpawn = state.partialProbeSpawn + nextGen;
		if (state.partialProbeSpawn >= 1) {
			nextGen = 1;
			state.partialProbeSpawn = 0;
		}
	}

	// Probes Cost Clips
	if (nextGen * state.probeCost > state.unusedClips) {
		nextGen = Math.floor(state.unusedClips / state.probeCost);
	}

	state.unusedClips = state.unusedClips - nextGen * state.probeCost;
	ui.unusedClipsDisplay.innerHTML = formatLargeNumber(state.unusedClips);

	state.probeDescendents = state.probeDescendents + nextGen;
	state.probeCount = state.probeCount + nextGen;
	ui.probesBornDisplay.innerHTML = formatLargeNumber(state.probeDescendents);
	ui.probesTotalDisplay.innerHTML = formatLargeNumber(state.probeCount);
}

export function exploreUniverse() {
	ui.availableMatterDisplay.innerHTML = formatLargeNumber(
		state.availableMatter,
	);
	let xRate =
		Math.floor(state.probeCount) *
		state.probeXBaseRate *
		state.probeSpeed *
		state.probeNav;
	if (xRate > state.totalMatter - state.foundMatter) {
		xRate = state.totalMatter - state.foundMatter;
	}
	state.foundMatter = state.foundMatter + xRate;
	state.availableMatter = state.availableMatter + xRate;

	ui.mdps.innerHTML = formatLargeNumber(xRate * 100);
	ui.availableMatterDisplay.innerHTML = formatLargeNumber(
		state.availableMatter,
	);
	ui.colonizedDisplay.innerHTML = (
		100 /
		(state.totalMatter / state.foundMatter)
	).toFixed(12);
}

export function encounterHazards() {
	const boost = Math.pow(state.probeHaz, 1.6);
	let amount = state.probeCount * (state.probeHazBaseRate / (3 * boost + 1));
	if (state.project129.flag == 1) {
		amount = 0.5 * amount;
	}
	if (amount < 1) {
		state.partialProbeHaz = state.partialProbeHaz + amount;
		if (state.partialProbeHaz >= 1) {
			amount = 1;
			state.partialProbeHaz = 0;
			state.probeCount = state.probeCount - amount;
			if (state.probeCount < 0) {
				state.probeCount = 0;
			}
			state.probesLostHaz = state.probesLostHaz + amount;
			ui.probesLostHazardsDisplay.innerHTML = formatLargeNumber(
				state.probesLostHaz,
			);
			ui.probesTotalDisplay.innerHTML = formatLargeNumber(state.probeCount);
		}
	} else {
		if (amount > state.probeCount) {
			amount = state.probeCount;
		}
		state.probeCount = state.probeCount - amount;
		if (state.probeCount < 0) {
			state.probeCount = 0;
		}
		state.probesLostHaz = state.probesLostHaz + amount;
		ui.probesLostHazardsDisplay.innerHTML = formatLargeNumber(
			state.probesLostHaz,
		);
		ui.probesTotalDisplay.innerHTML = formatLargeNumber(state.probeCount);
	}
}

export function spawnFactories() {
	let amount = state.probeCount * state.probeFacBaseRate * state.probeFac;

	//FACTORIES COST 100M CLIPS EACH
	if (amount * 100000000 > state.unusedClips) {
		amount = Math.floor(state.unusedClips / 100000000);
	}
	state.unusedClips = state.unusedClips - amount * 100000000;
	ui.unusedClipsDisplay.innerHTML = formatLargeNumber(state.unusedClips);
	state.factoryLevel = state.factoryLevel + amount;
	ui.factoryLevelDisplay;
	ui.factoryLevelDisplay.innerHTML = formatLargeNumber(state.factoryLevel);
}

export function spawnHarvesters() {
	let amount = state.probeCount * state.probeHarvBaseRate * state.probeHarv;

	//DRONES COST 2M CLIPS EACH
	if (amount * 2000000 > state.unusedClips) {
		amount = Math.floor(state.unusedClips / 2000000);
	}
	state.unusedClips = state.unusedClips - amount * 2000000;
	ui.unusedClipsDisplay.innerHTML = formatLargeNumber(state.unusedClips);
	state.harvesterLevel = state.harvesterLevel + amount;
	ui.harvesterLevelDisplay.innerHTML = formatLargeNumber(state.harvesterLevel);
}

export function spawnWireDrones() {
	let amount = state.probeCount * state.probeWireBaseRate * state.probeWire;

	//DRONES COST 2M CLIPS EACH
	if (amount * 2000000 > state.unusedClips) {
		amount = Math.floor(state.unusedClips / 2000000);
	}
	state.unusedClips = state.unusedClips - amount * 2000000;
	ui.unusedClipsDisplay.innerHTML = formatLargeNumber(state.unusedClips);
	state.wireDroneLevel = state.wireDroneLevel + amount;
	ui.wireDroneLevelDisplay.innerHTML = formatLargeNumber(state.wireDroneLevel);
}

export function drift() {
	let amount =
		state.probeCount *
		state.probeDriftBaseRate *
		Math.pow(state.probeTrust, 1.2);
	if (amount > state.probeCount) {
		amount = state.probeCount;
	}
	if (state.project148.flag == 1) {
		amount = 0;
	}
	state.probeCount = state.probeCount - amount;
	state.drifterCount = state.drifterCount + amount;
	state.probesLostDrift = state.probesLostDrift + amount;

	ui.probesLostDriftDisplay.innerHTML = formatLargeNumber(
		state.probesLostDrift,
	);
	ui.probesTotalDisplay.innerHTML = formatLargeNumber(state.probeCount);
	ui.drifterCount.innerHTML = formatLargeNumber(state.drifterCount);
}

export function war() {
	checkForBattles();
}

export function initProbes() {
	// PROBES
	state.probeSpeed = 0;
	state.probeNav = 0;
	state.probeXBaseRate = 1750000000000000000;
	state.probeRep = 0;
	state.probeRepBaseRate = 0.00005;
	state.partialProbeSpawn = 0;
	state.probeHaz = 0;
	state.probeHazBaseRate = 0.01;
	state.partialProbeHaz = 0;
	state.probesLostHaz = 0;
	state.probesLostDrift = 0;
	state.probesLostCombat = 0;
	state.probeFac = 0;
	state.probeFacBaseRate = 0.000001;
	state.probeHarv = 0;
	state.probeHarvBaseRate = 0.000002;
	state.probeWire = 0;
	state.probeWireBaseRate = 0.000002;
	state.probeDescendents = 0;
	state.drifterCount = 0;
	state.probeTrust = 0;
	state.probeUsedTrust = 0;
	state.probeDriftBaseRate = 0.000001;
	state.probeLaunchLevel = 0;
	state.probeCost = Math.pow(10, 17);
	state.probeTrustCost = Math.floor(Math.pow(state.probeTrust + 1, 1.47) * 500);
}
