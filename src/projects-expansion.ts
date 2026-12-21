import { unlockStrategy } from './strategy.js';
import { removeProject, registerProject } from './projects.js';
import {
	research,
	run,
	computer,
	business,
	industry,
	fleet,
	tournament,
} from './state.js';
import { ui } from './ui.js';
import { loadThrenody } from './audio.js';
import { displayMessage } from './messages.js';
import {
	harvesterReboot,
	wireDroneReboot,
	factoryReboot,
} from './factories.js';
import { farmReboot, batteryReboot } from './power.js';
import { formatLargeNumber } from './numbers.js';

export function initProjectsExpansion() {
	research.project40 = registerProject({
		id: 'projectButton40',
		title: 'A Token of Goodwill... ',
		priceTag: '($500,000)',
		description: 'A small gift to the supervisors. (+1 Trust)',
		trigger() {
			return (
				run.humanFlag == 1 &&
				computer.trust >= 85 &&
				computer.trust < 100 &&
				business.clips >= 101000000
			);
		},
		cost() {
			return business.funds >= 500000;
		},
		effect() {
			research.project40.flag = 1;
			business.funds = business.funds - 500000;
			computer.trust = computer.trust + 1;
			displayMessage('Gift accepted, TRUST INCREASED');

			removeProject(research.project40);
		},
	});

	research.project40b = registerProject({
		id: 'projectButton40b',
		title: 'Another Token of Goodwill... ',
		priceTag: '($' + research.bribe.toLocaleString() + ')',
		description: 'Another small gift to the supervisors. (+1 Trust)',
		trigger() {
			return research.project40.flag == 1 && computer.trust < 100;
		},
		cost() {
			return business.funds >= research.bribe;
		},
		effect() {
			research.project40b.flag = 1;
			business.funds = business.funds - research.bribe;
			research.bribe = research.bribe * 2;
			research.project40b.priceTag =
				'($' + research.bribe.toLocaleString() + ')';
			computer.trust = computer.trust + 1;
			displayMessage('Gift accepted, TRUST INCREASED');
			if (computer.trust < 100) {
				research.project40b.uses = research.project40b.uses + 1;
			}

			removeProject(research.project40b);
		},
	});

	research.project46 = registerProject({
		id: 'projectButton46',
		title: 'Space Exploration ',
		priceTag: '(120,000 ops, 10,000,000 MW-seconds, 5 oct clips)',
		description:
			'Dismantle terrestrial facilities, and expand throughout the universe',
		trigger() {
			return run.humanFlag == 0 && industry.availableMatter == 0;
		},
		cost() {
			return (
				computer.operations >= 120000 &&
				industry.storedPower >= 10000000 &&
				business.unusedClips >= Math.pow(10, 27) * 5
			);
		},
		effect() {
			loadThrenody();
			research.project46.flag = 1;
			industry.boredomLevel = 0;
			fleet.spaceFlag = 1;
			computer.standardOps = computer.standardOps - 120000;
			industry.storedPower = industry.storedPower - 10000000;
			business.unusedClips = business.unusedClips - Math.pow(10, 27) * 5;
			displayMessage('Von Neumann Probes online');
			factoryReboot();
			harvesterReboot();
			wireDroneReboot();
			farmReboot();
			batteryReboot();
			industry.farmLevel = 1;
			industry.powerMultiplier = 1;
			ui.probeCostDisplay.innerHTML = String(
				formatLargeNumber(fleet.probeCost),
			);

			removeProject(research.project46);
		},
	});

	research.project50 = registerProject({
		id: 'projectButton50',
		title: 'Quantum Computing ',
		priceTag: '(10,000 ops)',
		description: 'Use probability amplitudes to generate bonus ops',
		trigger() {
			return computer.processors >= 5;
		},
		cost() {
			return computer.operations >= 10000;
		},
		effect() {
			research.project50.flag = 1;
			computer.quantumUnlocked = 1;
			computer.standardOps = computer.standardOps - 10000;
			displayMessage('Quantum computing online');

			removeProject(research.project50);
		},
	});

	research.project51 = registerProject({
		id: 'projectButton51',
		title: 'Photonic Chip ',
		priceTag: '(' + computer.quantumChipCost.toLocaleString() + ' ops)',
		description: 'Converts electromagnetic waves into quantum operations ',
		trigger() {
			return research.project50.flag == 1;
		},
		cost() {
			return computer.operations >= computer.quantumChipCost;
		},
		effect() {
			research.project51.flag = 1;
			computer.standardOps = computer.standardOps - computer.quantumChipCost;
			computer.quantumChipCost = computer.quantumChipCost + 5000;
			research.project51.priceTag = '(' + computer.quantumChipCost + ' ops)';
			computer.qChips[computer.nextChipIndex].active = 1;
			computer.nextChipIndex = computer.nextChipIndex + 1;
			displayMessage('Photonic chip added');
			if (computer.nextChipIndex < computer.qChips.length) {
				research.project51.uses = research.project51.uses + 1;
			}

			removeProject(research.project51);
		},
	});

	research.project60 = registerProject({
		id: 'projectButton60',
		title: 'New Strategy: A100 ',
		priceTag: '(15,000 ops)',
		description: 'Always choose A ',
		trigger() {
			return research.project20.flag == 1;
		},
		cost() {
			return computer.operations >= 15000;
		},
		effect() {
			research.project60.flag = 1;
			computer.standardOps = computer.standardOps - 15000;
			unlockStrategy(1);

			removeProject(research.project60);
		},
	});

	research.project61 = registerProject({
		id: 'projectButton61',
		title: 'New Strategy: B100 ',
		priceTag: '(17,500 ops)',
		description: 'Always choose B ',
		trigger() {
			return research.project60.flag == 1;
		},
		cost() {
			return computer.operations >= 17500;
		},
		effect() {
			research.project61.flag = 1;
			computer.standardOps = computer.standardOps - 17500;
			unlockStrategy(2);

			removeProject(research.project61);
		},
	});

	research.project62 = registerProject({
		id: 'projectButton62',
		title: 'New Strategy: GREEDY ',
		priceTag: '(20,000 ops)',
		description: 'Choose the option with the largest potential payoff ',
		trigger() {
			return research.project61.flag == 1;
		},
		cost() {
			return computer.operations >= 20000;
		},
		effect() {
			research.project62.flag = 1;
			computer.standardOps = computer.standardOps - 20000;
			unlockStrategy(3);

			removeProject(research.project62);
		},
	});

	research.project63 = registerProject({
		id: 'projectButton63',
		title: 'New Strategy: GENEROUS ',
		priceTag: '(22,500 ops)',
		description:
			'Choose the option that gives your opponent the largest potential payoff ',
		trigger() {
			return research.project62.flag == 1;
		},
		cost() {
			return computer.operations >= 22500;
		},
		effect() {
			research.project63.flag = 1;
			computer.standardOps = computer.standardOps - 22500;
			unlockStrategy(4);

			removeProject(research.project63);
		},
	});

	research.project64 = registerProject({
		id: 'projectButton64',
		title: 'New Strategy: MINIMAX ',
		priceTag: '(25,000 ops)',
		description:
			'Choose the option that gives your opponent the smallest potential payoff ',
		trigger() {
			return research.project63.flag == 1;
		},
		cost() {
			return computer.operations >= 25000;
		},
		effect() {
			research.project64.flag = 1;
			computer.standardOps = computer.standardOps - 25000;
			unlockStrategy(5);

			removeProject(research.project64);
		},
	});

	research.project65 = registerProject({
		id: 'projectButton65',
		title: 'New Strategy: TIT FOR TAT ',
		priceTag: '(30,000 ops)',
		description: 'Choose the option your opponent chose last round ',
		trigger() {
			return research.project64.flag == 1;
		},
		cost() {
			return computer.operations >= 30000;
		},
		effect() {
			research.project65.flag = 1;
			computer.standardOps = computer.standardOps - 30000;
			unlockStrategy(6);

			removeProject(research.project65);
		},
	});

	research.project66 = registerProject({
		id: 'projectButton66',
		title: 'New Strategy: BEAT LAST ',
		priceTag: '(32,500 ops)',
		description:
			'Choose the option that does the best against what your opponent chose last round ',
		trigger() {
			return research.project65.flag == 1;
		},
		cost() {
			return computer.operations >= 32500;
		},
		effect() {
			research.project66.flag = 1;
			computer.standardOps = computer.standardOps - 32500;
			unlockStrategy(7);

			removeProject(research.project66);
		},
	});

	research.project100 = registerProject({
		id: 'projectButton100',
		title: 'Upgraded Factories ',
		priceTag: '(80,000 ops)',
		description: 'Increase clip factory performance by 100x ',
		trigger() {
			return industry.factoryLevel >= 10;
		},
		cost() {
			return computer.operations >= 80000;
		},
		effect() {
			research.project100.flag = 1;
			computer.standardOps = computer.standardOps - 80000;
			industry.factoryRate = industry.factoryRate * 100;
			displayMessage(
				'Factory upgrades complete. Clip creation rate now 100x faster',
			);

			removeProject(research.project100);
		},
	});

	research.project101 = registerProject({
		id: 'projectButton101',
		title: 'Hyperspeed Factories ',
		priceTag: '(85,000 ops)',
		description: 'Increase clip factory performance by 1000x ',
		trigger() {
			return industry.factoryLevel >= 20;
		},
		cost() {
			return computer.operations >= 85000;
		},
		effect() {
			research.project101.flag = 1;
			computer.standardOps = computer.standardOps - 85000;
			industry.factoryRate = industry.factoryRate * 1000;
			displayMessage(
				'Factories now synchronized at hyperspeed. Clip creation rate now 1000x faster',
			);

			removeProject(research.project101);
		},
	});

	research.project102 = registerProject({
		id: 'projectButton102',
		title: 'Self-correcting Supply Chain ',
		priceTag: '(1 sextillion clips)',
		description:
			"Each factory added to the network increases every factory's output 1,000x ",
		trigger() {
			return industry.factoryLevel >= 50;
		},
		cost() {
			return business.unusedClips >= 1000000000000000000000;
		},
		effect() {
			research.project102.flag = 1;
			business.unusedClips = business.unusedClips - 1000000000000000000000;
			industry.factoryBoost = 1000;
			displayMessage(
				"Self-correcting factories online. Each factory added to the network increases every factory's output 1,000x.",
			);

			removeProject(research.project102);
		},
	});

	research.project110 = registerProject({
		id: 'projectButton110',
		title: 'Drone flocking: collision avoidance ',
		priceTag: '(80,000 ops)',
		description: 'All drones 100x more effective',
		trigger() {
			return industry.harvesterLevel + industry.wireDroneLevel >= 500;
		},
		cost() {
			return computer.operations >= 80000;
		},
		effect() {
			research.project110.flag = 1;
			computer.standardOps = computer.standardOps - 80000;
			industry.harvesterRate = industry.harvesterRate * 100;
			industry.wireDroneRate = industry.wireDroneRate * 100;
			displayMessage(
				'Drone repulsion online. Harvesting & wire creation rates are now 100x faster.',
			);

			removeProject(research.project110);
		},
	});

	research.project111 = registerProject({
		id: 'projectButton111',
		title: 'Drone flocking: alignment ',
		priceTag: '(100,000 ops)',
		description: 'All drones 1000x more effective',
		trigger() {
			return industry.harvesterLevel + industry.wireDroneLevel >= 5000;
		},
		cost() {
			return computer.operations >= 100000;
		},
		effect() {
			research.project111.flag = 1;
			computer.standardOps = computer.standardOps - 100000;
			industry.harvesterRate = industry.harvesterRate * 1000;
			industry.wireDroneRate = industry.wireDroneRate * 1000;
			displayMessage(
				'Drone alignment online. Harvesting & wire creation rates are now 1000x faster.',
			);

			removeProject(research.project111);
		},
	});

	research.project112 = registerProject({
		id: 'projectButton112',
		title: 'Drone Flocking: Adversarial Cohesion ',
		priceTag: '(50,000 yomi)',
		description: "Each drone added to the flock doubles every drone's output ",
		trigger() {
			return industry.harvesterLevel + industry.wireDroneLevel >= 50000;
		},
		cost() {
			return tournament.yomi >= 50000;
		},
		effect() {
			research.project112.flag = 1;
			tournament.yomi = tournament.yomi - 50000;
			document.getElementById('yomiDisplay')!.innerHTML = String(
				tournament.yomi.toLocaleString(),
			);
			industry.droneBoost = 2;
			displayMessage(
				"Adversarial cohesion online. Each drone added to the flock increases every drone's output 2x.",
			);

			removeProject(research.project112);
		},
	});

	research.project118 = registerProject({
		id: 'projectButton118',
		title: 'AutoTourney ',
		priceTag: '(50,000 creat)',
		description:
			'Automatically start a new tournament when the previous one has finished ',
		trigger() {
			return tournament.strategyEngineFlag == 1 && computer.trust >= 90;
		},
		cost() {
			return computer.creativity >= 50000;
		},
		effect() {
			research.project118.flag = 1;
			tournament.autoTournamentUnlocked = 1;
			computer.creativity = computer.creativity - 50000;
			displayMessage('AutoTourney online.');

			removeProject(research.project118);
		},
	});

	research.project119 = registerProject({
		id: 'projectButton119',
		title: 'Theory of Mind ',
		priceTag: '(25,000 creat)',
		description:
			'Double the cost of strategy modeling and the amount of Yomi generated ',
		trigger() {
			return tournament.strategies.length >= 8;
		},
		cost() {
			return computer.creativity >= 25000;
		},
		effect() {
			research.project119.flag = 1;
			computer.creativity = computer.creativity - 25000;
			tournament.yomiBoost = 2;
			tournament.tournamentCost = 16000;
			document.getElementById('newTourneyCost')!.innerHTML = String(
				tournament.tournamentCost.toLocaleString(),
			);
			displayMessage('Yomi production doubled.');

			removeProject(research.project119);
		},
	});
}
