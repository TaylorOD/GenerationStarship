import { startGame } from '../dist/src/simulation.js';
import { headless } from '../dist/src/headless.js';
import { ManualClock, useClock, stopClock } from '../dist/src/scheduler.js';
import {
	business,
	computer,
	industry,
	run,
	research,
	tournament,
	fleet,
	market,
} from '../dist/src/state.js';
import {
	clipClick,
	makeClipper,
	makeMegaClipper,
} from '../dist/src/clippers.js';
import { buyAds, lowerPrice, raisePrice } from '../dist/src/sales.js';
import { buyWire } from '../dist/src/wire.js';
import { addProc, addMem } from '../dist/src/computing.js';
import { computeQuantumOperations } from '../dist/src/quantum.js';
import { newTourney, runTourney } from '../dist/src/tournaments.js';
import {
	investDeposit,
	investWithdraw,
	investUpgrade,
} from '../dist/src/investments.js';
import {
	makeHarvester,
	makeWireDrone,
	makeFactory,
} from '../dist/src/factories.js';
import { makeFarm, makeBattery } from '../dist/src/power.js';
import {
	increaseProbeTrust,
	adjustProbe,
	makeProbe,
} from '../dist/src/probes.js';
import { entertainSwarm, synchSwarm } from '../dist/src/swarm.js';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
const ending = process.argv[2];
const endings = ['reject', 'universe', 'simulation'];
if (!ending) {
	const codes = await Promise.all(
		endings.map(
			(choice) =>
				new Promise((resolve) => {
					const child = spawn(process.execPath, [process.argv[1], choice], {
						stdio: 'inherit',
					});
					child.once('exit', resolve);
				}),
		),
	);
	assert.deepEqual(codes, [0, 0, 0]);
	process.exit(0);
}
assert.ok(endings.includes(ending));
// Keep chance events reproducible in each isolated game.
let seed = 19;
Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const clock = new ManualClock();
useClock(clock);
const data = new Map(),
	host = headless(data);
let restart = false;
host.restart = () => {
	restart = true;
};
startGame(host);

const done = (id) => research['project' + id]?.flag === 1;
function buy(id) {
	const p = research['project' + id];
	if (!p || !research.activeProjects.includes(p) || !p.cost()) return false;
	p.effect();

	return true;
}
function manageBusiness() {
	if (
		(business.wire < 1000 ||
			(business.marketingLevel > 9 && business.wire < 50000)) &&
		business.funds >= business.wireCost
	)
		buyWire();
	if (business.wire > 0 && business.unsoldClips < 50000)
		clipClick(Math.min(10000, Math.floor(business.wire)));
	if (
		business.unsoldClips > (business.marketingLevel > 10 ? 20000 : 2000) &&
		business.margin >
			Math.max(0.03, (business.wireCost / business.wireSupply) * 1.5)
	)
		lowerPrice();
	else if (
		business.unsoldClips < (business.marketingLevel > 10 ? 5000 : 500) &&
		business.margin <
			Math.max(
				0.25,
				(business.marketing *
					business.marketingEffectiveness *
					business.demandBoost) /
					120,
			)
	)
		raisePrice();
	const available = business.funds - 2 * business.wireCost;
	if (available > business.adCost && business.marketingLevel < 16) buyAds();
	if (available > business.clipperCost * 2 && business.clipmakerLevel < 80)
		makeClipper();
	if (
		business.megaClipperFlag &&
		available > business.megaClipperCost * 2 &&
		business.megaClipperLevel < 35
	)
		makeMegaClipper();
	if (done(21)) {
		host.outputs.investStrat.value = 'hi';
		if (
			market.investLevel < 7 &&
			tournament.yomi > market.investUpgradeCost + 3000
		)
			investUpgrade();
		if (
			market.bankroll > 2e8 ||
			(!done(37) && market.bankroll > 2e6) ||
			(!done(38) && market.bankroll > 15e6)
		)
			investWithdraw();
		else if (
			business.funds > 20000 &&
			market.portfolioValue < 2e8 &&
			computer.trust < 100
		)
			investDeposit();
	}
	if (
		computer.compFlag &&
		computer.trust > computer.processors + computer.memory
	) {
		if (computer.memory < 10 && computer.processors >= 5) addMem();
		else if (
			computer.processors < 5 ||
			!computer.creativityOn ||
			computer.memory >= 10
		)
			addProc();
		else addMem();
	}
}
// Batch quantum clicks only during positive waves.
function boost() {
	if (!computer.nextChipIndex) return;
	const power = computer.qChips.reduce((v, chip) => v + chip.value, 0);
	if (power < 0.35) return;
	for (
		let clicks = 0;
		clicks < 5000 && computer.standardOps + computer.tempOps < 200000;
		clicks++
	)
		computeQuantumOperations();
}
function manageIndustry() {
	if (industry.swarmFlag)
		host.outputs.slider.value = computer.memory < 320 ? '125' : '0';
	if (industry.swarmGifts > 0) {
		if (computer.memory < 320) addMem();
		else if (computer.processors < 500) addProc();
	}
	if (industry.boredomFlag && computer.creativity >= industry.entertainCost)
		entertainSwarm();
	if (industry.disorganized && tournament.yomi >= industry.synchCost)
		synchSwarm();
	if (fleet.spaceFlag) return;
	if (
		done(127) &&
		industry.farmLevel <
			20 +
				Math.ceil(
					(industry.harvesterLevel +
						industry.wireDroneLevel +
						200 * industry.factoryLevel) /
						50,
				) +
				(industry.factoryLevel > 40 ? 2000 : 0) &&
		business.unusedClips >= industry.farmCost * 4
	)
		makeFarm(industry.farmLevel > 300 ? 10 : 1);
	const limit =
		industry.factoryLevel < 10
			? 100
			: industry.factoryLevel < 20
				? 260
				: industry.factoryLevel < 45
					? 2600
					: 55000;
	if (
		done(43) &&
		business.unusedClips > industry.harvesterCost * 4 &&
		industry.harvesterLevel < limit
	)
		makeHarvester(industry.harvesterLevel >= 1000 ? 10 : 1);
	if (
		done(44) &&
		business.unusedClips > industry.wireDroneCost * 4 &&
		industry.wireDroneLevel < limit
	)
		makeWireDrone(industry.wireDroneLevel >= 1000 ? 10 : 1);
	if (
		done(45) &&
		business.unusedClips >= industry.factoryCost &&
		industry.factoryLevel < 200
	)
		makeFactory();
	if (
		done(127) &&
		industry.factoryLevel >= 40 &&
		industry.batteryLevel < 1100 &&
		business.unusedClips > industry.batteryCost * 10
	)
		makeBattery(industry.batteryLevel > 100 ? 10 : 1);
}
function explore() {
	if (fleet.probeTrust < 20 && tournament.yomi >= fleet.probeTrustCost)
		increaseProbeTrust();
	// Reinvest in replication when the swarm already has matter to process.
	const goal =
		fleet.probeCount > 1e31
			? {
					Haz: 5,
					Rep: 6,
					Speed: 2,
					Nav: 1,
					Fac: 1,
					Wire: 1,
					Harv: 1,
					Combat: 3,
				}
			: industry.availableMatter < 1e27
				? {
						Haz: 5,
						Rep: 7,
						Speed: 1,
						Nav: 1,
						Fac: 1,
						Wire: 1,
						Harv: 1,
						Combat: 3,
					}
				: {
						Haz: 5,
						Rep: 8,
						Speed: 1,
						Nav: 0,
						Fac: 1,
						Wire: 1,
						Harv: 1,
						Combat: 3,
					};
	for (const [stat, n] of Object.entries(goal))
		if (fleet['probe' + stat] > n) adjustProbe(stat, -1);
	for (const [stat, n] of Object.entries(goal)) {
		if (stat === 'Combat' && !done(131)) continue;
		if (fleet['probe' + stat] < n && fleet.probeTrust > fleet.probeUsedTrust) {
			adjustProbe(stat, 1);
			break;
		}
	}
	if (
		fleet.probeUsedTrust >= 17 &&
		fleet.probeCount < 100000 &&
		business.unusedClips > fleet.probeCost
	)
		for (let j = 0; j < 200; j++) makeProbe();
}
// Advance the real timers between batches of player actions.
let milestone = -1;
for (let step = 0; step < 200000 && !restart; step++) {
	if (milestone !== run.milestoneFlag) {
		milestone = run.milestoneFlag;
		console.log(ending, 'milestone', milestone, 'at', step / 10, 'seconds');
	}
	if (run.milestoneFlag >= 15) {
		for (let k = 140; k <= 146; k++) {
			if (buy(k)) break;
		}
		if (ending === 'reject') {
			buy(148);
			for (let k = 210; k <= 216; k++) buy(k);
			if (run.dismantle === 7 && business.wire >= 1) clipClick(1);
		} else {
			buy(147);
			buy(ending === 'universe' ? 200 : 201);
		}
	} else {
		if (run.humanFlag) manageBusiness();
		else manageIndustry();
		if (fleet.spaceFlag) explore();
		boost();
		const list = [
			1,
			3,
			6,
			7,
			8,
			9,
			10,
			'10b',
			13,
			14,
			15,
			17,
			19,
			11,
			12,
			34,
			50,
			51,
			20,
			60,
			61,
			62,
			63,
			64,
			65,
			66,
			27,
			28,
			29,
			30,
			31,
			21,
			37,
			38,
			40,
			'40b',
			22,
			23,
			24,
			25,
			70,
			119,
			35,
			18,
			127,
			41,
			43,
			44,
			45,
			100,
			101,
			102,
			110,
			111,
			125,
			126,
			112,
			46,
			129,
			131,
			120,
			121,
			130,
			128,
		];
		for (const id of list) {
			if (id === 35 && business.clips < 3e8) continue;
			if (
				id === 46 &&
				(computer.memory < 90 || tournament.yomi < 380000 || !done(112))
			)
				continue;
			if (id === 51 && computer.nextChipIndex >= 5) continue;
			if (buy(id)) break;
		}
		if (
			tournament.strategyEngineFlag &&
			!tournament.tournamentInProgress &&
			computer.operations >= tournament.tournamentCost &&
			tournament.yomi < 600000
		) {
			host.outputs.stratPicker.value =
				tournament.strategies.length > 7 ? '7' : '0';
			newTourney();
			runTourney();
		}
	}
	if (run.milestoneFlag === 21) break;
	clock.advance(100);
}
stopClock();
if (ending === 'reject') {
	assert.equal(run.milestoneFlag, 21);
	assert.equal(run.dismantle, 7);
	assert.equal(business.wire, 0);
} else {
	assert.ok(restart);
	assert.deepEqual(JSON.parse(data.get('savePrestige')), {
		prestigeU: Number(ending === 'universe'),
		prestigeS: Number(ending === 'simulation'),
	});
}
console.log(ending, 'passed');
