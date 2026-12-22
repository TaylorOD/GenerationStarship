import { host } from './ui.js';
import { saves, slotPrefix } from './save-keys.js';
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

import { threnodyLabel } from './projects-space.js';
import { displayProject } from './projects.js';
import { formatWithCommas } from './currency.js';
import { refresh } from './refresh.js';
import { restoreInvestmentRisk } from './investments.js';
import { restoreMessages } from './messages.js';
import { countProbeTrust } from './probes.js';
import { restoreTournament, tournamentSnapshot } from './tournaments.js';
import { reset } from './reset.js';

// Preserve the original field names and exclude transient UI and timer references.
function field<T extends object, K extends keyof T & string>(
	group: T,
	key: K,
	stored: string = key,
) {
	return {
		stored,
		read: () => group[key],
		restore: (value: unknown) => {
			group[key] = value as T[K];
		},
	};
}
const saveFields = [
	field(run, 'resetFlag'),
	field(run, 'dismantle'),
	field(run, 'endTimer1'),
	field(run, 'endTimer2'),
	field(run, 'endTimer3'),
	field(run, 'endTimer4'),
	field(run, 'endTimer5'),
	field(run, 'endTimer6'),
	field(run, 'testFlag'),
	field(run, 'finalClips'),
	field(business, 'wireBuyerStatus'),
	field(business, 'wirePriceTimer'),
	field(computer, 'quantumFade', 'qFade'),
	field(tournament, 'autoTournamentEnabled', 'autoTourneyStatus'),
	field(fleet, 'driftKingMessageCost'),
	field(industry, 'swarmSliderPosition', 'sliderPos'),
	field(computer, 'tempOps'),
	field(computer, 'standardOps'),
	field(computer, 'operationsFade', 'opFade'),
	field(industry, 'entertainCost'),
	field(industry, 'boredomLevel'),
	field(industry, 'boredomFlag'),
	field(industry, 'boredomMessage', 'boredomMsg'),
	field(combat, 'unitSize'),
	field(fleet, 'driftersKilled'),
	field(combat, 'battleEndDelay'),
	field(combat, 'battleEndTimer'),
	field(combat, 'masterBattleClock'),
	field(combat, 'honorCount'),
	field(combat, 'threnodyTitle'),
	field(combat, 'bonusHonor'),
	field(combat, 'honorReward'),
	field(tournament, 'resultsTimer'),
	field(tournament, 'resultsFlag'),
	field(combat, 'honor'),
	field(fleet, 'maxTrust'),
	field(fleet, 'maxTrustCost'),
	field(industry, 'disorganizationCounter', 'disorgCounter'),
	field(industry, 'disorganized', 'disorgFlag'),
	field(industry, 'synchCost'),
	field(industry, 'disorganizationMessage', 'disorgMsg'),
	field(combat, 'threnodyCost'),
	field(industry, 'farmRate'),
	field(industry, 'batterySize'),
	field(industry, 'factoryPowerRate'),
	field(industry, 'dronePowerRate'),
	field(industry, 'farmLevel'),
	field(industry, 'batteryLevel'),
	field(industry, 'farmCost'),
	field(industry, 'batteryCost'),
	field(industry, 'storedPower'),
	field(industry, 'powerMultiplier', 'powMod'),
	field(industry, 'farmBill'),
	field(industry, 'batteryBill'),
	field(industry, 'momentum'),
	field(industry, 'swarmFlag'),
	field(industry, 'swarmStatus'),
	field(industry, 'swarmGifts'),
	field(industry, 'nextGift'),
	field(industry, 'giftPeriod'),
	field(industry, 'giftCountdown'),
	field(industry, 'elapsedTime'),
	field(industry, 'maxFactoryLevel'),
	field(industry, 'maxDroneLevel'),
	field(business, 'wirePriceCounter', 'wirePriceCounter'),
	field(business, 'wireBasePrice'),
	field(business, 'egoFlag'),
	field(tournament, 'autoTournamentUnlocked', 'autoTourneyFlag'),
	field(business, 'unusedClipsUnlocked', 'tothFlag'),
	field(business, 'incomeTracker'),
	field(computer, 'qChips'),
	field(market, 'stocks'),
	field(combat, 'battles'),
	field(combat, 'battleNumbers'),
	field(business, 'clips'),
	field(business, 'unusedClips'),
	field(business, 'clipRate'),
	field(business, 'clipsThisSecond', 'clipRateTemp'),
	field(business, 'previousClips', 'prevClips'),
	field(business, 'clipRateTracker'),
	field(business, 'clipmakerRate'),
	field(business, 'clipmakerLevel'),
	field(business, 'clipperCost'),
	field(business, 'unsoldClips'),
	field(business, 'funds'),
	field(business, 'margin'),
	field(business, 'wire'),
	field(business, 'wireCost'),
	field(business, 'adCost'),
	field(business, 'demand'),
	field(business, 'clipsSold'),
	field(business, 'averageRevenue', 'avgRev'),
	field(run, 'ticks'),
	field(business, 'marketing'),
	field(business, 'marketingLevel', 'marketingLvl'),
	field(business, 'lastBatchSize', 'x'),
	field(computer, 'processors'),
	field(computer, 'memory'),
	field(computer, 'operations'),
	field(computer, 'trust'),
	field(computer, 'nextTrust'),
	field(business, 'transaction'),
	field(business, 'clipperBoost'),
	field(run, 'blinkCounter'),
	field(computer, 'creativity'),
	field(computer, 'creativityOn'),
	field(business, 'safetyProjectOn'),
	field(business, 'clipperBoostLevel', 'boostLvl'),
	field(business, 'wirePurchase'),
	field(business, 'wireSupply'),
	field(business, 'marketingEffectiveness'),
	field(run, 'milestoneFlag'),
	field(market, 'bankroll'),
	field(computer, 'fib1'),
	field(computer, 'fib2'),
	field(tournament, 'strategyEngineFlag'),
	field(market, 'investmentEngineFlag'),
	field(business, 'revenuePerSecondUnlocked', 'revPerSecFlag'),
	field(computer, 'compFlag'),
	field(research, 'projectsFlag'),
	field(business, 'autoClipperFlag'),
	field(business, 'megaClipperFlag'),
	field(business, 'megaClipperCost'),
	field(business, 'megaClipperLevel'),
	field(business, 'megaClipperBoost'),
	field(computer, 'creativitySpeed'),
	field(computer, 'creativityCounter'),
	field(business, 'wireBuyerFlag'),
	field(business, 'demandBoost'),
	field(run, 'humanFlag'),
	field(computer, 'trustFlag'),
	field(industry, 'nanoWire'),
	field(business, 'creationFlag'),
	field(industry, 'wireProductionFlag'),
	field(fleet, 'spaceFlag'),
	field(industry, 'factoryFlag'),
	field(industry, 'harvesterFlag'),
	field(industry, 'wireDroneFlag'),
	field(industry, 'factoryLevel'),
	field(industry, 'factoryBoost'),
	field(industry, 'droneBoost'),
	field(industry, 'availableMatter'),
	field(industry, 'acquiredMatter'),
	field(industry, 'processedMatter'),
	field(industry, 'harvesterLevel'),
	field(industry, 'wireDroneLevel'),
	field(industry, 'factoryCost'),
	field(industry, 'harvesterCost'),
	field(industry, 'wireDroneCost'),
	field(industry, 'factoryRate'),
	field(industry, 'harvesterRate'),
	field(industry, 'wireDroneRate'),
	field(industry, 'harvesterBill'),
	field(industry, 'wireDroneBill'),
	field(industry, 'factoryBill'),
	field(fleet, 'probeCount'),
	field(industry, 'totalMatter'),
	field(industry, 'foundMatter'),
	field(computer, 'quantumUnlocked', 'qFlag'),
	field(computer, 'quantumClock', 'qClock'),
	field(computer, 'quantumChipCost', 'qChipCost'),
	field(computer, 'nextChipIndex', 'nextQchip'),
	field(research, 'bribe'),
	field(combat, 'battleFlag'),
	field(market, 'portfolioSize'),
	field(market, 'stockID'),
	field(market, 'securitiesValue', 'secTotal'),
	field(market, 'portfolioValue', 'portTotal'),
	field(market, 'sellDelay'),
	field(market, 'riskiness'),
	field(market, 'maxPortfolioSize', 'maxPort'),
	field(market, 'stockValueTotal', 'm'),
	field(market, 'investLevel'),
	field(market, 'investUpgradeCost'),
	field(market, 'stockGainThreshold'),
	field(market, 'ledger'),
	field(market, 'stockReportCounter'),
	field(tournament, 'tournamentCost', 'tourneyCost'),
	field(tournament, 'tournamentLevel', 'tourneyLvl'),
	field(tournament, 'strategyIndex', 'stratCounter'),
	field(tournament, 'roundNum'),
	field(tournament, 'horizontalMove', 'hMove'),
	field(tournament, 'verticalMove', 'vMove'),
	field(tournament, 'lastHorizontalMove', 'hMovePrev'),
	field(tournament, 'lastVerticalMove', 'vMovePrev'),
	field(tournament, 'payoffAA', 'aa'),
	field(tournament, 'payoffAB', 'ab'),
	field(tournament, 'payoffBA', 'ba'),
	field(tournament, 'payoffBB', 'bb'),
	field(tournament, 'rounds'),
	field(tournament, 'currentRound'),
	field(tournament, 'roundMoveCount', 'rCounter'),
	field(tournament, 'tournamentInProgress', 'tourneyInProg'),
	field(tournament, 'winnerIndex', 'winnerPtr'),
	field(tournament, 'high'),
	field(tournament, 'pick'),
	field(tournament, 'yomi'),
	field(tournament, 'yomiBoost'),
	field(fleet, 'probeSpeed'),
	field(fleet, 'probeNav'),
	field(fleet, 'probeRep'),
	field(fleet, 'partialProbeSpawn'),
	field(fleet, 'probeHaz'),
	field(fleet, 'fractionalHazardLoss', 'partialProbeHaz'),
	field(fleet, 'probesLostToHazards', 'probesLostHaz'),
	field(fleet, 'probesLostDrift'),
	field(fleet, 'probesLostCombat'),
	field(fleet, 'probeFac'),
	field(fleet, 'probeWire'),
	field(fleet, 'probeCombat'),
	field(fleet, 'attackSpeed'),
	field(combat, 'battleSpeed'),
	field(fleet, 'attackSpeedFlag'),
	field(fleet, 'attackSpeedModifier', 'attackSpeedMod'),
	field(fleet, 'probeDescendents'),
	field(fleet, 'drifterCount'),
	field(fleet, 'warTrigger'),
	field(combat, 'battleID'),
	field(combat, 'battleName'),
	field(combat, 'battleNameFlag'),
	field(business, 'maxBattles'),
	field(combat, 'battleClock'),
	field(combat, 'battleAlarm'),
	field(combat, 'outcomeTimer'),
	field(fleet, 'drifterCombat'),
	field(fleet, 'probeTrust'),
	field(fleet, 'probeUsedTrust'),
	field(fleet, 'probeTrustCost'),
	field(fleet, 'probeLaunchLevel'),
	field(fleet, 'probeCost'),
	field(fleet, 'probeHarv'),
] as const;
function capture() {
	const records = {
		saveGame: Object.fromEntries(
			saveFields.map(({ stored, read }) => [stored, read()]),
		),
		saveProjectsUses: research.projects.map((project) => project.uses),
		saveProjectsFlags: research.projects.map((project) => project.flag),
		saveProjectsActive: research.activeProjects.map((project) => project.id),
		saveStratsActive: tournament.allStrategies.map(
			(strategy) => strategy.active,
		),
	};

	Object.assign(records.saveGame, tournamentSnapshot());
	if (run.untimed) records.saveGame.untimed = true;
	return records;
}
type Records = ReturnType<typeof capture>;
const blocked = new Set<string>();
const primary = (slot: string) => 'paperclips:v1:' + slot;
const backup = (slot: string) => 'paperclips:backup:' + slot;
function valid(records: Records) {
	const game = records?.saveGame;
	const flags = (values: number[], count: number) =>
		Array.isArray(values) &&
		values.length === count &&
		values.every(Number.isInteger);
	if (
		!game ||
		game.resetFlag !== 2 ||
		!Number.isFinite(game.clips) ||
		!Number.isFinite(game.wire) ||
		!flags(records.saveProjectsFlags, research.projects.length) ||
		!flags(records.saveProjectsUses, research.projects.length) ||
		!flags(records.saveStratsActive, tournament.allStrategies.length)
	)
		return false;
	const ids = records.saveProjectsActive;
	if (
		!Array.isArray(ids) ||
		new Set(ids).size !== ids.length ||
		!ids.every((id) => research.projects.some((p) => p.id === id))
	)
		return false;
	for (const { stored, read } of saveFields) {
		const value = game[stored],
			initial = read();
		// The picker returns strings, but older saves also contain numeric choices.
		if ((stored === 'pick' || stored === 'sliderPos') && Number.isFinite(value))
			continue;
		if (typeof initial === 'string' && typeof value !== 'string') return false;
		if (typeof initial === 'boolean' && typeof value !== 'boolean')
			return false;
		if (Array.isArray(initial)) {
			if (!Array.isArray(value)) return false;
		} else if (
			typeof initial === 'number' &&
			value !== undefined &&
			value !== null &&
			!Number.isFinite(value) &&
			!(
				['pick', 'sliderPos'].includes(stored) && Number.isFinite(Number(value))
			)
		)
			return false;
	}
	return (
		Array.isArray(game.qChips) &&
		Array.isArray(game.stocks) &&
		Array.isArray(game.battles) &&
		game.qChips.length === 10 &&
		game.qChips.every(
			(chip: unknown) =>
				chip &&
				typeof chip === 'object' &&
				'waveSeed' in chip &&
				Number.isFinite(chip.waveSeed),
		) &&
		game.stocks.every(
			(item: unknown) =>
				item &&
				typeof item === 'object' &&
				'symbol' in item &&
				typeof item.symbol === 'string',
		) &&
		game.battles.every((item: unknown) => item && typeof item === 'object')
	);
}
function decode(raw: string | null): Records | undefined {
	if (!raw) return;
	try {
		const snapshot = JSON.parse(raw);
		if (snapshot.version === 1 && valid(snapshot.records))
			return snapshot.records;
	} catch {
		return;
	}
}
function migrate(slot: string) {
	const records = Object.fromEntries(
		Object.keys(capture()).map((key) => [
			key,
			JSON.parse(saves.getItem(key + slot) ?? 'null'),
		]),
	) as Records;
	return valid(records) ? records : undefined;
}
let lastPrimary: string | null = null;
export let awaySince: number | undefined;
export function currentSave() {
	return host.storage.getItem(primary('')) === lastPrimary;
}
export function save(slot = '', away?: number) {
	if (blocked.has(slot)) return false;
	try {
		const records = capture();
		const raw = JSON.stringify({ version: 1, records, away });
		if (!decode(raw)) return false;
		const previous = host.storage.getItem(primary(slot));
		if (previous === raw) {
			host.story?.save(slot);
			return true;
		}
		if (!previous) {
			const legacy = migrate(slot);
			if (legacy)
				host.storage.setItem(
					backup(slot),
					JSON.stringify({ version: 1, records: legacy }),
				);
		} else if (decode(previous)) host.storage.setItem(backup(slot), previous);
		host.storage.setItem('paperclips:slot:' + slot, slotPrefix(slot));
		host.storage.setItem(primary(slot), raw);
		if (!slot) lastPrimary = raw;
		// Keep the old patch readable even after upgrading.
		for (const [key, value] of Object.entries(records))
			saves.setItem(key + slot, JSON.stringify(value));
		host.story?.save(slot);
		return true;
	} catch {
		console.warn('Paperclips could not save progress. Check browser storage.');
		return false;
	}
}
export function load(slot = '') {
	let records: Records | undefined;
	const raw = host.storage.getItem(primary(slot)),
		prior = host.storage.getItem(backup(slot));
	if (!slot) {
		lastPrimary = raw;
		awaySince = undefined;
	}
	if (!raw && !prior && !saves.getItem('saveGame' + slot)) {
		blocked.delete(slot);
		if (!slot) restoreMessages(slot);
		return;
	}
	try {
		records = decode(raw);
		if (!slot && records && raw) {
			const { away } = JSON.parse(raw);
			if (Number.isSafeInteger(away) && away > 0) awaySince = away;
		}
		records ??= decode(prior) ?? migrate(slot);
	} catch {
		records = undefined;
	}
	if (!records) {
		blocked.add(slot);
		console.warn('Unreadable Paperclips save. Autosave paused to preserve it.');
		return;
	}
	blocked.delete(slot);
	const {
		saveGame: loadGame,
		saveProjectsUses: loadProjectsUses,
		saveProjectsFlags: loadProjectsFlags,
		saveProjectsActive: loadProjectsActive,
		saveStratsActive: loadStratsActive,
	} = records;

	run.untimed = loadGame.untimed === true;
	for (const { stored, restore } of saveFields)
		if (Object.hasOwn(loadGame, stored)) restore(loadGame[stored]);
	// Older saves counted Harvester trust but omitted the allocation itself.
	if (!Object.hasOwn(loadGame, 'probeHarv')) {
		fleet.probeHarv = 0;
		countProbeTrust();
		const used = Number(loadGame.probeUsedTrust);
		if (
			Number.isSafeInteger(used) &&
			used > fleet.probeUsedTrust &&
			used <= fleet.probeTrust
		)
			fleet.probeHarv = used - fleet.probeUsedTrust;
	}
	countProbeTrust();
	restoreInvestmentRisk(loadGame.riskiness);
	host.inputs.swarmBalance = String(industry.swarmSliderPosition);
	host.setSwarmBalance?.(host.inputs.swarmBalance);
	for (const project of research.activeProjects) project.element?.remove();
	research.activeProjects.length = 0;
	tournament.strategies.length = 1;
	// Keep the prompt and RANDOM. Rebuild only the purchased strategies.
	host.resetStrategies();
	for (let i = 0; i < tournament.allStrategies.length; i++) {
		tournament.allStrategies[i].active = loadStratsActive[i];
	}

	for (let i = 1; i < tournament.allStrategies.length; i++) {
		if (tournament.allStrategies[i].active == 1) {
			addStrategy(i);
		}
	}

	// Restore the selection after its options and before the first tournament tick.
	const pick = String(loadGame.pick);
	const selected = tournament.strategies.some(
		(strategy, index) =>
			String(index) === pick && tournament.allStrategies[index] === strategy,
	)
		? pick
		: '10';
	tournament.pick = host.inputs.strategy = selected;
	host.setStrategy?.(selected);

	research.project40b.priceTag = '($' + formatWithCommas(research.bribe) + ')';
	research.project51.priceTag = '(' + computer.quantumChipCost + ' ops)';

	for (let i = 0; i < research.projects.length; i++) {
		research.projects[i].uses = loadProjectsUses[i];
		research.projects[i].flag = loadProjectsFlags[i];
	}

	// Earlier builds rearmed Limerick on every reload, even after purchase.
	const limerick = research.project218;
	// Xavier can be purchased again, but it must never be offered twice at once.
	research.project219.uses = loadProjectsActive.includes(research.project219.id)
		? 0
		: 1;
	limerick.uses =
		limerick.flag || loadProjectsActive.includes(limerick.id) ? 0 : 1;
	Object.assign(research.project133, threnodyLabel());
	if (
		research.project215.flag ||
		loadProjectsActive.includes(research.project216.id)
	)
		research.project216.priceTag =
			'(' + computer.standardOps.toLocaleString() + ' ops)';
	for (let i = 0; i < research.projects.length; i++) {
		if (research.projects[i] === limerick && limerick.flag) continue;
		if (loadProjectsActive.indexOf(research.projects[i].id) >= 0) {
			displayProject(research.projects[i]);
			research.activeProjects.push(research.projects[i]);
		}
	}

	refresh();
	restoreTournament(loadGame);
	restoreMessages(slot);

	if (!slot && run.resetFlag != 2) {
		reset();
	}
}

export function snapshot() {
	if (blocked.has('')) throw Error('Unreadable current game');
	return capture();
}
export function parseSnapshot(raw: string) {
	const records = decode(raw);
	// File imports must carry a complete game, unlike older local saves.
	if (
		!records ||
		!saveFields.every(({ stored }) => Object.hasOwn(records.saveGame, stored))
	)
		return;
	return records;
}
