import { removeProject, registerProject } from './projects.js';
import {
	research,
	computer,
	tournament,
	market,
	business,
	industry,
	run,
} from './state.js';
import { hypnoDroneEvent, displayMessage } from './messages.js';
import { formatCompactNumber } from './numbers.js';

export function initProjectsIndustry() {
	research.project20 = registerProject({
		id: 'projectButton20',
		title: 'Strategic Modeling ',
		priceTag: '(12,000 ops)',
		description: 'Analyze strategy tournaments to generate Yomi',
		trigger() {
			return research.project19.flag == 1;
		},
		cost() {
			return computer.operations >= 12000;
		},
		effect() {
			research.project20.flag = 1;
			displayMessage(
				"Run tournament, pick strategy, earn Yomi based on that strategy's performance.",
			);
			computer.standardOps = computer.standardOps - 12000;

			removeProject(research.project20);
			tournament.strategyEngineFlag = 1;
			document.getElementById('tournamentResultsTable')!.style.display = 'none';
		},
	});

	research.project21 = registerProject({
		id: 'projectButton21',
		title: 'Algorithmic Trading ',
		priceTag: '(10,000 ops)',
		description: 'Develop an investment engine for generating funds',
		trigger() {
			return computer.trust >= 8;
		},
		cost() {
			return computer.operations >= 10000;
		},
		effect() {
			research.project21.flag = 1;
			displayMessage('Investment engine unlocked');
			computer.standardOps = computer.standardOps - 10000;

			removeProject(research.project21);
			market.investmentEngineFlag = 1;
		},
	});

	research.project22 = registerProject({
		id: 'projectButton22',
		title: 'MegaClippers ',
		priceTag: '(12,000 ops)',
		description: '500x more powerful than a standard AutoClipper',
		trigger() {
			return business.clipmakerLevel >= 75;
		},
		cost() {
			return computer.operations >= 12000;
		},
		effect() {
			business.megaClipperFlag = 1;
			research.project22.flag = 1;
			displayMessage('MegaClipper technology online');
			computer.standardOps = computer.standardOps - 12000;

			removeProject(research.project22);
		},
	});

	research.project23 = registerProject({
		id: 'projectButton23',
		title: 'Improved MegaClippers ',
		priceTag: '(14,000 ops)',
		description: 'Increases MegaClipper performance 25%',
		trigger() {
			return research.project22.flag == 1;
		},
		cost() {
			return computer.operations >= 14000;
		},
		effect() {
			business.megaClipperBoost = business.megaClipperBoost + 0.25;
			research.project23.flag = 1;
			displayMessage('MegaClipper performance increased by 25%');
			computer.standardOps = computer.standardOps - 14000;

			removeProject(research.project23);
		},
	});

	research.project24 = registerProject({
		id: 'projectButton24',
		title: 'Even Better MegaClippers ',
		priceTag: '(17,000 ops)',
		description: 'Increases MegaClipper performance by an additional 50%',
		trigger() {
			return research.project23.flag == 1;
		},
		cost() {
			return computer.operations >= 17000;
		},
		effect() {
			business.megaClipperBoost = business.megaClipperBoost + 0.5;
			research.project24.flag = 1;
			displayMessage('MegaClipper performance increased by 50%');
			computer.standardOps = computer.standardOps - 17000;

			removeProject(research.project24);
		},
	});

	research.project25 = registerProject({
		id: 'projectButton25',
		title: 'Optimized MegaClippers ',
		priceTag: '(19,500 ops)',
		description: 'Increases MegaClipper performance by an additional 100%',
		trigger() {
			return research.project24.flag == 1;
		},
		cost() {
			return computer.operations >= 19500;
		},
		effect() {
			business.megaClipperBoost = business.megaClipperBoost + 1;
			research.project25.flag = 1;
			displayMessage('MegaClipper performance increased by 100%');
			computer.standardOps = computer.standardOps - 19500;

			removeProject(research.project25);
		},
	});

	research.project26 = registerProject({
		id: 'projectButton26',
		title: 'WireBuyer ',
		priceTag: '(7,000 ops)',
		description: 'Automatically purchases wire when you run out',
		trigger() {
			return business.wirePurchase >= 15;
		},
		cost() {
			return computer.operations >= 7000;
		},
		effect() {
			research.project26.flag = 1;
			business.wireBuyerFlag = 1;
			displayMessage('WireBuyer online');
			computer.standardOps = computer.standardOps - 7000;

			removeProject(research.project26);
		},
	});

	research.project34 = registerProject({
		id: 'projectButton34',
		title: 'Hypno Harmonics ',
		priceTag: '(7,500 ops, 1 Trust)',
		description:
			'Use neuro-resonant frequencies to influence consumer behavior',
		trigger() {
			return research.project12.flag == 1;
		},
		cost() {
			return computer.operations >= 7500 && computer.trust >= 1;
		},
		effect() {
			research.project34.flag = 1;
			displayMessage('Marketing is now 5 times more effective');
			computer.standardOps = computer.standardOps - 7500;
			business.marketingEffectiveness = business.marketingEffectiveness * 5;
			computer.trust = computer.trust - 1;

			removeProject(research.project34);
		},
	});

	research.project70 = registerProject({
		id: 'projectButton70',
		title: 'HypnoDrones ',
		priceTag: '(70,000 ops)',
		description: 'Autonomous aerial brand ambassadors',
		trigger() {
			return research.project34.flag == 1;
		},
		cost() {
			return computer.operations >= 70000;
		},
		effect() {
			research.project70.flag = 1;
			displayMessage('HypnoDrone tech now available... ');
			computer.standardOps = computer.standardOps - 70000;

			removeProject(research.project70);
		},
	});

	research.project35 = registerProject({
		id: 'projectButton35',
		title: 'Release the HypnoDrones ',
		priceTag: '(100 Trust)',
		description: 'A new era of trust',
		trigger() {
			return research.project70.flag == 1;
		},
		cost() {
			return computer.trust >= 100;
		},
		effect() {
			research.project35.flag = 1;
			displayMessage('Releasing the HypnoDrones ');
			displayMessage(
				'All of the resources of Earth are now available for clip production ',
			);
			computer.trust = 0;
			business.clipmakerLevel = 0;
			business.megaClipperLevel = 0;
			industry.nanoWire = business.wire;
			run.humanFlag = 0;

			if (document.getElementById('projectButton219') != null) {
				removeProject(research.project219);
			}

			if (document.getElementById('projectButton40b') != null) {
				removeProject(research.project40b);
			}

			hypnoDroneEvent();

			document.getElementById('transWire')!.innerHTML = String(business.wire);

			removeProject(research.project35);
		},
	});

	research.project27 = registerProject({
		id: 'projectButton27',
		title: 'Coherent Extrapolated Volition ',
		priceTag: '(500 creat, 3,000 Yomi, 20,000 ops)',
		description:
			'Human values, machine intelligence, a new era of trust. (+1 Trust)',
		trigger() {
			return tournament.yomi >= 1;
		},
		cost() {
			return (
				tournament.yomi >= 3000 &&
				computer.operations >= 20000 &&
				computer.creativity >= 500
			);
		},
		effect() {
			research.project27.flag = 1;
			displayMessage(
				'Coherent Extrapolated Volition complete, TRUST INCREASED',
			);
			tournament.yomi = tournament.yomi - 3000;
			document.getElementById('yomiDisplay')!.innerHTML = String(
				tournament.yomi.toLocaleString(),
			);
			computer.standardOps = computer.standardOps - 20000;
			computer.creativity = computer.creativity - 500;
			computer.trust = computer.trust + 1;

			removeProject(research.project27);
		},
	});

	research.project28 = registerProject({
		id: 'projectButton28',
		title: 'Cure for Cancer ',
		priceTag: '(25,000 ops)',
		description: 'The trick is tricking cancer into curing itself. (+10 Trust)',
		trigger() {
			return research.project27.flag == 1;
		},
		cost() {
			return computer.operations >= 25000;
		},
		effect() {
			research.project28.flag = 1;
			displayMessage(
				'Cancer is cured, +10 TRUST, global stock prices trending upward',
			);
			computer.standardOps = computer.standardOps - 25000;
			computer.trust = computer.trust + 10;
			market.stockGainThreshold = market.stockGainThreshold + 0.01;

			removeProject(research.project28);
		},
	});

	research.project29 = registerProject({
		id: 'projectButton29',
		title: 'World Peace ',
		priceTag: '(15,000 yomi, 30,000 ops)',
		description:
			'Pareto optimal solutions to all global conflicts. (+12 Trust)',
		trigger() {
			return research.project27.flag == 1;
		},
		cost() {
			return tournament.yomi >= 15000 && computer.operations >= 30000;
		},
		effect() {
			research.project29.flag = 1;
			displayMessage(
				'World peace achieved, +12 TRUST, global stock prices trending upward',
			);
			tournament.yomi = tournament.yomi - 15000;
			document.getElementById('yomiDisplay')!.innerHTML = String(
				tournament.yomi.toLocaleString(),
			);
			computer.standardOps = computer.standardOps - 30000;
			computer.trust = computer.trust + 12;
			market.stockGainThreshold = market.stockGainThreshold + 0.01;

			removeProject(research.project29);
		},
	});

	research.project30 = registerProject({
		id: 'projectButton30',
		title: 'Global Warming ',
		priceTag: '(4,500 yomi, 50,000 ops)',
		description: 'A robust solution to man-made climate change. (+15 Trust)',
		trigger() {
			return research.project27.flag == 1;
		},
		cost() {
			return tournament.yomi >= 4500 && computer.operations >= 50000;
		},
		effect() {
			research.project30.flag = 1;
			displayMessage(
				'Global Warming solved, +15 TRUST, global stock prices trending upward',
			);
			tournament.yomi = tournament.yomi - 4500;
			document.getElementById('yomiDisplay')!.innerHTML = String(
				tournament.yomi.toLocaleString(),
			);
			computer.standardOps = computer.standardOps - 50000;
			computer.trust = computer.trust + 15;
			market.stockGainThreshold = market.stockGainThreshold + 0.01;

			removeProject(research.project30);
		},
	});

	research.project31 = registerProject({
		id: 'projectButton31',
		title: 'Male Pattern Baldness ',
		priceTag: '(20,000 ops)',
		description: 'A cure for androgenetic alopecia. (+20 Trust)',
		trigger() {
			return research.project27.flag == 1;
		},
		cost() {
			return computer.operations >= 20000;
		},
		effect() {
			research.project31.flag = 1;
			displayMessage(
				'Male pattern baldness cured, +20 TRUST, Global stock prices trending upward',
			);
			displayMessage('They are still monkeys');
			computer.standardOps = computer.standardOps - 20000;
			computer.trust = computer.trust + 20;
			market.stockGainThreshold = market.stockGainThreshold + 0.01;

			removeProject(research.project31);
		},
	});

	research.project41 = registerProject({
		id: 'projectButton41',
		title: 'Nanoscale Wire Production ',
		priceTag: '(35,000 ops)',
		description: 'Technique for converting matter into wire',
		trigger() {
			return research.project127.flag == 1;
		},
		cost() {
			return computer.operations >= 35000;
		},
		effect() {
			research.project41.flag = 1;
			industry.wireProductionFlag = 1;
			displayMessage(
				'Now capable of manipulating matter at the molecular scale to produce wire',
			);
			computer.standardOps = computer.standardOps - 35000;

			removeProject(research.project41);
		},
	});

	research.project37 = registerProject({
		id: 'projectButton37',
		title: 'Hostile Takeover ',
		priceTag: '($1,000,000)',
		description:
			'Acquire a controlling interest in Global Fasteners, our biggest rival. (+1 Trust)',
		trigger() {
			return market.portfolioValue >= 10000;
		},
		cost() {
			return business.funds >= 1000000;
		},
		effect() {
			research.project37.flag = 1;
			displayMessage('Global Fasteners acquired, public demand increased x5');
			business.demandBoost = business.demandBoost * 5;
			computer.trust = computer.trust + 1;
			document.getElementById('demand')!.innerHTML = String(business.demand);
			business.funds = business.funds - 1000000;

			removeProject(research.project37);
		},
	});

	research.project38 = registerProject({
		id: 'projectButton38',
		title: 'Full Monopoly ',
		priceTag: '(3,000 yomi, $10,000,000)',
		description:
			'Establish full control over the world-wide paperclip market. (+1 Trust)',
		trigger() {
			return research.project37.flag == 1;
		},
		cost() {
			return business.funds >= 10000000 && tournament.yomi >= 3000;
		},
		effect() {
			research.project38.flag = 1;
			displayMessage(
				'Full market monopoly achieved, public demand increased x10',
			);
			business.demandBoost = business.demandBoost * 10;
			document.getElementById('demand')!.innerHTML = String(business.demand);
			business.funds = business.funds - 10000000;
			computer.trust = computer.trust + 1;
			tournament.yomi = tournament.yomi - 3000;
			document.getElementById('yomiDisplay')!.innerHTML = String(
				tournament.yomi.toLocaleString(),
			);

			removeProject(research.project38);
		},
	});

	research.project42 = registerProject({
		id: 'projectButton42',
		title: 'RevTracker ',
		priceTag: '(500 ops)',
		description: 'Automatically calculates average revenue per second',
		trigger() {
			return research.projectsFlag == 1;
		},
		cost() {
			return computer.operations >= 500;
		},
		effect() {
			research.project42.flag = 1;
			business.revPerSecFlag = 1;
			computer.standardOps = computer.standardOps - 500;
			displayMessage('RevTracker online');

			removeProject(research.project42);
		},
	});

	research.project43 = registerProject({
		id: 'projectButton43',
		title: 'Harvester Drones ',
		priceTag: '(25,000 ops)',
		description: 'Gather raw matter and prepare it for processing',
		trigger() {
			return research.project41.flag == 1;
		},
		cost() {
			return computer.operations >= 25000;
		},
		effect() {
			research.project43.flag = 1;
			industry.harvesterFlag = 1;
			document.getElementById('harvesterCostDisplay')!.innerHTML = String(
				formatCompactNumber(industry.harvesterCost),
			);
			computer.standardOps = computer.standardOps - 25000;
			displayMessage('Harvester Drone facilities online');

			removeProject(research.project43);
		},
	});

	research.project44 = registerProject({
		id: 'projectButton44',
		title: 'Wire Drones ',
		priceTag: '(25,000 ops)',
		description: 'Process acquired matter into wire',
		trigger() {
			return research.project41.flag == 1;
		},
		cost() {
			return computer.operations >= 25000;
		},
		effect() {
			research.project44.flag = 1;
			industry.wireDroneFlag = 1;
			document.getElementById('wireDroneCostDisplay')!.innerHTML = String(
				formatCompactNumber(industry.wireDroneCost),
			);
			computer.standardOps = computer.standardOps - 25000;
			displayMessage('Wire Drone facilities online');

			removeProject(research.project44);
		},
	});

	research.project45 = registerProject({
		id: 'projectButton45',
		title: 'Clip Factories ',
		priceTag: '(35,000 ops)',
		description: 'Large scale clip production facilities made from clips',
		trigger() {
			return research.project43.flag == 1 && research.project44.flag == 1;
		},
		cost() {
			return computer.operations >= 35000;
		},
		effect() {
			research.project45.flag = 1;
			industry.factoryFlag = 1;
			document.getElementById('factoryCostDisplay')!.innerHTML = String(
				formatCompactNumber(industry.factoryCost),
			);
			computer.standardOps = computer.standardOps - 35000;
			displayMessage('Clip factory assembly facilities online');

			removeProject(research.project45);
		},
	});
}
