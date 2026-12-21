import { ui } from './ui.js';
import {
	fleet,
	industry,
	combat,
	business,
	computer,
	market,
	tournament,
	run,
	research,
} from './state.js';

import { loadThrenody } from './audio.js';
import { updateUpgrades } from './clippers.js';
import { updateDronePrices } from './factories.js';
import { updatePowerPrices, updatePower } from './power.js';
import { formatWithCommas } from './currency.js';
import { formatLargeNumber } from './numbers.js';

// Saving and Loading
export function refresh() {
	////////

	ui.driftersKilled.textContent = String(
		formatLargeNumber(fleet.driftersKilled),
	);
	ui.availableMatterDisplay.textContent = String(
		formatLargeNumber(industry.availableMatter),
	);
	ui.honorDisplay.textContent = String(
		formatWithCommas(Math.round(combat.honor)),
	);
	ui.clipmakerLevel2.textContent = String(business.clipmakerLevel);
	ui.clipperCost.textContent = String(
		formatWithCommas(business.clipperCost, 2),
	);
	ui.acquiredMatterDisplay.textContent = String(
		formatLargeNumber(industry.acquiredMatter),
	);
	ui.nanoWire.textContent = String(formatLargeNumber(business.wire));
	ui.probesBornDisplay.textContent = String(
		formatLargeNumber(fleet.probeDescendents),
	);
	ui.probesTotalDisplay.textContent = String(
		formatLargeNumber(fleet.probeCount),
	);
	ui.probesLaunchedDisplay.textContent = String(
		formatWithCommas(fleet.probeLaunchLevel),
	);
	ui.probeCostDisplay.textContent = String(formatLargeNumber(fleet.probeCost));
	ui.probeCombatDisplay.textContent = String(fleet.probeCombat);
	ui.probeWireDisplay.textContent = String(fleet.probeWire);
	ui.probeHarvDisplay.textContent = String(fleet.probeHarv);
	ui.probeFacDisplay.textContent = String(fleet.probeFac);
	ui.probeRepDisplay.textContent = String(fleet.probeRep);
	ui.probeHazDisplay.textContent = String(fleet.probeHaz);
	ui.probeNavDisplay.textContent = String(fleet.probeNav);
	ui.probeSpeedDisplay.textContent = String(fleet.probeSpeed);
	ui.probeTrustDisplay.textContent = String(fleet.probeTrust);
	ui.memory.textContent = String(computer.memory);
	ui.processors.textContent = String(computer.processors);
	ui.margin.textContent = String(business.margin.toFixed(2));
	ui.marketingLvl.textContent = String(business.marketingLevel);
	ui.adCost.textContent = String(formatWithCommas(business.adCost, 2));
	ui.factoryCostDisplay.textContent = String(
		formatLargeNumber(industry.factoryCost),
	);
	ui.factoryLevelDisplay.textContent = String(industry.factoryLevel);
	ui.unusedClipsDisplay.textContent = String(
		formatLargeNumber(business.unusedClips),
	);
	ui.wireDroneCostDisplay.textContent = String(
		formatLargeNumber(industry.wireDroneCost),
	);
	ui.wireDroneLevelDisplay.textContent = String(industry.wireDroneLevel);
	ui.harvesterCostDisplay.textContent = String(
		formatLargeNumber(industry.harvesterCost),
	);
	ui.harvesterLevelDisplay.textContent = String(industry.harvesterLevel);
	ui.megaClipperCost.textContent = String(
		formatWithCommas(business.megaClipperCost),
	);
	ui.megaClipperLevel.textContent = String(business.megaClipperLevel);
	ui.investmentBankroll.textContent = String(formatWithCommas(market.bankroll));
	ui.secValue.textContent = String(formatWithCommas(market.securitiesValue));
	ui.portValue.textContent = String(formatWithCommas(market.portfolioValue));
	ui.investUpgradeCost.textContent = String(
		formatWithCommas(market.investUpgradeCost),
	);
	ui.yomiDisplay.textContent = String(formatWithCommas(tournament.yomi));
	ui.investmentLevel.textContent = String(market.investLevel);
	ui.prestigeUcounter.textContent = String(run.prestigeU + 1);
	ui.prestigeScounter.textContent = String(run.prestigeS + 1);
	ui.newTourneyCost.textContent = String(
		formatWithCommas(tournament.tournamentCost),
	);
	tournament.tournamentInProgress = 0;
	ui.maxTrustDisplay.textContent = String(formatWithCommas(fleet.maxTrust));
	ui.victoryDiv.style.visibility = 'hidden';
	ui.probeTrustCostDisplay.textContent = String(
		formatWithCommas(fleet.probeTrustCost),
	);
	tournament.showingResults = false;
	ui.tournamentResultsTable.style.display = 'none';
	ui.farmCost.textContent = String(formatLargeNumber(industry.farmCost));
	ui.batteryCost.textContent = String(formatLargeNumber(industry.batteryCost));
	ui.farmLevel.textContent = String(formatWithCommas(industry.farmLevel));
	ui.batteryLevel.textContent = String(formatWithCommas(industry.batteryLevel));

	updateDronePrices();
	ui.harvesterCostDisplay.textContent = String(
		formatLargeNumber(industry.harvesterCost),
	);
	ui.wireDroneCostDisplay.textContent = String(
		formatLargeNumber(industry.wireDroneCost),
	);

	updateUpgrades();
	updatePower();
	updatePowerPrices();

	if (research.project46.flag == 1) {
		loadThrenody();
	}

	research.project218.uses = 1;
	research.project219.uses = 1;

	if (combat.battles.length > 0) {
		combat.battles.splice(0, 1);
	}
}
