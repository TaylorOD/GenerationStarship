import { ui } from './ui.js';
import {
	industry,
	research,
	fleet,
	business,
	tournament,
	computer,
	combat,
	run,
	market,
} from './state.js';

import { newTourney, runTourney } from './tournaments.js';
import { formatLargeNumber } from './numbers.js';

export function updateControls() {
	if (industry.swarmFlag == 0) {
		ui.swarmEngine.style.display = 'none';
		ui.swarmGiftDiv.style.display = 'none';
	} else {
		ui.swarmEngine.style.display = '';
		ui.swarmGiftDiv.style.display = '';
	}

	ui.powerDiv.style.display =
		research.project127.flag == 1 && fleet.spaceFlag == 0 ? '' : 'none';

	if (fleet.spaceFlag == 0) {
		ui.mdpsDiv.style.display = 'none';
	} else if (fleet.spaceFlag == 1) {
		ui.mdpsDiv.style.display = '';
	}

	ui.factoryRebootToolTip.textContent = String(
		'+' + formatLargeNumber(industry.factoryBill) + ' clips',
	);
	ui.harvesterRebootToolTip.textContent = String(
		'+' + formatLargeNumber(industry.harvesterBill) + ' clips',
	);
	ui.wireDroneRebootToolTip.textContent = String(
		'+' + formatLargeNumber(industry.wireDroneBill) + ' clips',
	);
	ui.farmRebootToolTip.textContent = String(
		'+' + formatLargeNumber(industry.farmBill) + ' clips',
	);
	ui.batteryRebootToolTip.textContent = String(
		'+' + formatLargeNumber(industry.batteryBill) + ' clips',
	);

	ui.swarmSliderDiv.style.display = industry.swarmFlag == 1 ? '' : 'none';

	ui.clipCountCrunched.textContent = String(
		formatLargeNumber(Math.round(business.clips)),
	);

	if (tournament.autoTournamentUnlocked == 1) {
		ui.autoTourneyStatusDiv.style.display = '';
		ui.autoTourneyControl.style.display = '';
	} else {
		ui.autoTourneyStatusDiv.style.display = 'none';
		ui.autoTourneyControl.style.display = 'none';
	}

	ui.qCompDisplay.style.opacity = String(computer.quantumFade);
	computer.quantumFade = computer.quantumFade - 0.001;

	ui.wireBuyerDiv.style.display = business.wireBuyerFlag == 1 ? '' : 'none';

	if (
		tournament.resultsFlag == 1 &&
		tournament.autoTournamentUnlocked == 1 &&
		tournament.autoTournamentEnabled == 1 &&
		ui.tournamentResultsTable.style.display == ''
	) {
		tournament.resultsTimer++;

		if (
			tournament.resultsTimer >= 300 &&
			computer.operations >= tournament.tournamentCost
		) {
			newTourney();
			runTourney();
			tournament.resultsTimer = 0;
		}
	}

	if (research.project121.flag == 0) {
		ui.increaseMaxTrustDiv.style.display = 'none';
		ui.honorDiv.style.display = 'none';
	} else {
		ui.increaseMaxTrustDiv.style.display = '';
		ui.honorDiv.style.display = '';
	}

	ui.drifterDiv.style.display = combat.battleFlag == 0 ? 'none' : '';

	ui.battleCanvasDiv.style.display = combat.battleFlag == 0 ? 'none' : '';

	ui.combatButtonDiv.style.display =
		research.project131.flag == 0 ? 'none' : '';

	ui.factoryUpgradeDisplay.style.display =
		industry.maxFactoryLevel >= 50 || research.project45.flag == 0
			? 'none'
			: '';

	if (industry.maxDroneLevel >= 50000) {
		ui.droneUpgradeDisplay.style.display = 'none';
	}

	ui.btnIncreaseMaxTrust.disabled = combat.honor < fleet.maxTrustCost;

	ui.btnMakeProbe.disabled = business.unusedClips < fleet.probeCost;

	if (fleet.probesLostToHazards < 1) {
		ui.hazardBodyCount.style.display = 'none';
	} else {
		ui.hazardBodyCount.style.display = '';

		ui.probesLostHazardsDisplay.textContent = String(
			formatLargeNumber(fleet.probesLostToHazards),
		);
	}

	ui.driftBodyCount.style.display = fleet.probesLostDrift < 1 ? 'none' : '';

	ui.combatBodyCount.style.display = fleet.probesLostCombat < 1 ? 'none' : '';

	ui.prestigeDiv.style.display =
		run.prestigeU < 1 && run.prestigeS < 1 ? 'none' : '';

	ui.btnMakePaperclip.disabled = business.wire < 1;
	ui.btnBuyWire.disabled = business.funds < business.wireCost;
	ui.btnMakeClipper.disabled = business.funds < business.clipperCost;
	ui.btnExpandMarketing.disabled = business.funds < business.adCost;
	ui.btnLowerPrice.disabled = business.margin <= 0.01;

	if (
		computer.trust <= computer.processors + computer.memory &&
		industry.swarmGifts <= 0
	) {
		ui.btnAddProc.disabled = true;
		ui.btnAddMem.disabled = true;
	} else {
		ui.btnAddProc.disabled = false;
		ui.btnAddMem.disabled = false;
	}
	ui.btnNewTournament.disabled = !(
		computer.operations >= tournament.tournamentCost &&
		tournament.tournamentInProgress == 0
	);
	ui.btnImproveInvestments.disabled =
		tournament.yomi < market.investUpgradeCost;
	if (market.investmentEngineFlag == 0) {
		ui.investmentEngine.style.display = 'none';
		ui.investmentEngineUpgrade.style.display = 'none';
	} else {
		ui.investmentEngine.style.display = '';
		ui.investmentEngineUpgrade.style.display = '';
	}

	if (tournament.strategyEngineFlag == 0) {
		ui.strategyEngine.style.display = 'none';
		ui.tournamentManagement.style.display = 'none';
	} else {
		ui.strategyEngine.style.display = '';
		ui.tournamentManagement.style.display = '';
	}

	ui.megaClipperDiv.style.display = business.megaClipperFlag == 0 ? 'none' : '';

	ui.btnMakeMegaClipper.disabled = business.funds < business.megaClipperCost;

	ui.autoClipperDiv.style.display =
		business.autoClipperFlag === 0 ? 'none' : '';

	if (business.funds >= 5) {
		business.autoClipperFlag = 1;
	}

	ui.revPerSecDiv.style.display =
		business.revenuePerSecondUnlocked === 0 ? 'none' : '';

	ui.compDiv.style.display = computer.compFlag === 0 ? 'none' : '';

	ui.creativityDiv.style.display =
		(computer.creativityOn as boolean | number) === 0 ? 'none' : '';

	ui.projectsDiv.style.display = research.projectsFlag === 0 ? 'none' : '';

	if (run.humanFlag === 0) {
		ui.businessDiv.style.display = 'none';
		ui.manufacturingDiv.style.display = 'none';
		ui.trustDiv.style.display = 'none';
		market.investmentEngineFlag = 0;
		business.wireBuyerFlag = 0;
		ui.creationDiv.style.display = '';
	} else {
		ui.businessDiv.style.display = '';
		ui.manufacturingDiv.style.display = '';
		ui.trustDiv.style.display = '';
		ui.creationDiv.style.display = 'none';
	}

	ui.factoryDiv.style.display = industry.factoryFlag === 0 ? 'none' : '';

	if (industry.wireProductionFlag === 0) {
		ui.wireProductionDiv.style.display = 'none';
	} else {
		ui.wireProductionDiv.style.display = '';
		ui.wireTransDiv.style.display = 'none';
	}

	ui.harvesterDiv.style.display = industry.harvesterFlag === 0 ? 'none' : '';

	ui.wireDroneDiv.style.display = industry.wireDroneFlag === 0 ? 'none' : '';

	ui.tothDiv.style.display = business.unusedClipsUnlocked === 0 ? 'none' : '';

	if (fleet.spaceFlag === 0) {
		ui.spaceDiv.style.display = 'none';
		ui.factoryDivSpace.style.display = 'none';
		ui.droneDivSpace.style.display = 'none';
		ui.probeDesignDiv.style.display = 'none';
		ui.increaseProbeTrustDiv.style.display = 'none';
	} else {
		ui.spaceDiv.style.display = '';
		ui.factoryDivSpace.style.display = '';
		ui.droneDivSpace.style.display = '';
		ui.probeDesignDiv.style.display = '';
		ui.increaseProbeTrustDiv.style.display = '';
		ui.factoryDiv.style.display = 'none';
		ui.harvesterDiv.style.display = 'none';
		ui.wireDroneDiv.style.display = 'none';
	}

	ui.qComputing.style.display = computer.quantumUnlocked === 0 ? 'none' : '';

	ui.btnMakeFactory.disabled = business.unusedClips < industry.factoryCost;

	ui.btnHarvesterReboot.disabled = industry.harvesterLevel === 0;

	ui.btnWireDroneReboot.disabled = industry.wireDroneLevel === 0;

	ui.btnFactoryReboot.disabled = industry.factoryLevel === 0;

	updateProbeButtons();
}
const attributes = [
	'Speed',
	'Nav',
	'Rep',
	'Haz',
	'Fac',
	'Harv',
	'Wire',
	'Combat',
] as const;
function updateProbeButtons() {
	fleet.probeUsedTrust = attributes.reduce(
		(sum, key) => sum + fleet[`probe${key}`],
		0,
	);
	ui.probeTrustUsedDisplay.textContent = String(fleet.probeUsedTrust);
	ui.btnIncreaseProbeTrust.disabled =
		tournament.yomi < fleet.probeTrustCost ||
		fleet.probeTrust >= fleet.maxTrust;
	for (const key of attributes) {
		ui[`btnRaiseProbe${key}`].disabled =
			fleet.probeTrust - fleet.probeUsedTrust < 1;
		ui[`btnLowerProbe${key}`].disabled = fleet[`probe${key}`] < 1;
	}
}
