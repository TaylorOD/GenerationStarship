import { state } from './state.js';
import { ui } from './ui.js';
import { newTourney, runTourney } from './tournaments.js';
import { formatLargeNumber } from './numbers.js';

export function updateControls() {
	if (state.swarmFlag == 0) {
		ui.swarmEngine.style.display = 'none';
		ui.swarmGiftDiv.style.display = 'none';
	} else {
		ui.swarmEngine.style.display = '';
		ui.swarmGiftDiv.style.display = '';
	}

	ui.powerDiv.style.display =
		state.project127.flag == 1 && state.spaceFlag == 0 ? '' : 'none';

	if (state.spaceFlag == 0) {
		ui.mdpsDiv.style.display = 'none';
	} else if (state.spaceFlag == 1) {
		ui.mdpsDiv.style.display = '';
	}

	ui.factoryRebootToolTip.innerHTML = String(
		'+' + formatLargeNumber(state.factoryBill) + ' clips',
	);
	ui.harvesterRebootToolTip.innerHTML = String(
		'+' + formatLargeNumber(state.harvesterBill) + ' clips',
	);
	ui.wireDroneRebootToolTip.innerHTML = String(
		'+' + formatLargeNumber(state.wireDroneBill) + ' clips',
	);
	ui.farmRebootToolTip.innerHTML = String(
		'+' + formatLargeNumber(state.farmBill) + ' clips',
	);
	ui.batteryRebootToolTip.innerHTML = String(
		'+' + formatLargeNumber(state.batteryBill) + ' clips',
	);

	ui.swarmSliderDiv.style.display = state.swarmFlag == 1 ? '' : 'none';

	ui.clipCountCrunched.innerHTML = String(
		formatLargeNumber(Math.round(state.clips)),
	);

	if (state.autoTourneyFlag == 1) {
		ui.autoTourneyStatusDiv.style.display = '';
		ui.autoTourneyControl.style.display = '';
	} else {
		ui.autoTourneyStatusDiv.style.display = 'none';
		ui.autoTourneyControl.style.display = 'none';
	}

	ui.qCompDisplay.style.opacity = String(state.qFade);
	state.qFade = state.qFade - 0.001;

	ui.wireBuyerDiv.style.display = state.wireBuyerFlag == 1 ? '' : 'none';

	if (
		state.resultsFlag == 1 &&
		state.autoTourneyFlag == 1 &&
		state.autoTourneyStatus == 1 &&
		ui.tournamentResultsTable.style.display == ''
	) {
		state.resultsTimer++;

		if (state.resultsTimer >= 300 && state.operations >= state.tourneyCost) {
			newTourney();
			runTourney();
			state.resultsTimer = 0;
		}
	}

	if (state.project121.flag == 0) {
		ui.increaseMaxTrustDiv.style.display = 'none';
		ui.honorDiv.style.display = 'none';
	} else {
		ui.increaseMaxTrustDiv.style.display = '';
		ui.honorDiv.style.display = '';
	}

	ui.drifterDiv.style.display = state.battleFlag == 0 ? 'none' : '';

	ui.battleCanvasDiv.style.display = state.battleFlag == 0 ? 'none' : '';

	ui.combatButtonDiv.style.display = state.project131.flag == 0 ? 'none' : '';

	ui.factoryUpgradeDisplay.style.display =
		state.maxFactoryLevel >= 50 || state.project45.flag == 0 ? 'none' : '';

	if (state.maxDroneLevel >= 50000) {
		ui.droneUpgradeDisplay.style.display = 'none';
	}

	ui.btnIncreaseMaxTrust.disabled = state.honor < state.maxTrustCost;

	ui.btnMakeProbe.disabled = state.unusedClips < state.probeCost;

	if (state.probesLostHaz < 1) {
		ui.hazardBodyCount.style.display = 'none';
	} else {
		ui.hazardBodyCount.style.display = '';

		ui.probesLostHazardsDisplay.innerHTML = String(
			formatLargeNumber(state.probesLostHaz),
		);
	}

	ui.driftBodyCount.style.display = state.probesLostDrift < 1 ? 'none' : '';

	ui.combatBodyCount.style.display = state.probesLostCombat < 1 ? 'none' : '';

	ui.prestigeDiv.style.display =
		state.prestigeU < 1 && state.prestigeS < 1 ? 'none' : '';

	ui.btnMakePaperclip.disabled = state.wire < 1;
	ui.btnBuyWire.disabled = state.funds < state.wireCost;
	ui.btnMakeClipper.disabled = state.funds < state.clipperCost;
	ui.btnExpandMarketing.disabled = state.funds < state.adCost;
	ui.btnLowerPrice.disabled = state.margin <= 0.01;

	if (state.trust <= state.processors + state.memory && state.swarmGifts <= 0) {
		ui.btnAddProc.disabled = true;
		ui.btnAddMem.disabled = true;
	} else {
		ui.btnAddProc.disabled = false;
		ui.btnAddMem.disabled = false;
	}
	ui.btnNewTournament.disabled = !(
		state.operations >= state.tourneyCost && state.tourneyInProg == 0
	);
	ui.btnImproveInvestments.disabled = state.yomi < state.investUpgradeCost;
	if (state.investmentEngineFlag == 0) {
		ui.investmentEngine.style.display = 'none';
		ui.investmentEngineUpgrade.style.display = 'none';
	} else {
		ui.investmentEngine.style.display = '';
		ui.investmentEngineUpgrade.style.display = '';
	}

	if (state.strategyEngineFlag == 0) {
		ui.strategyEngine.style.display = 'none';
		ui.tournamentManagement.style.display = 'none';
	} else {
		ui.strategyEngine.style.display = '';
		ui.tournamentManagement.style.display = '';
	}

	ui.megaClipperDiv.style.display = state.megaClipperFlag == 0 ? 'none' : '';

	ui.btnMakeMegaClipper.disabled = state.funds < state.megaClipperCost;

	ui.autoClipperDiv.style.display = state.autoClipperFlag === 0 ? 'none' : '';

	if (state.funds >= 5) {
		state.autoClipperFlag = 1;
	}

	ui.revPerSecDiv.style.display = state.revPerSecFlag === 0 ? 'none' : '';

	ui.compDiv.style.display = state.compFlag === 0 ? 'none' : '';

	ui.creativityDiv.style.display =
		(state.creativityOn as boolean | number) === 0 ? 'none' : '';

	ui.projectsDiv.style.display = state.projectsFlag === 0 ? 'none' : '';

	if (state.humanFlag === 0) {
		ui.businessDiv.style.display = 'none';
		ui.manufacturingDiv.style.display = 'none';
		ui.trustDiv.style.display = 'none';
		state.investmentEngineFlag = 0;
		state.wireBuyerFlag = 0;
		ui.creationDiv.style.display = '';
	} else {
		ui.businessDiv.style.display = '';
		ui.manufacturingDiv.style.display = '';
		ui.trustDiv.style.display = '';
		ui.creationDiv.style.display = 'none';
	}

	ui.factoryDiv.style.display = state.factoryFlag === 0 ? 'none' : '';

	if (state.wireProductionFlag === 0) {
		ui.wireProductionDiv.style.display = 'none';
	} else {
		ui.wireProductionDiv.style.display = '';
		ui.wireTransDiv.style.display = 'none';
	}

	ui.harvesterDiv.style.display = state.harvesterFlag === 0 ? 'none' : '';

	ui.wireDroneDiv.style.display = state.wireDroneFlag === 0 ? 'none' : '';

	ui.tothDiv.style.display = state.tothFlag === 0 ? 'none' : '';

	if (state.spaceFlag === 0) {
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

	ui.qComputing.style.display = state.qFlag === 0 ? 'none' : '';

	ui.btnMakeFactory.disabled = state.unusedClips < state.factoryCost;

	ui.btnHarvesterReboot.disabled = state.harvesterLevel === 0;

	ui.btnWireDroneReboot.disabled = state.wireDroneLevel === 0;

	ui.btnFactoryReboot.disabled = state.factoryLevel === 0;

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
	state.probeUsedTrust = attributes.reduce(
		(sum, key) => sum + state[`probe${key}`],
		0,
	);
	ui.probeTrustUsedDisplay.textContent = String(state.probeUsedTrust);
	ui.btnIncreaseProbeTrust.disabled =
		state.yomi < state.probeTrustCost || state.probeTrust >= state.maxTrust;
	for (const key of attributes) {
		ui[`btnRaiseProbe${key}`].disabled =
			state.probeTrust - state.probeUsedTrust < 1;
		ui[`btnLowerProbe${key}`].disabled = state[`probe${key}`] < 1;
	}
}
