import { state } from './state.js';
import { ui } from './ui.js';
import { loadThrenody } from './audio.js';
import { updateUpgrades } from './clippers.js';
import { updateDronePrices } from './factories.js';
import { updatePowerPrices, updatePower } from './power.js';
import { formatWithCommas } from './currency.js';
import { formatLargeNumber } from './numbers.js';

// Saving and Loading
export function refresh() {
	//DEBUG

	//    availableMatter = Math.pow(10, 24)*6000;
	//    acquiredMatter = 0;

	////////

	ui.driftersKilled.innerHTML = formatLargeNumber(state.driftersKilled);
	ui.availableMatterDisplay.innerHTML = formatLargeNumber(
		state.availableMatter,
	);
	ui.honorDisplay.innerHTML = formatWithCommas(Math.round(state.honor));
	ui.clipmakerLevel2.innerHTML = state.clipmakerLevel;
	ui.clipperCost.innerHTML = formatWithCommas(state.clipperCost, 2);
	ui.acquiredMatterDisplay.innerHTML = formatLargeNumber(state.acquiredMatter);
	ui.nanoWire.innerHTML = formatLargeNumber(state.wire);
	ui.probesBornDisplay.innerHTML = formatLargeNumber(state.probeDescendents);
	ui.probesTotalDisplay.innerHTML = formatLargeNumber(state.probeCount);
	ui.probesLaunchedDisplay.innerHTML = formatWithCommas(state.probeLaunchLevel);
	ui.probeCostDisplay.innerHTML = formatLargeNumber(state.probeCost);
	ui.probeCombatDisplay.innerHTML = state.probeCombat;
	ui.probeWireDisplay.innerHTML = state.probeWire;
	ui.probeHarvDisplay.innerHTML = state.probeHarv;
	ui.probeFacDisplay.innerHTML = state.probeFac;
	ui.probeRepDisplay.innerHTML = state.probeRep;
	ui.probeHazDisplay.innerHTML = state.probeHaz;
	ui.probeNavDisplay.innerHTML = state.probeNav;
	ui.probeSpeedDisplay.innerHTML = state.probeSpeed;
	ui.probeTrustDisplay.innerHTML = state.probeTrust;
	ui.memory.innerHTML = state.memory;
	ui.processors.innerHTML = state.processors;
	ui.margin.innerHTML = state.margin.toFixed(2);
	ui.marketingLvl.innerHTML = state.marketingLvl;
	ui.adCost.innerHTML = formatWithCommas(state.adCost, 2);
	ui.factoryCostDisplay.innerHTML = formatLargeNumber(state.factoryCost);
	ui.factoryLevelDisplay.innerHTML = state.factoryLevel;
	ui.unusedClipsDisplay.innerHTML = formatLargeNumber(state.unusedClips);
	ui.wireDroneCostDisplay.innerHTML = formatLargeNumber(state.wireDroneCost);
	ui.wireDroneLevelDisplay.innerHTML = state.wireDroneLevel;
	ui.harvesterCostDisplay.innerHTML = formatLargeNumber(state.harvesterCost);
	ui.harvesterLevelDisplay.innerHTML = state.harvesterLevel;
	ui.megaClipperCost.innerHTML = formatWithCommas(state.megaClipperCost);
	ui.megaClipperLevel.innerHTML = state.megaClipperLevel;
	ui.investmentBankroll.innerHTML = formatWithCommas(state.bankroll);
	ui.secValue.innerHTML = formatWithCommas(state.secTotal);
	ui.portValue.innerHTML = formatWithCommas(state.portTotal);
	ui.investUpgradeCost.innerHTML = formatWithCommas(state.investUpgradeCost);
	ui.yomiDisplay.innerHTML = formatWithCommas(state.yomi);
	ui.investmentLevel.innerHTML = state.investLevel;
	ui.prestigeUcounter.innerHTML = state.prestigeU + 1;
	ui.prestigeScounter.innerHTML = state.prestigeS + 1;
	ui.newTourneyCost.innerHTML = formatWithCommas(state.tourneyCost);
	state.tourneyInProg = 0;
	ui.maxTrustDisplay.innerHTML = formatWithCommas(state.maxTrust);
	ui.victoryDiv.style.visibility = 'hidden';
	ui.probeTrustCostDisplay.innerHTML = formatWithCommas(state.probeTrustCost);
	ui.tournamentResultsTable.style.display = 'none';
	ui.farmCost.innerHTML = formatLargeNumber(state.farmCost);
	ui.batteryCost.innerHTML = formatLargeNumber(state.batteryCost);
	ui.farmLevel.innerHTML = formatWithCommas(state.farmLevel);
	ui.batteryLevel.innerHTML = formatWithCommas(state.batteryLevel);

	updateDronePrices();
	ui.harvesterCostDisplay.innerHTML = formatLargeNumber(state.harvesterCost);
	ui.wireDroneCostDisplay.innerHTML = formatLargeNumber(state.wireDroneCost);

	updateUpgrades();
	updatePower();
	updatePowerPrices();

	// HOT FIXES

	if (state.project46.flag == 1) {
		loadThrenody();
	}

	state.project218.uses = 1;
	state.project219.uses = 1;

	// DEBUG

	if (state.battles.length > 0) {
		state.battles.splice(0, 1);
	}
}
