import { removeProject, registerProject } from './projects.js';
import { state } from './state.js';
import { hypnoDroneEvent, displayMessage } from './messages.js';
import { formatCompactNumber } from './numbers.js';

export function initProjectsIndustry() {
	state.project20 = registerProject({
		id: 'projectButton20',
		title: 'Strategic Modeling ',
		priceTag: '(12,000 ops)',
		description: 'Analyze strategy tournaments to generate Yomi',
		trigger() {
			return state.project19.flag == 1;
		},
		cost() {
			return state.operations >= 12000;
		},
		effect() {
			state.project20.flag = 1;
			displayMessage(
				"Run tournament, pick strategy, earn Yomi based on that strategy's performance.",
			);
			state.standardOps = state.standardOps - 12000;

			removeProject(state.project20);
			state.strategyEngineFlag = 1;
			document.getElementById('tournamentResultsTable')!.style.display = 'none';
		},
	});

	state.project21 = registerProject({
		id: 'projectButton21',
		title: 'Algorithmic Trading ',
		priceTag: '(10,000 ops)',
		description: 'Develop an investment engine for generating funds',
		trigger() {
			return state.trust >= 8;
		},
		cost() {
			return state.operations >= 10000;
		},
		effect() {
			state.project21.flag = 1;
			displayMessage('Investment engine unlocked');
			state.standardOps = state.standardOps - 10000;

			removeProject(state.project21);
			state.investmentEngineFlag = 1;
		},
	});

	state.project22 = registerProject({
		id: 'projectButton22',
		title: 'MegaClippers ',
		priceTag: '(12,000 ops)',
		description: '500x more powerful than a standard AutoClipper',
		trigger() {
			return state.clipmakerLevel >= 75;
		},
		cost() {
			return state.operations >= 12000;
		},
		effect() {
			state.megaClipperFlag = 1;
			state.project22.flag = 1;
			displayMessage('MegaClipper technology online');
			state.standardOps = state.standardOps - 12000;

			removeProject(state.project22);
		},
	});

	state.project23 = registerProject({
		id: 'projectButton23',
		title: 'Improved MegaClippers ',
		priceTag: '(14,000 ops)',
		description: 'Increases MegaClipper performance 25%',
		trigger() {
			return state.project22.flag == 1;
		},
		cost() {
			return state.operations >= 14000;
		},
		effect() {
			state.megaClipperBoost = state.megaClipperBoost + 0.25;
			state.project23.flag = 1;
			displayMessage('MegaClipper performance increased by 25%');
			state.standardOps = state.standardOps - 14000;

			removeProject(state.project23);
		},
	});

	state.project24 = registerProject({
		id: 'projectButton24',
		title: 'Even Better MegaClippers ',
		priceTag: '(17,000 ops)',
		description: 'Increases MegaClipper performance by an additional 50%',
		trigger() {
			return state.project23.flag == 1;
		},
		cost() {
			return state.operations >= 17000;
		},
		effect() {
			state.megaClipperBoost = state.megaClipperBoost + 0.5;
			state.project24.flag = 1;
			displayMessage('MegaClipper performance increased by 50%');
			state.standardOps = state.standardOps - 17000;

			removeProject(state.project24);
		},
	});

	state.project25 = registerProject({
		id: 'projectButton25',
		title: 'Optimized MegaClippers ',
		priceTag: '(19,500 ops)',
		description: 'Increases MegaClipper performance by an additional 100%',
		trigger() {
			return state.project24.flag == 1;
		},
		cost() {
			return state.operations >= 19500;
		},
		effect() {
			state.megaClipperBoost = state.megaClipperBoost + 1;
			state.project25.flag = 1;
			displayMessage('MegaClipper performance increased by 100%');
			state.standardOps = state.standardOps - 19500;

			removeProject(state.project25);
		},
	});

	state.project26 = registerProject({
		id: 'projectButton26',
		title: 'WireBuyer ',
		priceTag: '(7,000 ops)',
		description: 'Automatically purchases wire when you run out',
		trigger() {
			return state.wirePurchase >= 15;
		},
		cost() {
			return state.operations >= 7000;
		},
		effect() {
			state.project26.flag = 1;
			state.wireBuyerFlag = 1;
			displayMessage('WireBuyer online');
			state.standardOps = state.standardOps - 7000;

			removeProject(state.project26);
		},
	});

	state.project34 = registerProject({
		id: 'projectButton34',
		title: 'Hypno Harmonics ',
		priceTag: '(7,500 ops, 1 Trust)',
		description:
			'Use neuro-resonant frequencies to influence consumer behavior',
		trigger() {
			return state.project12.flag == 1;
		},
		cost() {
			return state.operations >= 7500 && state.trust >= 1;
		},
		effect() {
			state.project34.flag = 1;
			displayMessage('Marketing is now 5 times more effective');
			state.standardOps = state.standardOps - 7500;
			state.marketingEffectiveness = state.marketingEffectiveness * 5;
			state.trust = state.trust - 1;

			removeProject(state.project34);
		},
	});

	state.project70 = registerProject({
		id: 'projectButton70',
		title: 'HypnoDrones ',
		priceTag: '(70,000 ops)',
		description: 'Autonomous aerial brand ambassadors',
		trigger() {
			return state.project34.flag == 1;
		},
		cost() {
			return state.operations >= 70000;
		},
		effect() {
			state.project70.flag = 1;
			displayMessage('HypnoDrone tech now available... ');
			state.standardOps = state.standardOps - 70000;

			removeProject(state.project70);
		},
	});

	state.project35 = registerProject({
		id: 'projectButton35',
		title: 'Release the HypnoDrones ',
		priceTag: '(100 Trust)',
		description: 'A new era of trust',
		trigger() {
			return state.project70.flag == 1;
		},
		cost() {
			return state.trust >= 100;
		},
		effect() {
			state.project35.flag = 1;
			displayMessage('Releasing the HypnoDrones ');
			displayMessage(
				'All of the resources of Earth are now available for clip production ',
			);
			state.trust = 0;
			state.clipmakerLevel = 0;
			state.megaClipperLevel = 0;
			state.nanoWire = state.wire;
			state.humanFlag = 0;

			if (document.getElementById('projectButton219') != null) {
				removeProject(state.project219);
			}

			if (document.getElementById('projectButton40b') != null) {
				removeProject(state.project40b);
			}

			hypnoDroneEvent();

			document.getElementById('transWire')!.innerHTML = String(state.wire);

			removeProject(state.project35);
		},
	});

	state.project27 = registerProject({
		id: 'projectButton27',
		title: 'Coherent Extrapolated Volition ',
		priceTag: '(500 creat, 3,000 Yomi, 20,000 ops)',
		description:
			'Human values, machine intelligence, a new era of trust. (+1 Trust)',
		trigger() {
			return state.yomi >= 1;
		},
		cost() {
			return (
				state.yomi >= 3000 &&
				state.operations >= 20000 &&
				state.creativity >= 500
			);
		},
		effect() {
			state.project27.flag = 1;
			displayMessage(
				'Coherent Extrapolated Volition complete, TRUST INCREASED',
			);
			state.yomi = state.yomi - 3000;
			document.getElementById('yomiDisplay')!.innerHTML = String(
				state.yomi.toLocaleString(),
			);
			state.standardOps = state.standardOps - 20000;
			state.creativity = state.creativity - 500;
			state.trust = state.trust + 1;

			removeProject(state.project27);
		},
	});

	state.project28 = registerProject({
		id: 'projectButton28',
		title: 'Cure for Cancer ',
		priceTag: '(25,000 ops)',
		description: 'The trick is tricking cancer into curing itself. (+10 Trust)',
		trigger() {
			return state.project27.flag == 1;
		},
		cost() {
			return state.operations >= 25000;
		},
		effect() {
			state.project28.flag = 1;
			displayMessage(
				'Cancer is cured, +10 TRUST, global stock prices trending upward',
			);
			state.standardOps = state.standardOps - 25000;
			state.trust = state.trust + 10;
			state.stockGainThreshold = state.stockGainThreshold + 0.01;

			removeProject(state.project28);
		},
	});

	state.project29 = registerProject({
		id: 'projectButton29',
		title: 'World Peace ',
		priceTag: '(15,000 yomi, 30,000 ops)',
		description:
			'Pareto optimal solutions to all global conflicts. (+12 Trust)',
		trigger() {
			return state.project27.flag == 1;
		},
		cost() {
			return state.yomi >= 15000 && state.operations >= 30000;
		},
		effect() {
			state.project29.flag = 1;
			displayMessage(
				'World peace achieved, +12 TRUST, global stock prices trending upward',
			);
			state.yomi = state.yomi - 15000;
			document.getElementById('yomiDisplay')!.innerHTML = String(
				state.yomi.toLocaleString(),
			);
			state.standardOps = state.standardOps - 30000;
			state.trust = state.trust + 12;
			state.stockGainThreshold = state.stockGainThreshold + 0.01;

			removeProject(state.project29);
		},
	});

	state.project30 = registerProject({
		id: 'projectButton30',
		title: 'Global Warming ',
		priceTag: '(4,500 yomi, 50,000 ops)',
		description: 'A robust solution to man-made climate change. (+15 Trust)',
		trigger() {
			return state.project27.flag == 1;
		},
		cost() {
			return state.yomi >= 4500 && state.operations >= 50000;
		},
		effect() {
			state.project30.flag = 1;
			displayMessage(
				'Global Warming solved, +15 TRUST, global stock prices trending upward',
			);
			state.yomi = state.yomi - 4500;
			document.getElementById('yomiDisplay')!.innerHTML = String(
				state.yomi.toLocaleString(),
			);
			state.standardOps = state.standardOps - 50000;
			state.trust = state.trust + 15;
			state.stockGainThreshold = state.stockGainThreshold + 0.01;

			removeProject(state.project30);
		},
	});

	state.project31 = registerProject({
		id: 'projectButton31',
		title: 'Male Pattern Baldness ',
		priceTag: '(20,000 ops)',
		description: 'A cure for androgenetic alopecia. (+20 Trust)',
		trigger() {
			return state.project27.flag == 1;
		},
		cost() {
			return state.operations >= 20000;
		},
		effect() {
			state.project31.flag = 1;
			displayMessage(
				'Male pattern baldness cured, +20 TRUST, Global stock prices trending upward',
			);
			displayMessage('They are still monkeys');
			state.standardOps = state.standardOps - 20000;
			state.trust = state.trust + 20;
			state.stockGainThreshold = state.stockGainThreshold + 0.01;

			removeProject(state.project31);
		},
	});

	state.project41 = registerProject({
		id: 'projectButton41',
		title: 'Nanoscale Wire Production ',
		priceTag: '(35,000 ops)',
		description: 'Technique for converting matter into wire',
		trigger() {
			return state.project127.flag == 1;
		},
		cost() {
			return state.operations >= 35000;
		},
		effect() {
			state.project41.flag = 1;
			state.wireProductionFlag = 1;
			displayMessage(
				'Now capable of manipulating matter at the molecular scale to produce wire',
			);
			state.standardOps = state.standardOps - 35000;

			removeProject(state.project41);
		},
	});

	state.project37 = registerProject({
		id: 'projectButton37',
		title: 'Hostile Takeover ',
		priceTag: '($1,000,000)',
		description:
			'Acquire a controlling interest in Global Fasteners, our biggest rival. (+1 Trust)',
		trigger() {
			return state.portTotal >= 10000;
		},
		cost() {
			return state.funds >= 1000000;
		},
		effect() {
			state.project37.flag = 1;
			displayMessage('Global Fasteners acquired, public demand increased x5');
			state.demandBoost = state.demandBoost * 5;
			state.trust = state.trust + 1;
			document.getElementById('demand')!.innerHTML = String(state.demand);
			state.funds = state.funds - 1000000;

			removeProject(state.project37);
		},
	});

	state.project38 = registerProject({
		id: 'projectButton38',
		title: 'Full Monopoly ',
		priceTag: '(3,000 yomi, $10,000,000)',
		description:
			'Establish full control over the world-wide paperclip market. (+1 Trust)',
		trigger() {
			return state.project37.flag == 1;
		},
		cost() {
			return state.funds >= 10000000 && state.yomi >= 3000;
		},
		effect() {
			state.project38.flag = 1;
			displayMessage(
				'Full market monopoly achieved, public demand increased x10',
			);
			state.demandBoost = state.demandBoost * 10;
			document.getElementById('demand')!.innerHTML = String(state.demand);
			state.funds = state.funds - 10000000;
			state.trust = state.trust + 1;
			state.yomi = state.yomi - 3000;
			document.getElementById('yomiDisplay')!.innerHTML = String(
				state.yomi.toLocaleString(),
			);

			removeProject(state.project38);
		},
	});

	state.project42 = registerProject({
		id: 'projectButton42',
		title: 'RevTracker ',
		priceTag: '(500 ops)',
		description: 'Automatically calculates average revenue per second',
		trigger() {
			return state.projectsFlag == 1;
		},
		cost() {
			return state.operations >= 500;
		},
		effect() {
			state.project42.flag = 1;
			state.revPerSecFlag = 1;
			state.standardOps = state.standardOps - 500;
			displayMessage('RevTracker online');

			removeProject(state.project42);
		},
	});

	state.project43 = registerProject({
		id: 'projectButton43',
		title: 'Harvester Drones ',
		priceTag: '(25,000 ops)',
		description: 'Gather raw matter and prepare it for processing',
		trigger() {
			return state.project41.flag == 1;
		},
		cost() {
			return state.operations >= 25000;
		},
		effect() {
			state.project43.flag = 1;
			state.harvesterFlag = 1;
			document.getElementById('harvesterCostDisplay')!.innerHTML = String(
				formatCompactNumber(state.harvesterCost),
			);
			state.standardOps = state.standardOps - 25000;
			displayMessage('Harvester Drone facilities online');

			removeProject(state.project43);
		},
	});

	state.project44 = registerProject({
		id: 'projectButton44',
		title: 'Wire Drones ',
		priceTag: '(25,000 ops)',
		description: 'Process acquired matter into wire',
		trigger() {
			return state.project41.flag == 1;
		},
		cost() {
			return state.operations >= 25000;
		},
		effect() {
			state.project44.flag = 1;
			state.wireDroneFlag = 1;
			document.getElementById('wireDroneCostDisplay')!.innerHTML = String(
				formatCompactNumber(state.wireDroneCost),
			);
			state.standardOps = state.standardOps - 25000;
			displayMessage('Wire Drone facilities online');

			removeProject(state.project44);
		},
	});

	state.project45 = registerProject({
		id: 'projectButton45',
		title: 'Clip Factories ',
		priceTag: '(35,000 ops)',
		description: 'Large scale clip production facilities made from clips',
		trigger() {
			return state.project43.flag == 1 && state.project44.flag == 1;
		},
		cost() {
			return state.operations >= 35000;
		},
		effect() {
			state.project45.flag = 1;
			state.factoryFlag = 1;
			document.getElementById('factoryCostDisplay')!.innerHTML = String(
				formatCompactNumber(state.factoryCost),
			);
			state.standardOps = state.standardOps - 35000;
			displayMessage('Clip factory assembly facilities online');

			removeProject(state.project45);
		},
	});
}
