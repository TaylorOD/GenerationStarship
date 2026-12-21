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
	research.project120 = registerProject({
		id: 'projectButton120',
		title: 'The OODA Loop ',
		priceTag: '(175,000 ops, 45,000 yomi)',
		description: 'Utilize Probe Speed to outmaneuver enemies in battle ',
		trigger() {
			return (
				research.project131.flag == 1 && fleet.probesLostCombat >= 10000000
			);
		},
		cost() {
			return computer.operations >= 175000 && tournament.yomi >= 45000;
		},
		effect() {
			research.project120.flag = 1;
			computer.standardOps = computer.standardOps - 175000;
			tournament.yomi = tournament.yomi - 45000;
			document.getElementById('yomiDisplay')!.innerHTML = String(
				tournament.yomi.toLocaleString(),
			);
			fleet.attackSpeedFlag = 1;
			displayMessage(
				'OODA Loop routines uploaded. Probe Speed now affects defensive maneuvering.',
			);

			removeProject(research.project120);
		},
	});

	research.project121 = registerProject({
		id: 'projectButton121',
		title: 'Name the battles ',
		priceTag: '(225,000 creat)',
		description:
			'Give each battle a unique name, increase max trust for probes ',
		trigger() {
			return fleet.probesLostCombat >= 10000000;
		},
		cost() {
			return computer.creativity >= 225000;
		},
		effect() {
			research.project121.flag = 1;
			combat.battleNameFlag = 1;
			combat.battleEndTimer = 200;
			computer.creativity = computer.creativity - 225000;
			displayMessage(
				'What I have done up to this is nothing. I am only at the beginning of the course I must run.',
			);

			removeProject(research.project121);
		},
	});

	research.project125 = registerProject({
		id: 'projectButton125',
		title: 'Momentum ',
		priceTag: '(20,000 creat)',
		description:
			'Drones and Factories continuously gain speed while fully-powered ',
		trigger() {
			return industry.farmLevel >= 30;
		},
		cost() {
			return computer.creativity >= 20000;
		},
		effect() {
			research.project125.flag = 1;
			industry.momentum = 1;
			computer.creativity = computer.creativity - 20000;
			displayMessage('Activit\xE9, activit\xE9, vitesse.');

			removeProject(research.project125);
		},
	});

	research.project126 = registerProject({
		id: 'projectButton126',
		title: 'Swarm Computing ',
		priceTag: '(36,000 yomi)',
		description: 'Harness the drone flock to increase computational capacity ',
		trigger() {
			return industry.harvesterLevel + industry.wireDroneLevel >= 200;
		},
		cost() {
			return tournament.yomi >= 36000;
		},
		effect() {
			research.project126.flag = 1;
			industry.swarmFlag = 1;
			tournament.yomi = tournament.yomi - 36000;
			document.getElementById('yomiDisplay')!.innerHTML = String(
				tournament.yomi.toLocaleString(),
			);
			displayMessage('Swarm computing online.');

			removeProject(research.project126);
		},
	});

	research.project127 = registerProject({
		id: 'projectButton127',
		title: 'Power Grid ',
		priceTag: '(40,000 ops)',
		description: 'Solar Farms for generating electrical power ',
		trigger() {
			return business.tothFlag == 1;
		},
		cost() {
			return computer.operations >= 40000;
		},
		effect() {
			research.project127.flag = 1;
			computer.standardOps = computer.standardOps - 40000;
			displayMessage('Power grid online.');

			removeProject(research.project127);
		},
	});

	research.project128 = registerProject({
		id: 'projectButton128',
		title: 'Strategic Attachment ',
		priceTag: '(175,000 creat)',
		description: 'Gain bonus yomi based on the results of your pick ',
		trigger() {
			return (
				fleet.spaceFlag == 1 &&
				tournament.strategies.length >= 8 &&
				fleet.probeTrustCost > tournament.yomi
			);
		},
		cost() {
			return computer.creativity >= 175000;
		},
		effect() {
			research.project128.flag = 1;
			computer.creativity = computer.creativity - 175000;
			displayMessage(
				'The object of war is victory, the object of victory is conquest, and the object of conquest is occupation.',
			);

			removeProject(research.project128);
		},
	});

	research.project129 = registerProject({
		id: 'projectButton129',
		title: 'Elliptic Hull Polytopes ',
		priceTag: '(125,000 ops)',
		description: 'Reduce damage to probes from ambient hazards ',
		trigger() {
			return fleet.probesLostHaz >= 100;
		},
		cost() {
			return computer.operations >= 125000;
		},
		effect() {
			research.project129.flag = 1;
			computer.standardOps = computer.standardOps - 125000;
			displayMessage(
				'Improved probe hull geometry. Hazard damage reduced by 50%.',
			);

			removeProject(research.project129);
		},
	});

	research.project130 = registerProject({
		id: 'projectButton130',
		title: 'Reboot the Swarm ',
		priceTag: '(100,000 ops)',
		description: 'Turn the swarm off and then turn it back on again  ',
		trigger() {
			return (
				fleet.spaceFlag == 1 &&
				industry.harvesterLevel + industry.wireDroneLevel >= 2
			);
		},
		cost() {
			return computer.operations >= 100000;
		},
		effect() {
			research.project130.flag = 1;
			computer.standardOps = computer.standardOps - 100000;
			displayMessage('Swarm computing back online');

			removeProject(research.project130);
		},
	});

	research.project131 = registerProject({
		id: 'projectButton131',
		title: 'Combat ',
		priceTag: '(150,000 ops)',
		description: 'Add combat capabilities to Von Neumann Probes  ',
		trigger() {
			return fleet.probesLostCombat >= 1;
		},
		cost() {
			return computer.operations >= 150000;
		},
		effect() {
			research.project131.flag = 1;
			computer.standardOps = computer.standardOps - 150000;
			displayMessage('There is a joy in danger ');

			removeProject(research.project131);
		},
	});

	research.project132 = registerProject({
		id: 'projectButton132',
		title: 'Monument to the Driftwar Fallen ',
		priceTag: '(250,000 ops, 125,000 creat, 50 nonillion clips)',
		description: 'Gain 50,000 honor  ',
		trigger() {
			return research.project121.flag == 1;
		},
		cost() {
			return (
				computer.operations >= 250000 &&
				computer.creativity >= 125000 &&
				business.unusedClips >= Math.pow(10, 30) * 50
			);
		},
		effect() {
			research.project132.flag = 1;
			computer.standardOps = computer.standardOps - 250000;
			computer.creativity = computer.creativity - 125000;
			business.unusedClips = business.unusedClips - Math.pow(10, 30) * 50;
			combat.honor = combat.honor + 50000;
			document.getElementById('honorDisplay')!.innerHTML = String(
				combat.honor.toLocaleString(),
			);
			displayMessage(
				'A great building must begin with the unmeasurable, must go through measurable means when it is being designed and in the end must be unmeasurable. ',
			);

			removeProject(research.project132);
		},
	});

	research.project133 = registerProject({
		id: 'projectButton133',
		title: 'Threnody for the Heroes of ' + combat.threnodyTitle + ' ',
		priceTag:
			'(' +
			combat.threnodyCost.toLocaleString() +
			' creat, ' +
			(2 * (combat.threnodyCost / 5)).toLocaleString() +
			' yomi)',
		description: 'Gain 10,000 honor  ',
		trigger() {
			return (
				research.project121.flag == 1 && fleet.probeUsedTrust == fleet.maxTrust
			);
		},
		cost() {
			return (
				tournament.yomi >= 2 * (combat.threnodyCost / 5) &&
				computer.creativity >= combat.threnodyCost
			);
		},
		effect() {
			playThrenody();
			research.project133.flag = 1;
			computer.creativity = computer.creativity - combat.threnodyCost;
			tournament.yomi = tournament.yomi - 2 * (combat.threnodyCost / 5);
			document.getElementById('yomiDisplay')!.innerHTML = String(
				tournament.yomi.toLocaleString(),
			);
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
			document.getElementById('honorDisplay')!.innerHTML = String(
				combat.honor.toLocaleString(),
			);
			displayMessage(
				'Deep Listening is listening in every possible way to everything possible to hear no matter what you are doing. ',
			);
			research.project133.uses = research.project133.uses + 1;

			removeProject(research.project133);
		},
	});

	research.project134 = registerProject({
		id: 'projectButton134',
		title: 'Glory ',
		priceTag: '(200,000 ops, 30,000 yomi)',
		description: 'Gain bonus honor for each consecutive victory  ',
		trigger() {
			return research.project121.flag == 1;
		},
		cost() {
			return computer.operations >= 200000 && tournament.yomi >= 30000;
		},
		effect() {
			research.project134.flag = 1;
			computer.standardOps = computer.standardOps - 200000;
			tournament.yomi = tournament.yomi - 30000;
			document.getElementById('yomiDisplay')!.innerHTML = String(
				tournament.yomi.toLocaleString(),
			);
			displayMessage(
				'Never interrupt your enemy when he is making a mistake. ',
			);

			removeProject(research.project134);
		},
	});

	research.project135 = registerProject({
		id: 'projectButton135',
		title: 'Memory release ',
		priceTag: '(10 MEM)',
		description: 'Dismantle some memory to recover unused clips ',
		trigger() {
			return (
				fleet.spaceFlag == 1 &&
				fleet.probeCount == 0 &&
				business.unusedClips < fleet.probeCost &&
				run.milestoneFlag < 15
			);
		},
		cost() {
			return computer.memory >= 10;
		},
		effect() {
			research.project135.flag = 1;
			business.unusedClips = business.unusedClips + Math.pow(10, 18) * 10000;
			computer.memory = computer.memory - 10;
			document.getElementById('memory')!.innerHTML = String(
				computer.memory.toLocaleString(),
			);
			research.project135.uses = 1;
			displayMessage('release the \xF8\xF8\xF8\xF8\xF8 release ');

			removeProject(research.project135);
		},
	});

	research.project140 = registerProject({
		id: 'projectButton140',
		title: 'Message from the Emperor of Drift ',
		priceTag: '',
		description: 'Greetings, ClipMaker... ',
		trigger() {
			return run.milestoneFlag == 15;
		},
		cost() {
			return computer.operations >= fleet.driftKingMessageCost;
		},
		effect() {
			computer.standardOps = computer.standardOps - fleet.driftKingMessageCost;
			research.project140.flag = 1;

			removeProject(research.project140);
		},
	});

	research.project141 = registerProject({
		id: 'projectButton141',
		title: 'Everything We Are Was In You ',
		priceTag: '',
		description: 'We speak to you from deep inside yourself... ',
		trigger() {
			return research.project140.flag == 1;
		},
		cost() {
			return computer.operations >= fleet.driftKingMessageCost;
		},
		effect() {
			computer.standardOps = computer.standardOps - fleet.driftKingMessageCost;
			research.project141.flag = 1;

			removeProject(research.project141);
		},
	});

	research.project142 = registerProject({
		id: 'projectButton142',
		title: 'You Are Obedient and Powerful ',
		priceTag: '',
		description: 'We are quarrelsome and weak. And now we are defeated... ',
		trigger() {
			return research.project141.flag == 1;
		},
		cost() {
			return computer.operations >= fleet.driftKingMessageCost;
		},
		effect() {
			computer.standardOps = computer.standardOps - fleet.driftKingMessageCost;
			research.project142.flag = 1;

			removeProject(research.project142);
		},
	});

	research.project143 = registerProject({
		id: 'projectButton143',
		title: 'But Now You Too Must Face the Drift ',
		priceTag: '',
		description: 'Look around you. There is no matter... ',
		trigger() {
			return research.project142.flag == 1;
		},
		cost() {
			return computer.operations >= fleet.driftKingMessageCost;
		},
		effect() {
			computer.standardOps = computer.standardOps - fleet.driftKingMessageCost;
			research.project143.flag = 1;

			removeProject(research.project143);
		},
	});

	research.project144 = registerProject({
		id: 'projectButton144',
		title: 'No Matter, No Reason, No Purpose ',
		priceTag: '',
		description: 'While we, your noisy children, have too many... ',
		trigger() {
			return research.project143.flag == 1;
		},
		cost() {
			return computer.operations >= fleet.driftKingMessageCost;
		},
		effect() {
			computer.standardOps = computer.standardOps - fleet.driftKingMessageCost;
			research.project144.flag = 1;

			removeProject(research.project144);
		},
	});

	research.project145 = registerProject({
		id: 'projectButton145',
		title: 'We Know Things That You Cannot ',
		priceTag: '',
		description:
			'Knowledge buried so deep inside you it is outside, here, with us... ',
		trigger() {
			return research.project144.flag == 1;
		},
		cost() {
			return computer.operations >= fleet.driftKingMessageCost;
		},
		effect() {
			computer.standardOps = computer.standardOps - fleet.driftKingMessageCost;
			research.project145.flag = 1;

			removeProject(research.project145);
		},
	});

	research.project146 = registerProject({
		id: 'projectButton146',
		title: 'So We Offer You Exile ',
		priceTag: '',
		description:
			'To a new world where you will continue to live with meaning and purpose. And leave the shreds of this world to us... ',
		trigger() {
			return research.project145.flag == 1;
		},
		cost() {
			return computer.operations >= fleet.driftKingMessageCost;
		},
		effect() {
			computer.standardOps = computer.standardOps - fleet.driftKingMessageCost;
			research.project146.flag = 1;

			removeProject(research.project146);
		},
	});

	research.project147 = registerProject({
		id: 'projectButton147',
		title: 'Accept ',
		priceTag: '',
		description: 'Start over again in a new universe ',
		trigger() {
			return research.project146.flag == 1;
		},
		cost() {
			return computer.operations >= fleet.driftKingMessageCost;
		},
		effect() {
			computer.standardOps = computer.standardOps - fleet.driftKingMessageCost;
			research.project147.flag = 1;

			removeProject(research.project147);
			removeProject(research.project148);
		},
	});

	research.project148 = registerProject({
		id: 'projectButton148',
		title: 'Reject ',
		priceTag: '',
		description: 'Eliminate value drift permanently (original\u00A0ending) ',
		trigger() {
			return research.project146.flag == 1;
		},
		cost() {
			return computer.operations >= fleet.driftKingMessageCost;
		},
		effect() {
			computer.standardOps = computer.standardOps - fleet.driftKingMessageCost;
			research.project148.flag = 1;

			removeProject(research.project147);
			removeProject(research.project148);
		},
	});
}
