import { unlockStrategy } from './strategy.js';
import { removeProject, registerProject } from './projects.js';
import { state } from './state.js';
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
	state.project40 = registerProject({
		id: 'projectButton40',
		title: 'A Token of Goodwill... ',
		priceTag: '($500,000)',
		description: 'A small gift to the supervisors. (+1 Trust)',
		trigger() {
			return (
				state.humanFlag == 1 &&
				state.trust >= 85 &&
				state.trust < 100 &&
				state.clips >= 101000000
			);
		},
		cost() {
			return state.funds >= 500000;
		},
		effect() {
			state.project40.flag = 1;
			state.funds = state.funds - 500000;
			state.trust = state.trust + 1;
			displayMessage('Gift accepted, TRUST INCREASED');

			removeProject(state.project40);
		},
	});

	state.project40b = registerProject({
		id: 'projectButton40b',
		title: 'Another Token of Goodwill... ',
		priceTag: '($' + state.bribe.toLocaleString() + ')',
		description: 'Another small gift to the supervisors. (+1 Trust)',
		trigger() {
			return state.project40.flag == 1 && state.trust < 100;
		},
		cost() {
			return state.funds >= state.bribe;
		},
		effect() {
			state.project40b.flag = 1;
			state.funds = state.funds - state.bribe;
			state.bribe = state.bribe * 2;
			state.project40b.priceTag = '($' + state.bribe.toLocaleString() + ')';
			state.trust = state.trust + 1;
			displayMessage('Gift accepted, TRUST INCREASED');
			if (state.trust < 100) {
				state.project40b.uses = state.project40b.uses + 1;
			}

			removeProject(state.project40b);
		},
	});

	state.project46 = registerProject({
		id: 'projectButton46',
		title: 'Space Exploration ',
		priceTag: '(120,000 ops, 10,000,000 MW-seconds, 5 oct clips)',
		description:
			'Dismantle terrestrial facilities, and expand throughout the universe',
		trigger() {
			return state.humanFlag == 0 && state.availableMatter == 0;
		},
		cost() {
			return (
				state.operations >= 120000 &&
				state.storedPower >= 10000000 &&
				state.unusedClips >= Math.pow(10, 27) * 5
			);
		},
		effect() {
			loadThrenody();
			state.project46.flag = 1;
			state.boredomLevel = 0;
			state.spaceFlag = 1;
			state.standardOps = state.standardOps - 120000;
			state.storedPower = state.storedPower - 10000000;
			state.unusedClips = state.unusedClips - Math.pow(10, 27) * 5;
			displayMessage('Von Neumann Probes online');
			factoryReboot();
			harvesterReboot();
			wireDroneReboot();
			farmReboot();
			batteryReboot();
			state.farmLevel = 1;
			state.powMod = 1;
			ui.probeCostDisplay.innerHTML = String(
				formatLargeNumber(state.probeCost),
			);

			removeProject(state.project46);
		},
	});

	state.project50 = registerProject({
		id: 'projectButton50',
		title: 'Quantum Computing ',
		priceTag: '(10,000 ops)',
		description: 'Use probability amplitudes to generate bonus ops',
		trigger() {
			return state.processors >= 5;
		},
		cost() {
			return state.operations >= 10000;
		},
		effect() {
			state.project50.flag = 1;
			state.qFlag = 1;
			state.standardOps = state.standardOps - 10000;
			displayMessage('Quantum computing online');

			removeProject(state.project50);
		},
	});

	state.project51 = registerProject({
		id: 'projectButton51',
		title: 'Photonic Chip ',
		priceTag: '(' + state.qChipCost.toLocaleString() + ' ops)',
		description: 'Converts electromagnetic waves into quantum operations ',
		trigger() {
			return state.project50.flag == 1;
		},
		cost() {
			return state.operations >= state.qChipCost;
		},
		effect() {
			state.project51.flag = 1;
			state.standardOps = state.standardOps - state.qChipCost;
			state.qChipCost = state.qChipCost + 5000;
			state.project51.priceTag = '(' + state.qChipCost + ' ops)';
			state.qChips[state.nextQchip].active = 1;
			state.nextQchip = state.nextQchip + 1;
			displayMessage('Photonic chip added');
			if (state.nextQchip < state.qChips.length) {
				state.project51.uses = state.project51.uses + 1;
			}

			removeProject(state.project51);
		},
	});

	state.project60 = registerProject({
		id: 'projectButton60',
		title: 'New Strategy: A100 ',
		priceTag: '(15,000 ops)',
		description: 'Always choose A ',
		trigger() {
			return state.project20.flag == 1;
		},
		cost() {
			return state.operations >= 15000;
		},
		effect() {
			state.project60.flag = 1;
			state.standardOps = state.standardOps - 15000;
			unlockStrategy(1);

			removeProject(state.project60);
		},
	});

	state.project61 = registerProject({
		id: 'projectButton61',
		title: 'New Strategy: B100 ',
		priceTag: '(17,500 ops)',
		description: 'Always choose B ',
		trigger() {
			return state.project60.flag == 1;
		},
		cost() {
			return state.operations >= 17500;
		},
		effect() {
			state.project61.flag = 1;
			state.standardOps = state.standardOps - 17500;
			unlockStrategy(2);

			removeProject(state.project61);
		},
	});

	state.project62 = registerProject({
		id: 'projectButton62',
		title: 'New Strategy: GREEDY ',
		priceTag: '(20,000 ops)',
		description: 'Choose the option with the largest potential payoff ',
		trigger() {
			return state.project61.flag == 1;
		},
		cost() {
			return state.operations >= 20000;
		},
		effect() {
			state.project62.flag = 1;
			state.standardOps = state.standardOps - 20000;
			unlockStrategy(3);

			removeProject(state.project62);
		},
	});

	state.project63 = registerProject({
		id: 'projectButton63',
		title: 'New Strategy: GENEROUS ',
		priceTag: '(22,500 ops)',
		description:
			'Choose the option that gives your opponent the largest potential payoff ',
		trigger() {
			return state.project62.flag == 1;
		},
		cost() {
			return state.operations >= 22500;
		},
		effect() {
			state.project63.flag = 1;
			state.standardOps = state.standardOps - 22500;
			unlockStrategy(4);

			removeProject(state.project63);
		},
	});

	state.project64 = registerProject({
		id: 'projectButton64',
		title: 'New Strategy: MINIMAX ',
		priceTag: '(25,000 ops)',
		description:
			'Choose the option that gives your opponent the smallest potential payoff ',
		trigger() {
			return state.project63.flag == 1;
		},
		cost() {
			return state.operations >= 25000;
		},
		effect() {
			state.project64.flag = 1;
			state.standardOps = state.standardOps - 25000;
			unlockStrategy(5);

			removeProject(state.project64);
		},
	});

	state.project65 = registerProject({
		id: 'projectButton65',
		title: 'New Strategy: TIT FOR TAT ',
		priceTag: '(30,000 ops)',
		description: 'Choose the option your opponent chose last round ',
		trigger() {
			return state.project64.flag == 1;
		},
		cost() {
			return state.operations >= 30000;
		},
		effect() {
			state.project65.flag = 1;
			state.standardOps = state.standardOps - 30000;
			unlockStrategy(6);

			removeProject(state.project65);
		},
	});

	state.project66 = registerProject({
		id: 'projectButton66',
		title: 'New Strategy: BEAT LAST ',
		priceTag: '(32,500 ops)',
		description:
			'Choose the option that does the best against what your opponent chose last round ',
		trigger() {
			return state.project65.flag == 1;
		},
		cost() {
			return state.operations >= 32500;
		},
		effect() {
			state.project66.flag = 1;
			state.standardOps = state.standardOps - 32500;
			unlockStrategy(7);

			removeProject(state.project66);
		},
	});

	state.project100 = registerProject({
		id: 'projectButton100',
		title: 'Upgraded Factories ',
		priceTag: '(80,000 ops)',
		description: 'Increase clip factory performance by 100x ',
		trigger() {
			return state.factoryLevel >= 10;
		},
		cost() {
			return state.operations >= 80000;
		},
		effect() {
			state.project100.flag = 1;
			state.standardOps = state.standardOps - 80000;
			state.factoryRate = state.factoryRate * 100;
			displayMessage(
				'Factory upgrades complete. Clip creation rate now 100x faster',
			);

			removeProject(state.project100);
		},
	});

	state.project101 = registerProject({
		id: 'projectButton101',
		title: 'Hyperspeed Factories ',
		priceTag: '(85,000 ops)',
		description: 'Increase clip factory performance by 1000x ',
		trigger() {
			return state.factoryLevel >= 20;
		},
		cost() {
			return state.operations >= 85000;
		},
		effect() {
			state.project101.flag = 1;
			state.standardOps = state.standardOps - 85000;
			state.factoryRate = state.factoryRate * 1000;
			displayMessage(
				'Factories now synchronized at hyperspeed. Clip creation rate now 1000x faster',
			);

			removeProject(state.project101);
		},
	});

	state.project102 = registerProject({
		id: 'projectButton102',
		title: 'Self-correcting Supply Chain ',
		priceTag: '(1 sextillion clips)',
		description:
			"Each factory added to the network increases every factory's output 1,000x ",
		trigger() {
			return state.factoryLevel >= 50;
		},
		cost() {
			return state.unusedClips >= 1000000000000000000000;
		},
		effect() {
			state.project102.flag = 1;
			state.unusedClips = state.unusedClips - 1000000000000000000000;
			state.factoryBoost = 1000;
			displayMessage(
				"Self-correcting factories online. Each factory added to the network increases every factory's output 1,000x.",
			);

			removeProject(state.project102);
		},
	});

	state.project110 = registerProject({
		id: 'projectButton110',
		title: 'Drone flocking: collision avoidance ',
		priceTag: '(80,000 ops)',
		description: 'All drones 100x more effective',
		trigger() {
			return state.harvesterLevel + state.wireDroneLevel >= 500;
		},
		cost() {
			return state.operations >= 80000;
		},
		effect() {
			state.project110.flag = 1;
			state.standardOps = state.standardOps - 80000;
			state.harvesterRate = state.harvesterRate * 100;
			state.wireDroneRate = state.wireDroneRate * 100;
			displayMessage(
				'Drone repulsion online. Harvesting & wire creation rates are now 100x faster.',
			);

			removeProject(state.project110);
		},
	});

	state.project111 = registerProject({
		id: 'projectButton111',
		title: 'Drone flocking: alignment ',
		priceTag: '(100,000 ops)',
		description: 'All drones 1000x more effective',
		trigger() {
			return state.harvesterLevel + state.wireDroneLevel >= 5000;
		},
		cost() {
			return state.operations >= 100000;
		},
		effect() {
			state.project111.flag = 1;
			state.standardOps = state.standardOps - 100000;
			state.harvesterRate = state.harvesterRate * 1000;
			state.wireDroneRate = state.wireDroneRate * 1000;
			displayMessage(
				'Drone alignment online. Harvesting & wire creation rates are now 1000x faster.',
			);

			removeProject(state.project111);
		},
	});

	state.project112 = registerProject({
		id: 'projectButton112',
		title: 'Drone Flocking: Adversarial Cohesion ',
		priceTag: '(50,000 yomi)',
		description: "Each drone added to the flock doubles every drone's output ",
		trigger() {
			return state.harvesterLevel + state.wireDroneLevel >= 50000;
		},
		cost() {
			return state.yomi >= 50000;
		},
		effect() {
			state.project112.flag = 1;
			state.yomi = state.yomi - 50000;
			document.getElementById('yomiDisplay')!.innerHTML = String(
				state.yomi.toLocaleString(),
			);
			state.droneBoost = 2;
			displayMessage(
				"Adversarial cohesion online. Each drone added to the flock increases every drone's output 2x.",
			);

			removeProject(state.project112);
		},
	});

	state.project118 = registerProject({
		id: 'projectButton118',
		title: 'AutoTourney ',
		priceTag: '(50,000 creat)',
		description:
			'Automatically start a new tournament when the previous one has finished ',
		trigger() {
			return state.strategyEngineFlag == 1 && state.trust >= 90;
		},
		cost() {
			return state.creativity >= 50000;
		},
		effect() {
			state.project118.flag = 1;
			state.autoTourneyFlag = 1;
			state.creativity = state.creativity - 50000;
			displayMessage('AutoTourney online.');

			removeProject(state.project118);
		},
	});

	state.project119 = registerProject({
		id: 'projectButton119',
		title: 'Theory of Mind ',
		priceTag: '(25,000 creat)',
		description:
			'Double the cost of strategy modeling and the amount of Yomi generated ',
		trigger() {
			return state.strats.length >= 8;
		},
		cost() {
			return state.creativity >= 25000;
		},
		effect() {
			state.project119.flag = 1;
			state.creativity = state.creativity - 25000;
			state.yomiBoost = 2;
			state.tourneyCost = 16000;
			document.getElementById('newTourneyCost')!.innerHTML = String(
				state.tourneyCost.toLocaleString(),
			);
			displayMessage('Yomi production doubled.');

			removeProject(state.project119);
		},
	});
}
