import type { GameState } from './model.js';
import { saves } from './save-keys.js';
import { addStrategy } from './strategy.js';
import { state } from './state.js';
import { ui } from './ui.js';
import { displayProject } from './projects.js';
import { formatWithCommas } from './currency.js';
import { refresh } from './refresh.js';
import { reset } from './reset.js';

// Preserve the original field names and exclude transient UI and timer references.
const saveFields: (keyof GameState)[] = [
	'resetFlag',
	'dismantle',
	'endTimer1',
	'endTimer2',
	'endTimer3',
	'endTimer4',
	'endTimer5',
	'endTimer6',
	'testFlag',
	'finalClips',
	'wireBuyerStatus',
	'wirePriceTimer',
	'qFade',
	'autoTourneyStatus',
	'driftKingMessageCost',
	'sliderPos',
	'tempOps',
	'standardOps',
	'opFade',
	'entertainCost',
	'boredomLevel',
	'boredomFlag',
	'boredomMsg',
	'unitSize',
	'driftersKilled',
	'battleEndDelay',
	'battleEndTimer',
	'masterBattleClock',
	'honorCount',
	'threnodyTitle',
	'bonusHonor',
	'honorReward',
	'resultsTimer',
	'resultsFlag',
	'honor',
	'maxTrust',
	'maxTrustCost',
	'disorgCounter',
	'disorgFlag',
	'synchCost',
	'disorgMsg',
	'threnodyCost',
	'farmRate',
	'batterySize',
	'factoryPowerRate',
	'dronePowerRate',
	'farmLevel',
	'batteryLevel',
	'farmCost',
	'batteryCost',
	'storedPower',
	'powMod',
	'farmBill',
	'batteryBill',
	'momentum',
	'swarmFlag',
	'swarmStatus',
	'swarmGifts',
	'nextGift',
	'giftPeriod',
	'giftCountdown',
	'elapsedTime',
	'maxFactoryLevel',
	'maxDroneLevel',
	'wirePriceCounter',
	'wireBasePrice',
	'egoFlag',
	'autoTourneyFlag',
	'tothFlag',
	'incomeTracker',
	'qChips',
	'stocks',
	'battles',
	'battleNumbers',
	'clips',
	'unusedClips',
	'clipRate',
	'clipRateTemp',
	'prevClips',
	'clipRateTracker',
	'clipmakerRate',
	'clipmakerLevel',
	'clipperCost',
	'unsoldClips',
	'funds',
	'margin',
	'wire',
	'wireCost',
	'adCost',
	'demand',
	'clipsSold',
	'avgRev',
	'ticks',
	'marketing',
	'marketingLvl',
	'x',
	'processors',
	'memory',
	'operations',
	'trust',
	'nextTrust',
	'transaction',
	'clipperBoost',
	'blinkCounter',
	'creativity',
	'creativityOn',
	'safetyProjectOn',
	'boostLvl',
	'wirePurchase',
	'wireSupply',
	'marketingEffectiveness',
	'milestoneFlag',
	'bankroll',
	'fib1',
	'fib2',
	'strategyEngineFlag',
	'investmentEngineFlag',
	'revPerSecFlag',
	'compFlag',
	'projectsFlag',
	'autoClipperFlag',
	'megaClipperFlag',
	'megaClipperCost',
	'megaClipperLevel',
	'megaClipperBoost',
	'creativitySpeed',
	'creativityCounter',
	'wireBuyerFlag',
	'demandBoost',
	'humanFlag',
	'trustFlag',
	'nanoWire',
	'creationFlag',
	'wireProductionFlag',
	'spaceFlag',
	'factoryFlag',
	'harvesterFlag',
	'wireDroneFlag',
	'factoryLevel',
	'factoryBoost',
	'droneBoost',
	'availableMatter',
	'acquiredMatter',
	'processedMatter',
	'harvesterLevel',
	'wireDroneLevel',
	'factoryCost',
	'harvesterCost',
	'wireDroneCost',
	'factoryRate',
	'harvesterRate',
	'wireDroneRate',
	'harvesterBill',
	'wireDroneBill',
	'factoryBill',
	'probeCount',
	'totalMatter',
	'foundMatter',
	'qFlag',
	'qClock',
	'qChipCost',
	'nextQchip',
	'bribe',
	'battleFlag',
	'portfolioSize',
	'stockID',
	'secTotal',
	'portTotal',
	'sellDelay',
	'riskiness',
	'maxPort',
	'm',
	'investLevel',
	'investUpgradeCost',
	'stockGainThreshold',
	'ledger',
	'stockReportCounter',
	'tourneyCost',
	'tourneyLvl',
	'stratCounter',
	'roundNum',
	'hMove',
	'vMove',
	'hMovePrev',
	'vMovePrev',
	'aa',
	'ab',
	'ba',
	'bb',
	'rounds',
	'currentRound',
	'rCounter',
	'tourneyInProg',
	'winnerPtr',
	'high',
	'pick',
	'yomi',
	'yomiBoost',
	'probeSpeed',
	'probeNav',
	'probeRep',
	'partialProbeSpawn',
	'probeHaz',
	'partialProbeHaz',
	'probesLostHaz',
	'probesLostDrift',
	'probesLostCombat',
	'probeFac',
	'probeWire',
	'probeCombat',
	'attackSpeed',
	'battleSpeed',
	'attackSpeedFlag',
	'attackSpeedMod',
	'probeDescendents',
	'drifterCount',
	'warTrigger',
	'battleID',
	'battleName',
	'battleNameFlag',
	'maxBattles',
	'battleClock',
	'battleAlarm',
	'outcomeTimer',
	'drifterCombat',
	'probeTrust',
	'probeUsedTrust',
	'probeTrustCost',
	'probeLaunchLevel',
	'probeCost',
];
export function save(slot = '') {
	const records = {
		saveGame: Object.fromEntries(saveFields.map((key) => [key, state[key]])),
		saveProjectsUses: state.projects.map((p) => p.uses),
		saveProjectsFlags: state.projects.map((p) => p.flag),
		saveProjectsActive: state.activeProjects.map((p) => p.id),
		saveStratsActive: state.allStrats.map((s) => s.active),
	};
	for (const [key, value] of Object.entries(records))
		saves.setItem(key + slot, JSON.stringify(value));
}

export function load(slot = '') {
	const read = (key: string) => JSON.parse(saves.getItem(key + slot) ?? 'null');
	const loadGame = read('saveGame');
	if (!loadGame) return;
	const loadProjectsUses = read('saveProjectsUses');
	const loadProjectsFlags = read('saveProjectsFlags');
	const loadProjectsActive = read('saveProjectsActive');
	const loadStratsActive = read('saveStratsActive');
	for (const key of saveFields)
		if (Object.hasOwn(loadGame, key))
			Object.assign(state, { [key]: loadGame[key] });
	for (const project of state.activeProjects) project.element?.remove();
	state.activeProjects.length = 0;
	state.strats.length = 1;
	// Keep the prompt and RANDOM. Rebuild only the purchased strategies.
	ui.stratPicker.options.length = 2;
	for (let i = 0; i < state.allStrats.length; i++) {
		state.allStrats[i].active = loadStratsActive[i];
	}

	for (let i = 1; i < state.allStrats.length; i++) {
		if (state.allStrats[i].active == 1) {
			addStrategy(i);
		}
	}

	state.project40b.priceTag = '($' + formatWithCommas(state.bribe) + ')';
	state.project51.priceTag = '(' + state.qChipCost + ' ops)';

	for (let i = 0; i < state.projects.length; i++) {
		state.projects[i].uses = loadProjectsUses[i];
		state.projects[i].flag = loadProjectsFlags[i];
	}

	for (let i = 0; i < state.projects.length; i++) {
		if (loadProjectsActive.indexOf(state.projects[i].id) >= 0) {
			displayProject(state.projects[i]);
			state.activeProjects.push(state.projects[i]);
		}
	}

	refresh();

	if (!slot && state.resetFlag != 2) {
		reset();
	}
}
