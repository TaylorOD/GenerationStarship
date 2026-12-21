import { ui } from './ui.js';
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
	research.project20 = registerProject('project20', {
		trigger() {
			return research.project19.flag == 1;
		},
		effect() {
			research.project20.flag = 1;
			displayMessage(
				"Run tournament, pick strategy, earn Yomi based on that strategy's performance.",
			);

			removeProject(research.project20);
			tournament.strategyEngineFlag = 1;
			tournament.showingResults = false;
			ui.tournamentResultsTable.style.display = 'none';
		},
	});

	research.project21 = registerProject('project21', {
		trigger() {
			return computer.trust >= 8;
		},
		effect() {
			research.project21.flag = 1;
			displayMessage('Investment engine unlocked');

			removeProject(research.project21);
			market.investmentEngineFlag = 1;
		},
	});

	research.project22 = registerProject('project22', {
		trigger() {
			return business.clipmakerLevel >= 75;
		},
		effect() {
			business.megaClipperFlag = 1;
			research.project22.flag = 1;
			displayMessage('MegaClipper technology online');

			removeProject(research.project22);
		},
	});

	research.project23 = registerProject('project23', {
		trigger() {
			return research.project22.flag == 1;
		},
		effect() {
			business.megaClipperBoost = business.megaClipperBoost + 0.25;
			research.project23.flag = 1;
			displayMessage('MegaClipper performance increased by 25%');

			removeProject(research.project23);
		},
	});

	research.project24 = registerProject('project24', {
		trigger() {
			return research.project23.flag == 1;
		},
		effect() {
			business.megaClipperBoost = business.megaClipperBoost + 0.5;
			research.project24.flag = 1;
			displayMessage('MegaClipper performance increased by 50%');

			removeProject(research.project24);
		},
	});

	research.project25 = registerProject('project25', {
		trigger() {
			return research.project24.flag == 1;
		},
		effect() {
			business.megaClipperBoost = business.megaClipperBoost + 1;
			research.project25.flag = 1;
			displayMessage('MegaClipper performance increased by 100%');

			removeProject(research.project25);
		},
	});

	research.project26 = registerProject('project26', {
		trigger() {
			return business.wirePurchase >= 15;
		},
		effect() {
			business.wireBuyerFlag = 1;
			displayMessage('WireBuyer online');
		},
	});

	research.project34 = registerProject('project34', {
		cost() {
			return computer.operations >= 7500 && computer.trust >= 1;
		},
		trigger() {
			return research.project12.flag == 1;
		},
		effect() {
			displayMessage('Marketing is now 5 times more effective');
			computer.standardOps = computer.standardOps - 7500;
			business.marketingEffectiveness = business.marketingEffectiveness * 5;
			computer.trust = computer.trust - 1;
		},
	});

	research.project70 = registerProject('project70', {
		trigger() {
			return research.project34.flag == 1;
		},
		effect() {
			displayMessage('HypnoDrone tech now available... ');
		},
	});

	research.project35 = registerProject('project35', {
		cost() {
			return computer.trust >= 100;
		},
		trigger() {
			return research.project70.flag == 1;
		},
		effect() {
			displayMessage('Releasing the HypnoDrones ');
			displayMessage(
				'All of the resources of Earth are now available for clip production ',
			);
			computer.trust = 0;
			business.clipmakerLevel = 0;
			business.megaClipperLevel = 0;
			industry.nanoWire = business.wire;
			run.humanFlag = 0;

			if (research.activeProjects.includes(research.project219)) {
				removeProject(research.project219);
			}

			if (research.activeProjects.includes(research.project40b)) {
				removeProject(research.project40b);
			}

			hypnoDroneEvent();

			ui.transWire.textContent = String(business.wire);
		},
	});

	research.project27 = registerProject('project27', {
		cost() {
			return (
				tournament.yomi >= 3000 &&
				computer.operations >= 20000 &&
				computer.creativity >= 500
			);
		},
		trigger() {
			return tournament.yomi >= 1;
		},
		effect() {
			displayMessage(
				'Coherent Extrapolated Volition complete, TRUST INCREASED',
			);
			tournament.yomi = tournament.yomi - 3000;
			ui.yomiDisplay.textContent = String(tournament.yomi.toLocaleString());
			computer.standardOps = computer.standardOps - 20000;
			computer.creativity = computer.creativity - 500;
			computer.trust = computer.trust + 1;
		},
	});

	research.project28 = registerProject('project28', {
		trigger() {
			return research.project27.flag == 1;
		},
		effect() {
			displayMessage(
				'Cancer is cured, +10 TRUST, global stock prices trending upward',
			);

			computer.trust = computer.trust + 10;
			market.stockGainThreshold = market.stockGainThreshold + 0.01;
		},
	});

	research.project29 = registerProject('project29', {
		cost() {
			return tournament.yomi >= 15000 && computer.operations >= 30000;
		},
		trigger() {
			return research.project27.flag == 1;
		},
		effect() {
			displayMessage(
				'World peace achieved, +12 TRUST, global stock prices trending upward',
			);
			tournament.yomi = tournament.yomi - 15000;
			ui.yomiDisplay.textContent = String(tournament.yomi.toLocaleString());
			computer.standardOps = computer.standardOps - 30000;
			computer.trust = computer.trust + 12;
			market.stockGainThreshold = market.stockGainThreshold + 0.01;
		},
	});

	research.project30 = registerProject('project30', {
		cost() {
			return tournament.yomi >= 4500 && computer.operations >= 50000;
		},
		trigger() {
			return research.project27.flag == 1;
		},
		effect() {
			displayMessage(
				'Global Warming solved, +15 TRUST, global stock prices trending upward',
			);
			tournament.yomi = tournament.yomi - 4500;
			ui.yomiDisplay.textContent = String(tournament.yomi.toLocaleString());
			computer.standardOps = computer.standardOps - 50000;
			computer.trust = computer.trust + 15;
			market.stockGainThreshold = market.stockGainThreshold + 0.01;
		},
	});

	research.project31 = registerProject('project31', {
		trigger() {
			return research.project27.flag == 1;
		},
		effect() {
			displayMessage(
				'Male pattern baldness cured, +20 TRUST, Global stock prices trending upward',
			);
			displayMessage('They are still monkeys');

			computer.trust = computer.trust + 20;
			market.stockGainThreshold = market.stockGainThreshold + 0.01;
		},
	});

	research.project41 = registerProject('project41', {
		trigger() {
			return research.project127.flag == 1;
		},
		effect() {
			industry.wireProductionFlag = 1;
			displayMessage(
				'Now capable of manipulating matter at the molecular scale to produce wire',
			);
		},
	});

	research.project37 = registerProject('project37', {
		cost() {
			return business.funds >= 1000000;
		},
		trigger() {
			return market.portfolioValue >= 10000;
		},
		effect() {
			displayMessage('Global Fasteners acquired, public demand increased x5');
			business.demandBoost = business.demandBoost * 5;
			computer.trust = computer.trust + 1;
			ui.demand.textContent = String(business.demand);
			business.funds = business.funds - 1000000;
		},
	});

	research.project38 = registerProject('project38', {
		cost() {
			return business.funds >= 10000000 && tournament.yomi >= 3000;
		},
		trigger() {
			return research.project37.flag == 1;
		},
		effect() {
			displayMessage(
				'Full market monopoly achieved, public demand increased x10',
			);
			business.demandBoost = business.demandBoost * 10;
			ui.demand.textContent = String(business.demand);
			business.funds = business.funds - 10000000;
			computer.trust = computer.trust + 1;
			tournament.yomi = tournament.yomi - 3000;
			ui.yomiDisplay.textContent = String(tournament.yomi.toLocaleString());
		},
	});

	research.project42 = registerProject('project42', {
		trigger() {
			return research.projectsFlag == 1;
		},
		effect() {
			business.revenuePerSecondUnlocked = 1;

			displayMessage('RevTracker online');
		},
	});

	research.project43 = registerProject('project43', {
		trigger() {
			return research.project41.flag == 1;
		},
		effect() {
			industry.harvesterFlag = 1;
			ui.harvesterCostDisplay.textContent = String(
				formatCompactNumber(industry.harvesterCost),
			);

			displayMessage('Harvester Drone facilities online');
		},
	});

	research.project44 = registerProject('project44', {
		trigger() {
			return research.project41.flag == 1;
		},
		effect() {
			industry.wireDroneFlag = 1;
			ui.wireDroneCostDisplay.textContent = String(
				formatCompactNumber(industry.wireDroneCost),
			);

			displayMessage('Wire Drone facilities online');
		},
	});

	research.project45 = registerProject('project45', {
		trigger() {
			return research.project43.flag == 1 && research.project44.flag == 1;
		},
		effect() {
			industry.factoryFlag = 1;
			ui.factoryCostDisplay.textContent = String(
				formatCompactNumber(industry.factoryCost),
			);

			displayMessage('Clip factory assembly facilities online');
		},
	});
}
