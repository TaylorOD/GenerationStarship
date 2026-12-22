import { ui } from './ui.js';
import {
	tournament,
	fleet,
	combat,
	business,
	industry,
	research,
} from './state.js';

import { displayMessage } from './messages.js';
import { formatWithCommas } from './currency.js';
import { formatLargeNumber } from './numbers.js';

export function increaseProbeTrust() {
	if (
		tournament.yomi >= fleet.probeTrustCost &&
		fleet.probeTrust < fleet.maxTrust
	) {
		tournament.yomi = tournament.yomi - fleet.probeTrustCost;
		ui.yomiDisplay.textContent = String(formatWithCommas(tournament.yomi));
		fleet.probeTrust++;
		fleet.probeTrustCost = Math.floor(
			Math.pow(fleet.probeTrust + 1, 1.47) * 500,
		);
		ui.probeTrustDisplay.textContent = String(fleet.probeTrust);
		ui.probeTrustCostDisplay.textContent = String(
			formatWithCommas(Math.floor(fleet.probeTrustCost)),
		);
		displayMessage('WARNING: Risk of value drift increased');
	}
}

export function increaseMaxTrust() {
	if (combat.honor >= fleet.maxTrustCost) {
		combat.honor = combat.honor - fleet.maxTrustCost;
		ui.honorDisplay.textContent = String(
			formatWithCommas(Math.round(combat.honor)),
		);
		fleet.maxTrust = fleet.maxTrust + 10;
		ui.maxTrustDisplay.textContent = String(formatWithCommas(fleet.maxTrust));

		displayMessage('Maximum trust increased, probe design space expanded');
	}
}

export const probeAttributes = [
	'Speed',
	'Nav',
	'Rep',
	'Haz',
	'Fac',
	'Harv',
	'Wire',
	'Combat',
] as const;
export function countProbeTrust() {
	fleet.probeUsedTrust = probeAttributes.reduce(
		(sum, key) => sum + fleet[`probe${key}`],
		0,
	);
}
export function adjustProbe(
	attribute: (typeof probeAttributes)[number],
	delta: number,
) {
	const key = `probe${attribute}` as const;
	if (delta > 0 ? fleet.probeUsedTrust >= fleet.probeTrust : fleet[key] <= 0)
		return;
	if (attribute === 'Speed')
		fleet.attackSpeed += delta * fleet.attackSpeedModifier;
	fleet[key] += delta;
	ui[`${key}Display`].textContent = String(fleet[key]);
}

export function makeProbe() {
	if (business.unusedClips >= fleet.probeCost) {
		business.unusedClips = business.unusedClips - fleet.probeCost;
		ui.unusedClipsDisplay.textContent = String(
			formatLargeNumber(business.unusedClips),
		);
		fleet.probeLaunchLevel++;
		fleet.probeCount++;
		ui.probesLaunchedDisplay.textContent = String(
			formatWithCommas(fleet.probeLaunchLevel),
		);

		ui.probeCostDisplay.textContent = String(
			formatLargeNumber(fleet.probeCost),
		);
	}
}

export function spawnProbes() {
	let nextGen =
		fleet.probeCount * fleet.probeReplicationBaseRate * fleet.probeRep;

	// Cap Probe Growth
	if (fleet.probeCount >= 999999999999999999999999999999999999999999999999) {
		nextGen = 0;
	}

	// Partial Spawn = early slow growth
	if (nextGen > 0 && nextGen < 1) {
		fleet.partialProbeSpawn = fleet.partialProbeSpawn + nextGen;
		if (fleet.partialProbeSpawn >= 1) {
			nextGen = 1;
			fleet.partialProbeSpawn = 0;
		}
	}

	// Probes Cost Clips
	if (nextGen * fleet.probeCost > business.unusedClips) {
		nextGen = Math.floor(business.unusedClips / fleet.probeCost);
	}

	business.unusedClips = business.unusedClips - nextGen * fleet.probeCost;
	ui.unusedClipsDisplay.textContent = String(
		formatLargeNumber(business.unusedClips),
	);

	fleet.probeDescendents = fleet.probeDescendents + nextGen;
	fleet.probeCount = fleet.probeCount + nextGen;
	ui.probesBornDisplay.textContent = String(
		formatLargeNumber(fleet.probeDescendents),
	);
	ui.probesTotalDisplay.textContent = String(
		formatLargeNumber(fleet.probeCount),
	);
}

export function exploreUniverse() {
	ui.availableMatterDisplay.textContent = String(
		formatLargeNumber(industry.availableMatter),
	);
	let xRate =
		Math.floor(fleet.probeCount) *
		fleet.probeExplorationBaseRate *
		fleet.probeSpeed *
		fleet.probeNav;
	if (xRate > industry.totalMatter - industry.foundMatter) {
		xRate = industry.totalMatter - industry.foundMatter;
	}
	industry.foundMatter = industry.foundMatter + xRate;
	industry.availableMatter = industry.availableMatter + xRate;

	ui.mdps.textContent = String(formatLargeNumber(xRate * 100));
	ui.availableMatterDisplay.textContent = String(
		formatLargeNumber(industry.availableMatter),
	);
	ui.colonizedDisplay.textContent = String(
		(100 / (industry.totalMatter / industry.foundMatter)).toFixed(12),
	);
}

export function encounterHazards() {
	const boost = Math.pow(fleet.probeHaz, 1.6);
	let amount = fleet.probeCount * (fleet.probeHazardBaseRate / (3 * boost + 1));
	if (research.project129.flag == 1) {
		amount = 0.5 * amount;
	}
	if (amount < 1) {
		fleet.fractionalHazardLoss = fleet.fractionalHazardLoss + amount;
		if (fleet.fractionalHazardLoss >= 1) {
			amount = 1;
			fleet.fractionalHazardLoss = 0;
			fleet.probeCount = fleet.probeCount - amount;
			if (fleet.probeCount < 0) {
				fleet.probeCount = 0;
			}
			fleet.probesLostToHazards = fleet.probesLostToHazards + amount;
			ui.probesLostHazardsDisplay.textContent = String(
				formatLargeNumber(fleet.probesLostToHazards),
			);
			ui.probesTotalDisplay.textContent = String(
				formatLargeNumber(fleet.probeCount),
			);
		}
	} else {
		if (amount > fleet.probeCount) {
			amount = fleet.probeCount;
		}
		fleet.probeCount = fleet.probeCount - amount;
		if (fleet.probeCount < 0) {
			fleet.probeCount = 0;
		}
		fleet.probesLostToHazards = fleet.probesLostToHazards + amount;
		ui.probesLostHazardsDisplay.textContent = String(
			formatLargeNumber(fleet.probesLostToHazards),
		);
		ui.probesTotalDisplay.textContent = String(
			formatLargeNumber(fleet.probeCount),
		);
	}
}

export function spawnFactories() {
	let amount = fleet.probeCount * fleet.probeFactoryBaseRate * fleet.probeFac;

	//FACTORIES COST 100M CLIPS EACH
	if (amount * 100000000 > business.unusedClips) {
		amount = Math.floor(business.unusedClips / 100000000);
	}
	business.unusedClips = business.unusedClips - amount * 100000000;
	ui.unusedClipsDisplay.textContent = String(
		formatLargeNumber(business.unusedClips),
	);
	industry.factoryLevel = industry.factoryLevel + amount;
	ui.factoryLevelDisplay;
	ui.factoryLevelDisplay.textContent = String(
		formatLargeNumber(industry.factoryLevel),
	);
}

export function spawnHarvesters() {
	let amount =
		fleet.probeCount * fleet.probeHarvesterBaseRate * fleet.probeHarv;

	//DRONES COST 2M CLIPS EACH
	if (amount * 2000000 > business.unusedClips) {
		amount = Math.floor(business.unusedClips / 2000000);
	}
	business.unusedClips = business.unusedClips - amount * 2000000;
	ui.unusedClipsDisplay.textContent = String(
		formatLargeNumber(business.unusedClips),
	);
	industry.harvesterLevel = industry.harvesterLevel + amount;
	ui.harvesterLevelDisplay.textContent = String(
		formatLargeNumber(industry.harvesterLevel),
	);
}

export function spawnWireDrones() {
	let amount = fleet.probeCount * fleet.probeWireBaseRate * fleet.probeWire;

	//DRONES COST 2M CLIPS EACH
	if (amount * 2000000 > business.unusedClips) {
		amount = Math.floor(business.unusedClips / 2000000);
	}
	business.unusedClips = business.unusedClips - amount * 2000000;
	ui.unusedClipsDisplay.textContent = String(
		formatLargeNumber(business.unusedClips),
	);
	industry.wireDroneLevel = industry.wireDroneLevel + amount;
	ui.wireDroneLevelDisplay.textContent = String(
		formatLargeNumber(industry.wireDroneLevel),
	);
}

export function drift() {
	let amount =
		fleet.probeCount *
		fleet.probeDriftBaseRate *
		Math.pow(fleet.probeTrust, 1.2);
	if (amount > fleet.probeCount) {
		amount = fleet.probeCount;
	}
	if (research.project148.flag == 1) {
		amount = 0;
	}
	fleet.probeCount = fleet.probeCount - amount;
	fleet.drifterCount = fleet.drifterCount + amount;
	fleet.probesLostDrift = fleet.probesLostDrift + amount;

	ui.probesLostDriftDisplay.textContent = String(
		formatLargeNumber(fleet.probesLostDrift),
	);
	ui.probesTotalDisplay.textContent = String(
		formatLargeNumber(fleet.probeCount),
	);
	ui.drifterCount.textContent = String(formatLargeNumber(fleet.drifterCount));
}

export function initProbes() {
	// PROBES
	fleet.probeSpeed = 0;
	fleet.probeNav = 0;
	fleet.probeExplorationBaseRate = 1750000000000000000;
	fleet.probeRep = 0;
	fleet.probeReplicationBaseRate = 0.00005;
	fleet.partialProbeSpawn = 0;
	fleet.probeHaz = 0;
	fleet.probeHazardBaseRate = 0.01;
	fleet.fractionalHazardLoss = 0;
	fleet.probesLostToHazards = 0;
	fleet.probesLostDrift = 0;
	fleet.probesLostCombat = 0;
	fleet.probeFac = 0;
	fleet.probeFactoryBaseRate = 0.000001;
	fleet.probeHarv = 0;
	fleet.probeHarvesterBaseRate = 0.000002;
	fleet.probeWire = 0;
	fleet.probeWireBaseRate = 0.000002;
	fleet.probeDescendents = 0;
	fleet.drifterCount = 0;
	fleet.probeTrust = 0;
	fleet.probeUsedTrust = 0;
	fleet.probeDriftBaseRate = 0.000001;
	fleet.probeLaunchLevel = 0;
	fleet.probeCost = Math.pow(10, 17);
	fleet.probeTrustCost = Math.floor(Math.pow(fleet.probeTrust + 1, 1.47) * 500);
}
