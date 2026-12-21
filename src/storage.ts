import { saves } from './save-keys.js';
import { addStrategy } from './strategy.js';
import {
	run,
	business,
	computer,
	tournament,
	fleet,
	industry,
	combat,
	market,
	research,
} from './state.js';
import { ui } from './ui.js';
import { displayProject } from './projects.js';
import { formatWithCommas } from './currency.js';
import { refresh } from './refresh.js';
import { reset } from './reset.js';

// Preserve the original field names and exclude transient UI and timer references.
const saveFields = [
	['resetFlag', run],
	['dismantle', run],
	['endTimer1', run],
	['endTimer2', run],
	['endTimer3', run],
	['endTimer4', run],
	['endTimer5', run],
	['endTimer6', run],
	['testFlag', run],
	['finalClips', run],
	['wireBuyerStatus', business],
	['wirePriceTimer', business],
	['qFade', computer],
	['autoTourneyStatus', tournament],
	['driftKingMessageCost', fleet],
	['sliderPos', industry],
	['tempOps', computer],
	['standardOps', computer],
	['opFade', computer],
	['entertainCost', industry],
	['boredomLevel', industry],
	['boredomFlag', industry],
	['boredomMsg', industry],
	['unitSize', combat],
	['driftersKilled', fleet],
	['battleEndDelay', combat],
	['battleEndTimer', combat],
	['masterBattleClock', combat],
	['honorCount', combat],
	['threnodyTitle', combat],
	['bonusHonor', combat],
	['honorReward', combat],
	['resultsTimer', tournament],
	['resultsFlag', tournament],
	['honor', combat],
	['maxTrust', fleet],
	['maxTrustCost', fleet],
	['disorgCounter', industry],
	['disorgFlag', industry],
	['synchCost', industry],
	['disorgMsg', industry],
	['threnodyCost', combat],
	['farmRate', industry],
	['batterySize', industry],
	['factoryPowerRate', industry],
	['dronePowerRate', industry],
	['farmLevel', industry],
	['batteryLevel', industry],
	['farmCost', industry],
	['batteryCost', industry],
	['storedPower', industry],
	['powMod', industry],
	['farmBill', industry],
	['batteryBill', industry],
	['momentum', industry],
	['swarmFlag', industry],
	['swarmStatus', industry],
	['swarmGifts', industry],
	['nextGift', industry],
	['giftPeriod', industry],
	['giftCountdown', industry],
	['elapsedTime', industry],
	['maxFactoryLevel', industry],
	['maxDroneLevel', industry],
	['wirePriceCounter', business],
	['wireBasePrice', business],
	['egoFlag', business],
	['autoTourneyFlag', tournament],
	['tothFlag', business],
	['incomeTracker', business],
	['qChips', computer],
	['stocks', market],
	['battles', combat],
	['battleNumbers', combat],
	['clips', business],
	['unusedClips', business],
	['clipRate', business],
	['clipRateTemp', business],
	['prevClips', business],
	['clipRateTracker', business],
	['clipmakerRate', business],
	['clipmakerLevel', business],
	['clipperCost', business],
	['unsoldClips', business],
	['funds', business],
	['margin', business],
	['wire', business],
	['wireCost', business],
	['adCost', business],
	['demand', business],
	['clipsSold', business],
	['avgRev', business],
	['ticks', run],
	['marketing', business],
	['marketingLvl', business],
	['x', business],
	['processors', computer],
	['memory', computer],
	['operations', computer],
	['trust', computer],
	['nextTrust', computer],
	['transaction', business],
	['clipperBoost', business],
	['blinkCounter', run],
	['creativity', computer],
	['creativityOn', computer],
	['safetyProjectOn', business],
	['boostLvl', business],
	['wirePurchase', business],
	['wireSupply', business],
	['marketingEffectiveness', business],
	['milestoneFlag', run],
	['bankroll', market],
	['fib1', computer],
	['fib2', computer],
	['strategyEngineFlag', tournament],
	['investmentEngineFlag', market],
	['revPerSecFlag', business],
	['compFlag', computer],
	['projectsFlag', research],
	['autoClipperFlag', business],
	['megaClipperFlag', business],
	['megaClipperCost', business],
	['megaClipperLevel', business],
	['megaClipperBoost', business],
	['creativitySpeed', computer],
	['creativityCounter', computer],
	['wireBuyerFlag', business],
	['demandBoost', business],
	['humanFlag', run],
	['trustFlag', computer],
	['nanoWire', industry],
	['creationFlag', business],
	['wireProductionFlag', industry],
	['spaceFlag', fleet],
	['factoryFlag', industry],
	['harvesterFlag', industry],
	['wireDroneFlag', industry],
	['factoryLevel', industry],
	['factoryBoost', industry],
	['droneBoost', industry],
	['availableMatter', industry],
	['acquiredMatter', industry],
	['processedMatter', industry],
	['harvesterLevel', industry],
	['wireDroneLevel', industry],
	['factoryCost', industry],
	['harvesterCost', industry],
	['wireDroneCost', industry],
	['factoryRate', industry],
	['harvesterRate', industry],
	['wireDroneRate', industry],
	['harvesterBill', industry],
	['wireDroneBill', industry],
	['factoryBill', industry],
	['probeCount', fleet],
	['totalMatter', industry],
	['foundMatter', industry],
	['qFlag', computer],
	['qClock', computer],
	['qChipCost', computer],
	['nextQchip', computer],
	['bribe', research],
	['battleFlag', combat],
	['portfolioSize', market],
	['stockID', market],
	['secTotal', market],
	['portTotal', market],
	['sellDelay', market],
	['riskiness', market],
	['maxPort', market],
	['m', market],
	['investLevel', market],
	['investUpgradeCost', market],
	['stockGainThreshold', market],
	['ledger', market],
	['stockReportCounter', market],
	['tourneyCost', tournament],
	['tourneyLvl', tournament],
	['stratCounter', tournament],
	['roundNum', tournament],
	['hMove', tournament],
	['vMove', tournament],
	['hMovePrev', tournament],
	['vMovePrev', tournament],
	['aa', tournament],
	['ab', tournament],
	['ba', tournament],
	['bb', tournament],
	['rounds', tournament],
	['currentRound', tournament],
	['rCounter', tournament],
	['tourneyInProg', tournament],
	['winnerPtr', tournament],
	['high', tournament],
	['pick', tournament],
	['yomi', tournament],
	['yomiBoost', tournament],
	['probeSpeed', fleet],
	['probeNav', fleet],
	['probeRep', fleet],
	['partialProbeSpawn', fleet],
	['probeHaz', fleet],
	['partialProbeHaz', fleet],
	['probesLostHaz', fleet],
	['probesLostDrift', fleet],
	['probesLostCombat', fleet],
	['probeFac', fleet],
	['probeWire', fleet],
	['probeCombat', fleet],
	['attackSpeed', fleet],
	['battleSpeed', combat],
	['attackSpeedFlag', fleet],
	['attackSpeedMod', fleet],
	['probeDescendents', fleet],
	['drifterCount', fleet],
	['warTrigger', fleet],
	['battleID', combat],
	['battleName', combat],
	['battleNameFlag', combat],
	['maxBattles', business],
	['battleClock', combat],
	['battleAlarm', combat],
	['outcomeTimer', combat],
	['drifterCombat', fleet],
	['probeTrust', fleet],
	['probeUsedTrust', fleet],
	['probeTrustCost', fleet],
	['probeLaunchLevel', fleet],
	['probeCost', fleet],
] as const;
export function save(slot = '') {
	const records = {
		saveGame: Object.fromEntries(
			saveFields.map(([key, group]) => [key, Reflect.get(group, key)]),
		),
		saveProjectsUses: research.projects.map((p) => p.uses),
		saveProjectsFlags: research.projects.map((p) => p.flag),
		saveProjectsActive: research.activeProjects.map((p) => p.id),
		saveStratsActive: tournament.allStrats.map((s) => s.active),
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
	for (const [key, group] of saveFields)
		if (Object.hasOwn(loadGame, key))
			Object.assign(group, { [key]: loadGame[key] });
	for (const project of research.activeProjects) project.element?.remove();
	research.activeProjects.length = 0;
	tournament.strats.length = 1;
	// Keep the prompt and RANDOM. Rebuild only the purchased strategies.
	ui.stratPicker.options.length = 2;
	for (let i = 0; i < tournament.allStrats.length; i++) {
		tournament.allStrats[i].active = loadStratsActive[i];
	}

	for (let i = 1; i < tournament.allStrats.length; i++) {
		if (tournament.allStrats[i].active == 1) {
			addStrategy(i);
		}
	}

	research.project40b.priceTag = '($' + formatWithCommas(research.bribe) + ')';
	research.project51.priceTag = '(' + computer.qChipCost + ' ops)';

	for (let i = 0; i < research.projects.length; i++) {
		research.projects[i].uses = loadProjectsUses[i];
		research.projects[i].flag = loadProjectsFlags[i];
	}

	for (let i = 0; i < research.projects.length; i++) {
		if (loadProjectsActive.indexOf(research.projects[i].id) >= 0) {
			displayProject(research.projects[i]);
			research.activeProjects.push(research.projects[i]);
		}
	}

	refresh();

	if (!slot && run.resetFlag != 2) {
		reset();
	}
}
