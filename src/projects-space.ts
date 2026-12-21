import { ui } from './ui.js';
import { removeProject, registerProject } from './projects.js';
import {
	research,
	fleet,
	computer,
	tournament,
	combat,
	industry,
	business,
	run,
} from './state.js';
import { playThrenody } from './audio.js';
import { displayMessage } from './messages.js';

export function initProjectsSpace() {
	research.project120 = registerProject('project120', {
		cost() {
			return computer.operations >= 175000 && tournament.yomi >= 45000;
		},
		trigger() {
			return (
				research.project131.flag == 1 && fleet.probesLostCombat >= 10000000
			);
		},
		effect() {
			computer.standardOps = computer.standardOps - 175000;
			tournament.yomi = tournament.yomi - 45000;
			ui.yomiDisplay.textContent = String(tournament.yomi.toLocaleString());
			fleet.attackSpeedFlag = 1;
			displayMessage(
				'OODA Loop routines uploaded. Probe Speed now affects defensive maneuvering.',
			);
		},
	});

	research.project121 = registerProject('project121', {
		trigger() {
			return fleet.probesLostCombat >= 10000000;
		},
		effect() {
			combat.battleNameFlag = 1;
			combat.battleEndTimer = 200;

			displayMessage(
				'What I have done up to this is nothing. I am only at the beginning of the course I must run.',
			);
		},
	});

	research.project125 = registerProject('project125', {
		trigger() {
			return industry.farmLevel >= 30;
		},
		effect() {
			industry.momentum = 1;

			displayMessage('Activit\xE9, activit\xE9, vitesse.');
		},
	});

	research.project126 = registerProject('project126', {
		cost() {
			return tournament.yomi >= 36000;
		},
		trigger() {
			return industry.harvesterLevel + industry.wireDroneLevel >= 200;
		},
		effect() {
			industry.swarmFlag = 1;
			tournament.yomi = tournament.yomi - 36000;
			ui.yomiDisplay.textContent = String(tournament.yomi.toLocaleString());
			displayMessage('Swarm computing online.');
		},
	});

	research.project127 = registerProject('project127', {
		trigger() {
			return business.unusedClipsUnlocked == 1;
		},
		effect() {
			displayMessage('Power grid online.');
		},
	});

	research.project128 = registerProject('project128', {
		trigger() {
			return (
				fleet.spaceFlag == 1 &&
				tournament.strategies.length >= 8 &&
				fleet.probeTrustCost > tournament.yomi
			);
		},
		effect() {
			displayMessage(
				'The object of war is victory, the object of victory is conquest, and the object of conquest is occupation.',
			);
		},
	});

	research.project129 = registerProject('project129', {
		trigger() {
			return fleet.probesLostToHazards >= 100;
		},
		effect() {
			displayMessage(
				'Improved probe hull geometry. Hazard damage reduced by 50%.',
			);
		},
	});

	research.project130 = registerProject('project130', {
		trigger() {
			return (
				fleet.spaceFlag == 1 &&
				industry.harvesterLevel + industry.wireDroneLevel >= 2
			);
		},
		effect() {
			displayMessage('Swarm computing back online');
		},
	});

	research.project131 = registerProject('project131', {
		trigger() {
			return fleet.probesLostCombat >= 1;
		},
		effect() {
			displayMessage('There is a joy in danger ');
		},
	});

	research.project132 = registerProject('project132', {
		cost() {
			return (
				computer.operations >= 250000 &&
				computer.creativity >= 125000 &&
				business.unusedClips >= Math.pow(10, 30) * 50
			);
		},
		trigger() {
			return research.project121.flag == 1;
		},
		effect() {
			computer.standardOps = computer.standardOps - 250000;
			computer.creativity = computer.creativity - 125000;
			business.unusedClips = business.unusedClips - Math.pow(10, 30) * 50;
			combat.honor = combat.honor + 50000;
			ui.honorDisplay.textContent = String(combat.honor.toLocaleString());
			displayMessage(
				'A great building must begin with the unmeasurable, must go through measurable means when it is being designed and in the end must be unmeasurable. ',
			);
		},
	});

	research.project133 = registerProject('project133', {
		priceTag:
			'(' +
			combat.threnodyCost.toLocaleString() +
			' creat, ' +
			(2 * (combat.threnodyCost / 5)).toLocaleString() +
			' yomi)',
		title: 'Threnody for the Heroes of ' + combat.threnodyTitle + ' ',
		cost() {
			return (
				tournament.yomi >= 2 * (combat.threnodyCost / 5) &&
				computer.creativity >= combat.threnodyCost
			);
		},
		trigger() {
			return (
				research.project121.flag == 1 && fleet.probeUsedTrust == fleet.maxTrust
			);
		},
		effect() {
			playThrenody();
			research.project133.flag = 1;
			computer.creativity = computer.creativity - combat.threnodyCost;
			tournament.yomi = tournament.yomi - 2 * (combat.threnodyCost / 5);
			ui.yomiDisplay.textContent = String(tournament.yomi.toLocaleString());
			combat.threnodyCost = combat.threnodyCost + 10000;
			research.project133.title =
				'Threnody for the Heroes of ' + combat.threnodyTitle + ' ';
			research.project133.priceTag =
				'(' +
				combat.threnodyCost.toLocaleString() +
				' creat, ' +
				(2 * (combat.threnodyCost / 5)).toLocaleString() +
				' yomi)';
			combat.honor = combat.honor + 10000;
			ui.honorDisplay.textContent = String(combat.honor.toLocaleString());
			displayMessage(
				'Deep Listening is listening in every possible way to everything possible to hear no matter what you are doing. ',
			);
			research.project133.uses = research.project133.uses + 1;

			removeProject(research.project133);
		},
	});

	research.project134 = registerProject('project134', {
		cost() {
			return computer.operations >= 200000 && tournament.yomi >= 30000;
		},
		trigger() {
			return research.project121.flag == 1;
		},
		effect() {
			computer.standardOps = computer.standardOps - 200000;
			tournament.yomi = tournament.yomi - 30000;
			ui.yomiDisplay.textContent = String(tournament.yomi.toLocaleString());
			displayMessage(
				'Never interrupt your enemy when he is making a mistake. ',
			);
		},
	});

	research.project135 = registerProject('project135', {
		cost() {
			return computer.memory >= 10;
		},
		trigger() {
			return (
				fleet.spaceFlag == 1 &&
				fleet.probeCount == 0 &&
				business.unusedClips < fleet.probeCost &&
				run.milestoneFlag < 15
			);
		},
		effect() {
			business.unusedClips = business.unusedClips + Math.pow(10, 18) * 10000;
			computer.memory = computer.memory - 10;
			ui.memory.textContent = String(computer.memory.toLocaleString());
			research.project135.uses = 1;
			displayMessage('release the \xF8\xF8\xF8\xF8\xF8 release ');
		},
	});

	research.project140 = registerProject('project140', {
		cost() {
			return computer.operations >= fleet.driftKingMessageCost;
		},
		trigger() {
			return run.milestoneFlag == 15;
		},
		effect() {
			computer.standardOps = computer.standardOps - fleet.driftKingMessageCost;
			research.project140.flag = 1;

			removeProject(research.project140);
		},
	});

	research.project141 = registerProject('project141', {
		cost() {
			return computer.operations >= fleet.driftKingMessageCost;
		},
		trigger() {
			return research.project140.flag == 1;
		},
		effect() {
			computer.standardOps = computer.standardOps - fleet.driftKingMessageCost;
			research.project141.flag = 1;

			removeProject(research.project141);
		},
	});

	research.project142 = registerProject('project142', {
		cost() {
			return computer.operations >= fleet.driftKingMessageCost;
		},
		trigger() {
			return research.project141.flag == 1;
		},
		effect() {
			computer.standardOps = computer.standardOps - fleet.driftKingMessageCost;
			research.project142.flag = 1;

			removeProject(research.project142);
		},
	});

	research.project143 = registerProject('project143', {
		cost() {
			return computer.operations >= fleet.driftKingMessageCost;
		},
		trigger() {
			return research.project142.flag == 1;
		},
		effect() {
			computer.standardOps = computer.standardOps - fleet.driftKingMessageCost;
			research.project143.flag = 1;

			removeProject(research.project143);
		},
	});

	research.project144 = registerProject('project144', {
		cost() {
			return computer.operations >= fleet.driftKingMessageCost;
		},
		trigger() {
			return research.project143.flag == 1;
		},
		effect() {
			computer.standardOps = computer.standardOps - fleet.driftKingMessageCost;
			research.project144.flag = 1;

			removeProject(research.project144);
		},
	});

	research.project145 = registerProject('project145', {
		cost() {
			return computer.operations >= fleet.driftKingMessageCost;
		},
		trigger() {
			return research.project144.flag == 1;
		},
		effect() {
			computer.standardOps = computer.standardOps - fleet.driftKingMessageCost;
			research.project145.flag = 1;

			removeProject(research.project145);
		},
	});

	research.project146 = registerProject('project146', {
		cost() {
			return computer.operations >= fleet.driftKingMessageCost;
		},
		trigger() {
			return research.project145.flag == 1;
		},
		effect() {
			computer.standardOps = computer.standardOps - fleet.driftKingMessageCost;
			research.project146.flag = 1;

			removeProject(research.project146);
		},
	});

	research.project147 = registerProject('project147', {
		cost() {
			return computer.operations >= fleet.driftKingMessageCost;
		},
		trigger() {
			return research.project146.flag == 1;
		},
		effect() {
			computer.standardOps = computer.standardOps - fleet.driftKingMessageCost;
			research.project147.flag = 1;

			removeProject(research.project147);
			removeProject(research.project148);
		},
	});

	research.project148 = registerProject('project148', {
		cost() {
			return computer.operations >= fleet.driftKingMessageCost;
		},
		trigger() {
			return research.project146.flag == 1;
		},
		effect() {
			computer.standardOps = computer.standardOps - fleet.driftKingMessageCost;
			research.project148.flag = 1;

			removeProject(research.project147);
			removeProject(research.project148);
		},
	});
}
