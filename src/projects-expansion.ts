import { ui } from './ui.js';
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
	research.project40 = registerProject('project40', {
		cost() {
			return business.funds >= 500000;
		},
		trigger() {
			return (
				run.humanFlag == 1 &&
				computer.trust >= 85 &&
				computer.trust < 100 &&
				business.clips >= 101000000
			);
		},
		effect() {
			business.funds = business.funds - 500000;
			computer.trust = computer.trust + 1;
			displayMessage('Gift accepted, TRUST INCREASED');
		},
	});

	research.project40b = registerProject('project40b', {
		priceTag: '($' + research.bribe.toLocaleString() + ')',
		cost() {
			return business.funds >= research.bribe;
		},
		trigger() {
			return research.project40.flag == 1 && computer.trust < 100;
		},
		effect() {
			business.funds = business.funds - research.bribe;
			research.bribe = research.bribe * 2;
			research.project40b.priceTag =
				'($' + research.bribe.toLocaleString() + ')';
			computer.trust = computer.trust + 1;
			displayMessage('Gift accepted, TRUST INCREASED');
			if (computer.trust < 100) {
				research.project40b.uses = research.project40b.uses + 1;
			}
		},
	});

	research.project46 = registerProject('project46', {
		cost() {
			return (
				computer.operations >= 120000 &&
				industry.storedPower >= 10000000 &&
				business.unusedClips >= Math.pow(10, 27) * 5
			);
		},
		trigger() {
			return run.humanFlag == 0 && industry.availableMatter == 0;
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
			ui.probeCostDisplay.textContent = String(
				formatLargeNumber(fleet.probeCost),
			);

			removeProject(research.project46);
		},
	});

	research.project50 = registerProject('project50', {
		trigger() {
			return computer.processors >= 5;
		},
		effect() {
			computer.quantumUnlocked = 1;

			displayMessage('Quantum computing online');
		},
	});

	research.project51 = registerProject('project51', {
		priceTag: '(' + computer.quantumChipCost.toLocaleString() + ' ops)',
		cost() {
			return computer.operations >= computer.quantumChipCost;
		},
		trigger() {
			return research.project50.flag == 1;
		},
		effect() {
			computer.standardOps = computer.standardOps - computer.quantumChipCost;
			computer.quantumChipCost = computer.quantumChipCost + 5000;
			research.project51.priceTag = '(' + computer.quantumChipCost + ' ops)';
			computer.qChips[computer.nextChipIndex].active = 1;
			computer.nextChipIndex = computer.nextChipIndex + 1;
			displayMessage('Photonic chip added');
			if (computer.nextChipIndex < computer.qChips.length) {
				research.project51.uses = research.project51.uses + 1;
			}
		},
	});

	research.project60 = registerProject('project60', {
		trigger() {
			return research.project20.flag == 1;
		},
		effect() {
			unlockStrategy(1);
		},
	});

	research.project61 = registerProject('project61', {
		trigger() {
			return research.project60.flag == 1;
		},
		effect() {
			unlockStrategy(2);
		},
	});

	research.project62 = registerProject('project62', {
		trigger() {
			return research.project61.flag == 1;
		},
		effect() {
			unlockStrategy(3);
		},
	});

	research.project63 = registerProject('project63', {
		trigger() {
			return research.project62.flag == 1;
		},
		effect() {
			unlockStrategy(4);
		},
	});

	research.project64 = registerProject('project64', {
		trigger() {
			return research.project63.flag == 1;
		},
		effect() {
			unlockStrategy(5);
		},
	});

	research.project65 = registerProject('project65', {
		trigger() {
			return research.project64.flag == 1;
		},
		effect() {
			unlockStrategy(6);
		},
	});

	research.project66 = registerProject('project66', {
		trigger() {
			return research.project65.flag == 1;
		},
		effect() {
			unlockStrategy(7);
		},
	});

	research.project100 = registerProject('project100', {
		trigger() {
			return industry.factoryLevel >= 10;
		},
		effect() {
			industry.factoryRate = industry.factoryRate * 100;
			displayMessage(
				'Factory upgrades complete. Clip creation rate now 100x faster',
			);
		},
	});

	research.project101 = registerProject('project101', {
		trigger() {
			return industry.factoryLevel >= 20;
		},
		effect() {
			industry.factoryRate = industry.factoryRate * 1000;
			displayMessage(
				'Factories now synchronized at hyperspeed. Clip creation rate now 1000x faster',
			);
		},
	});

	research.project102 = registerProject('project102', {
		cost() {
			return business.unusedClips >= 1000000000000000000000;
		},
		trigger() {
			return industry.factoryLevel >= 50;
		},
		effect() {
			business.unusedClips = business.unusedClips - 1000000000000000000000;
			industry.factoryBoost = 1000;
			displayMessage(
				"Self-correcting factories online. Each factory added to the network increases every factory's output 1,000x.",
			);
		},
	});

	research.project110 = registerProject('project110', {
		trigger() {
			return industry.harvesterLevel + industry.wireDroneLevel >= 500;
		},
		effect() {
			industry.harvesterRate = industry.harvesterRate * 100;
			industry.wireDroneRate = industry.wireDroneRate * 100;
			displayMessage(
				'Drone repulsion online. Harvesting & wire creation rates are now 100x faster.',
			);
		},
	});

	research.project111 = registerProject('project111', {
		trigger() {
			return industry.harvesterLevel + industry.wireDroneLevel >= 5000;
		},
		effect() {
			industry.harvesterRate = industry.harvesterRate * 1000;
			industry.wireDroneRate = industry.wireDroneRate * 1000;
			displayMessage(
				'Drone alignment online. Harvesting & wire creation rates are now 1000x faster.',
			);
		},
	});

	research.project112 = registerProject('project112', {
		cost() {
			return tournament.yomi >= 50000;
		},
		trigger() {
			return industry.harvesterLevel + industry.wireDroneLevel >= 50000;
		},
		effect() {
			tournament.yomi = tournament.yomi - 50000;
			ui.yomiDisplay.textContent = String(tournament.yomi.toLocaleString());
			industry.droneBoost = 2;
			displayMessage(
				"Adversarial cohesion online. Each drone added to the flock increases every drone's output 2x.",
			);
		},
	});

	research.project118 = registerProject('project118', {
		trigger() {
			return tournament.strategyEngineFlag == 1 && computer.trust >= 90;
		},
		effect() {
			tournament.autoTournamentUnlocked = 1;

			displayMessage('AutoTourney online.');
		},
	});

	research.project119 = registerProject('project119', {
		trigger() {
			return tournament.strategies.length >= 8;
		},
		effect() {
			tournament.yomiBoost = 2;
			tournament.tournamentCost = 16000;
			ui.newTourneyCost.textContent = String(
				tournament.tournamentCost.toLocaleString(),
			);
			displayMessage('Yomi production doubled.');
		},
	});
}
