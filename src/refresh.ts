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
	////////

	ui.driftersKilled.innerHTML = String(formatLargeNumber(state.driftersKilled));
	ui.availableMatterDisplay.innerHTML = String(
		formatLargeNumber(state.availableMatter),
	);
	ui.honorDisplay.innerHTML = String(formatWithCommas(Math.round(state.honor)));
	ui.clipmakerLevel2.innerHTML = String(state.clipmakerLevel);
	ui.clipperCost.innerHTML = String(formatWithCommas(state.clipperCost, 2));
	ui.acquiredMatterDisplay.innerHTML = String(
		formatLargeNumber(state.acquiredMatter),
	);
	ui.nanoWire.innerHTML = String(formatLargeNumber(state.wire));
	ui.probesBornDisplay.innerHTML = String(
		formatLargeNumber(state.probeDescendents),
	);
	ui.probesTotalDisplay.innerHTML = String(formatLargeNumber(state.probeCount));
	ui.probesLaunchedDisplay.innerHTML = String(
		formatWithCommas(state.probeLaunchLevel),
	);
	ui.probeCostDisplay.innerHTML = String(formatLargeNumber(state.probeCost));
	ui.probeCombatDisplay.innerHTML = String(state.probeCombat);
	ui.probeWireDisplay.innerHTML = String(state.probeWire);
	ui.probeHarvDisplay.innerHTML = String(state.probeHarv);
	ui.probeFacDisplay.innerHTML = String(state.probeFac);
	ui.probeRepDisplay.innerHTML = String(state.probeRep);
	ui.probeHazDisplay.innerHTML = String(state.probeHaz);
	ui.probeNavDisplay.innerHTML = String(state.probeNav);
	ui.probeSpeedDisplay.innerHTML = String(state.probeSpeed);
	ui.probeTrustDisplay.innerHTML = String(state.probeTrust);
	ui.memory.innerHTML = String(state.memory);
	ui.processors.innerHTML = String(state.processors);
	ui.margin.innerHTML = String(state.margin.toFixed(2));
	ui.marketingLvl.innerHTML = String(state.marketingLvl);
	ui.adCost.innerHTML = String(formatWithCommas(state.adCost, 2));
	ui.factoryCostDisplay.innerHTML = String(
		formatLargeNumber(state.factoryCost),
	);
	ui.factoryLevelDisplay.innerHTML = String(state.factoryLevel);
	ui.unusedClipsDisplay.innerHTML = String(
		formatLargeNumber(state.unusedClips),
	);
	ui.wireDroneCostDisplay.innerHTML = String(
		formatLargeNumber(state.wireDroneCost),
	);
	ui.wireDroneLevelDisplay.innerHTML = String(state.wireDroneLevel);
	ui.harvesterCostDisplay.innerHTML = String(
		formatLargeNumber(state.harvesterCost),
	);
	ui.harvesterLevelDisplay.innerHTML = String(state.harvesterLevel);
	ui.megaClipperCost.innerHTML = String(
		formatWithCommas(state.megaClipperCost),
	);
	ui.megaClipperLevel.innerHTML = String(state.megaClipperLevel);
	ui.investmentBankroll.innerHTML = String(formatWithCommas(state.bankroll));
	ui.secValue.innerHTML = String(formatWithCommas(state.secTotal));
	ui.portValue.innerHTML = String(formatWithCommas(state.portTotal));
	ui.investUpgradeCost.innerHTML = String(
		formatWithCommas(state.investUpgradeCost),
	);
	ui.yomiDisplay.innerHTML = String(formatWithCommas(state.yomi));
	ui.investmentLevel.innerHTML = String(state.investLevel);
	ui.prestigeUcounter.innerHTML = String(state.prestigeU + 1);
	ui.prestigeScounter.innerHTML = String(state.prestigeS + 1);
	ui.newTourneyCost.innerHTML = String(formatWithCommas(state.tourneyCost));
	state.tourneyInProg = 0;
	ui.maxTrustDisplay.innerHTML = String(formatWithCommas(state.maxTrust));
	ui.victoryDiv.style.visibility = 'hidden';
	ui.probeTrustCostDisplay.innerHTML = String(
		formatWithCommas(state.probeTrustCost),
	);
	ui.tournamentResultsTable.style.display = 'none';
	ui.farmCost.innerHTML = String(formatLargeNumber(state.farmCost));
	ui.batteryCost.innerHTML = String(formatLargeNumber(state.batteryCost));
	ui.farmLevel.innerHTML = String(formatWithCommas(state.farmLevel));
	ui.batteryLevel.innerHTML = String(formatWithCommas(state.batteryLevel));

	updateDronePrices();
	ui.harvesterCostDisplay.innerHTML = String(
		formatLargeNumber(state.harvesterCost),
	);
	ui.wireDroneCostDisplay.innerHTML = String(
		formatLargeNumber(state.wireDroneCost),
	);

	updateUpgrades();
	updatePower();
	updatePowerPrices();

	if (state.project46.flag == 1) {
		loadThrenody();
	}

	state.project218.uses = 1;
	state.project219.uses = 1;

	if (state.battles.length > 0) {
		state.battles.splice(0, 1);
	}
}
