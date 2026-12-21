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

	ui.driftersKilled.innerHTML = String(formatLargeNumber(fleet.driftersKilled));
	ui.availableMatterDisplay.innerHTML = String(
		formatLargeNumber(industry.availableMatter),
	);
	ui.honorDisplay.innerHTML = String(
		formatWithCommas(Math.round(combat.honor)),
	);
	ui.clipmakerLevel2.innerHTML = String(business.clipmakerLevel);
	ui.clipperCost.innerHTML = String(formatWithCommas(business.clipperCost, 2));
	ui.acquiredMatterDisplay.innerHTML = String(
		formatLargeNumber(industry.acquiredMatter),
	);
	ui.nanoWire.innerHTML = String(formatLargeNumber(business.wire));
	ui.probesBornDisplay.innerHTML = String(
		formatLargeNumber(fleet.probeDescendents),
	);
	ui.probesTotalDisplay.innerHTML = String(formatLargeNumber(fleet.probeCount));
	ui.probesLaunchedDisplay.innerHTML = String(
		formatWithCommas(fleet.probeLaunchLevel),
	);
	ui.probeCostDisplay.innerHTML = String(formatLargeNumber(fleet.probeCost));
	ui.probeCombatDisplay.innerHTML = String(fleet.probeCombat);
	ui.probeWireDisplay.innerHTML = String(fleet.probeWire);
	ui.probeHarvDisplay.innerHTML = String(fleet.probeHarv);
	ui.probeFacDisplay.innerHTML = String(fleet.probeFac);
	ui.probeRepDisplay.innerHTML = String(fleet.probeRep);
	ui.probeHazDisplay.innerHTML = String(fleet.probeHaz);
	ui.probeNavDisplay.innerHTML = String(fleet.probeNav);
	ui.probeSpeedDisplay.innerHTML = String(fleet.probeSpeed);
	ui.probeTrustDisplay.innerHTML = String(fleet.probeTrust);
	ui.memory.innerHTML = String(computer.memory);
	ui.processors.innerHTML = String(computer.processors);
	ui.margin.innerHTML = String(business.margin.toFixed(2));
	ui.marketingLvl.innerHTML = String(business.marketingLevel);
	ui.adCost.innerHTML = String(formatWithCommas(business.adCost, 2));
	ui.factoryCostDisplay.innerHTML = String(
		formatLargeNumber(industry.factoryCost),
	);
	ui.factoryLevelDisplay.innerHTML = String(industry.factoryLevel);
	ui.unusedClipsDisplay.innerHTML = String(
		formatLargeNumber(business.unusedClips),
	);
	ui.wireDroneCostDisplay.innerHTML = String(
		formatLargeNumber(industry.wireDroneCost),
	);
	ui.wireDroneLevelDisplay.innerHTML = String(industry.wireDroneLevel);
	ui.harvesterCostDisplay.innerHTML = String(
		formatLargeNumber(industry.harvesterCost),
	);
	ui.harvesterLevelDisplay.innerHTML = String(industry.harvesterLevel);
	ui.megaClipperCost.innerHTML = String(
		formatWithCommas(business.megaClipperCost),
	);
	ui.megaClipperLevel.innerHTML = String(business.megaClipperLevel);
	ui.investmentBankroll.innerHTML = String(formatWithCommas(market.bankroll));
	ui.secValue.innerHTML = String(formatWithCommas(market.securitiesValue));
	ui.portValue.innerHTML = String(formatWithCommas(market.portfolioValue));
	ui.investUpgradeCost.innerHTML = String(
		formatWithCommas(market.investUpgradeCost),
	);
	ui.yomiDisplay.innerHTML = String(formatWithCommas(tournament.yomi));
	ui.investmentLevel.innerHTML = String(market.investLevel);
	ui.prestigeUcounter.innerHTML = String(run.prestigeU + 1);
	ui.prestigeScounter.innerHTML = String(run.prestigeS + 1);
	ui.newTourneyCost.innerHTML = String(
		formatWithCommas(tournament.tournamentCost),
	);
	tournament.tournamentInProgress = 0;
	ui.maxTrustDisplay.innerHTML = String(formatWithCommas(fleet.maxTrust));
	ui.victoryDiv.style.visibility = 'hidden';
	ui.probeTrustCostDisplay.innerHTML = String(
		formatWithCommas(fleet.probeTrustCost),
	);
	ui.tournamentResultsTable.style.display = 'none';
	ui.farmCost.innerHTML = String(formatLargeNumber(industry.farmCost));
	ui.batteryCost.innerHTML = String(formatLargeNumber(industry.batteryCost));
	ui.farmLevel.innerHTML = String(formatWithCommas(industry.farmLevel));
	ui.batteryLevel.innerHTML = String(formatWithCommas(industry.batteryLevel));

	updateDronePrices();
	ui.harvesterCostDisplay.innerHTML = String(
		formatLargeNumber(industry.harvesterCost),
	);
	ui.wireDroneCostDisplay.innerHTML = String(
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
