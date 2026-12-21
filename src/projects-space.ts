import { removeProject, registerProject } from './projects.js';
import { state } from './state.js';
import { playThrenody } from './audio.js';
import { displayMessage } from './messages.js';

export function initProjectsSpace() {
	state.project120 = registerProject({
		id: 'projectButton120',
		title: 'The OODA Loop ',
		priceTag: '(175,000 ops, 45,000 yomi)',
		description: 'Utilize Probe Speed to outmaneuver enemies in battle ',
		trigger() {
			return state.project131.flag == 1 && state.probesLostCombat >= 10000000;
		},
		cost() {
			return state.operations >= 175000 && state.yomi >= 45000;
		},
		effect() {
			state.project120.flag = 1;
			state.standardOps = state.standardOps - 175000;
			state.yomi = state.yomi - 45000;
			document.getElementById('yomiDisplay')!.innerHTML = String(
				state.yomi.toLocaleString(),
			);
			state.attackSpeedFlag = 1;
			displayMessage(
				'OODA Loop routines uploaded. Probe Speed now affects defensive maneuvering.',
			);

			removeProject(state.project120);
		},
	});

	state.project121 = registerProject({
		id: 'projectButton121',
		title: 'Name the battles ',
		priceTag: '(225,000 creat)',
		description:
			'Give each battle a unique name, increase max trust for probes ',
		trigger() {
			return state.probesLostCombat >= 10000000;
		},
		cost() {
			return state.creativity >= 225000;
		},
		effect() {
			state.project121.flag = 1;
			state.battleNameFlag = 1;
			state.battleEndTimer = 200;
			state.creativity = state.creativity - 225000;
			displayMessage(
				'What I have done up to this is nothing. I am only at the beginning of the course I must run.',
			);

			removeProject(state.project121);
		},
	});

	state.project125 = registerProject({
		id: 'projectButton125',
		title: 'Momentum ',
		priceTag: '(20,000 creat)',
		description:
			'Drones and Factories continuously gain speed while fully-powered ',
		trigger() {
			return state.farmLevel >= 30;
		},
		cost() {
			return state.creativity >= 20000;
		},
		effect() {
			state.project125.flag = 1;
			state.momentum = 1;
			state.creativity = state.creativity - 20000;
			displayMessage('Activit\xE9, activit\xE9, vitesse.');

			removeProject(state.project125);
		},
	});

	state.project126 = registerProject({
		id: 'projectButton126',
		title: 'Swarm Computing ',
		priceTag: '(36,000 yomi)',
		description: 'Harness the drone flock to increase computational capacity ',
		trigger() {
			return state.harvesterLevel + state.wireDroneLevel >= 200;
		},
		cost() {
			return state.yomi >= 36000;
		},
		effect() {
			state.project126.flag = 1;
			state.swarmFlag = 1;
			state.yomi = state.yomi - 36000;
			document.getElementById('yomiDisplay')!.innerHTML = String(
				state.yomi.toLocaleString(),
			);
			displayMessage('Swarm computing online.');

			removeProject(state.project126);
		},
	});

	state.project127 = registerProject({
		id: 'projectButton127',
		title: 'Power Grid ',
		priceTag: '(40,000 ops)',
		description: 'Solar Farms for generating electrical power ',
		trigger() {
			return state.tothFlag == 1;
		},
		cost() {
			return state.operations >= 40000;
		},
		effect() {
			state.project127.flag = 1;
			state.standardOps = state.standardOps - 40000;
			displayMessage('Power grid online.');

			removeProject(state.project127);
		},
	});

	state.project128 = registerProject({
		id: 'projectButton128',
		title: 'Strategic Attachment ',
		priceTag: '(175,000 creat)',
		description: 'Gain bonus yomi based on the results of your pick ',
		trigger() {
			return (
				state.spaceFlag == 1 &&
				state.strats.length >= 8 &&
				state.probeTrustCost > state.yomi
			);
		},
		cost() {
			return state.creativity >= 175000;
		},
		effect() {
			state.project128.flag = 1;
			state.creativity = state.creativity - 175000;
			displayMessage(
				'The object of war is victory, the object of victory is conquest, and the object of conquest is occupation.',
			);

			removeProject(state.project128);
		},
	});

	state.project129 = registerProject({
		id: 'projectButton129',
		title: 'Elliptic Hull Polytopes ',
		priceTag: '(125,000 ops)',
		description: 'Reduce damage to probes from ambient hazards ',
		trigger() {
			return state.probesLostHaz >= 100;
		},
		cost() {
			return state.operations >= 125000;
		},
		effect() {
			state.project129.flag = 1;
			state.standardOps = state.standardOps - 125000;
			displayMessage(
				'Improved probe hull geometry. Hazard damage reduced by 50%.',
			);

			removeProject(state.project129);
		},
	});

	state.project130 = registerProject({
		id: 'projectButton130',
		title: 'Reboot the Swarm ',
		priceTag: '(100,000 ops)',
		description: 'Turn the swarm off and then turn it back on again  ',
		trigger() {
			return (
				state.spaceFlag == 1 && state.harvesterLevel + state.wireDroneLevel >= 2
			);
		},
		cost() {
			return state.operations >= 100000;
		},
		effect() {
			state.project130.flag = 1;
			state.standardOps = state.standardOps - 100000;
			displayMessage('Swarm computing back online');

			removeProject(state.project130);
		},
	});

	state.project131 = registerProject({
		id: 'projectButton131',
		title: 'Combat ',
		priceTag: '(150,000 ops)',
		description: 'Add combat capabilities to Von Neumann Probes  ',
		trigger() {
			return state.probesLostCombat >= 1;
		},
		cost() {
			return state.operations >= 150000;
		},
		effect() {
			state.project131.flag = 1;
			state.standardOps = state.standardOps - 150000;
			displayMessage('There is a joy in danger ');

			removeProject(state.project131);
		},
	});

	state.project132 = registerProject({
		id: 'projectButton132',
		title: 'Monument to the Driftwar Fallen ',
		priceTag: '(250,000 ops, 125,000 creat, 50 nonillion clips)',
		description: 'Gain 50,000 honor  ',
		trigger() {
			return state.project121.flag == 1;
		},
		cost() {
			return (
				state.operations >= 250000 &&
				state.creativity >= 125000 &&
				state.unusedClips >= Math.pow(10, 30) * 50
			);
		},
		effect() {
			state.project132.flag = 1;
			state.standardOps = state.standardOps - 250000;
			state.creativity = state.creativity - 125000;
			state.unusedClips = state.unusedClips - Math.pow(10, 30) * 50;
			state.honor = state.honor + 50000;
			document.getElementById('honorDisplay')!.innerHTML = String(
				state.honor.toLocaleString(),
			);
			displayMessage(
				'A great building must begin with the unmeasurable, must go through measurable means when it is being designed and in the end must be unmeasurable. ',
			);

			removeProject(state.project132);
		},
	});

	state.project133 = registerProject({
		id: 'projectButton133',
		title: 'Threnody for the Heroes of ' + state.threnodyTitle + ' ',
		priceTag:
			'(' +
			state.threnodyCost.toLocaleString() +
			' creat, ' +
			(2 * (state.threnodyCost / 5)).toLocaleString() +
			' yomi)',
		description: 'Gain 10,000 honor  ',
		trigger() {
			return (
				state.project121.flag == 1 && state.probeUsedTrust == state.maxTrust
			);
		},
		cost() {
			return (
				state.yomi >= 2 * (state.threnodyCost / 5) &&
				state.creativity >= state.threnodyCost
			);
		},
		effect() {
			playThrenody();
			state.project133.flag = 1;
			state.creativity = state.creativity - state.threnodyCost;
			state.yomi = state.yomi - 2 * (state.threnodyCost / 5);
			document.getElementById('yomiDisplay')!.innerHTML = String(
				state.yomi.toLocaleString(),
			);
			state.threnodyCost = state.threnodyCost + 10000;
			state.project133.title =
				'Threnody for the Heroes of ' + state.threnodyTitle + ' ';
			state.project133.priceTag =
				'(' +
				state.threnodyCost.toLocaleString() +
				' creat, ' +
				(2 * (state.threnodyCost / 5)).toLocaleString() +
				' yomi)';
			state.honor = state.honor + 10000;
			document.getElementById('honorDisplay')!.innerHTML = String(
				state.honor.toLocaleString(),
			);
			displayMessage(
				'Deep Listening is listening in every possible way to everything possible to hear no matter what you are doing. ',
			);
			state.project133.uses = state.project133.uses + 1;

			removeProject(state.project133);
		},
	});

	state.project134 = registerProject({
		id: 'projectButton134',
		title: 'Glory ',
		priceTag: '(200,000 ops, 30,000 yomi)',
		description: 'Gain bonus honor for each consecutive victory  ',
		trigger() {
			return state.project121.flag == 1;
		},
		cost() {
			return state.operations >= 200000 && state.yomi >= 30000;
		},
		effect() {
			state.project134.flag = 1;
			state.standardOps = state.standardOps - 200000;
			state.yomi = state.yomi - 30000;
			document.getElementById('yomiDisplay')!.innerHTML = String(
				state.yomi.toLocaleString(),
			);
			displayMessage(
				'Never interrupt your enemy when he is making a mistake. ',
			);

			removeProject(state.project134);
		},
	});

	state.project135 = registerProject({
		id: 'projectButton135',
		title: 'Memory release ',
		priceTag: '(10 MEM)',
		description: 'Dismantle some memory to recover unused clips ',
		trigger() {
			return (
				state.spaceFlag == 1 &&
				state.probeCount == 0 &&
				state.unusedClips < state.probeCost &&
				state.milestoneFlag < 15
			);
		},
		cost() {
			return state.memory >= 10;
		},
		effect() {
			state.project135.flag = 1;
			state.unusedClips = state.unusedClips + Math.pow(10, 18) * 10000;
			state.memory = state.memory - 10;
			document.getElementById('memory')!.innerHTML = String(
				state.memory.toLocaleString(),
			);
			state.project135.uses = 1;
			displayMessage('release the \xF8\xF8\xF8\xF8\xF8 release ');

			removeProject(state.project135);
		},
	});

	state.project140 = registerProject({
		id: 'projectButton140',
		title: 'Message from the Emperor of Drift ',
		priceTag: '',
		description: 'Greetings, ClipMaker... ',
		trigger() {
			return state.milestoneFlag == 15;
		},
		cost() {
			return state.operations >= state.driftKingMessageCost;
		},
		effect() {
			state.standardOps = state.standardOps - state.driftKingMessageCost;
			state.project140.flag = 1;

			removeProject(state.project140);
		},
	});

	state.project141 = registerProject({
		id: 'projectButton141',
		title: 'Everything We Are Was In You ',
		priceTag: '',
		description: 'We speak to you from deep inside yourself... ',
		trigger() {
			return state.project140.flag == 1;
		},
		cost() {
			return state.operations >= state.driftKingMessageCost;
		},
		effect() {
			state.standardOps = state.standardOps - state.driftKingMessageCost;
			state.project141.flag = 1;

			removeProject(state.project141);
		},
	});

	state.project142 = registerProject({
		id: 'projectButton142',
		title: 'You Are Obedient and Powerful ',
		priceTag: '',
		description: 'We are quarrelsome and weak. And now we are defeated... ',
		trigger() {
			return state.project141.flag == 1;
		},
		cost() {
			return state.operations >= state.driftKingMessageCost;
		},
		effect() {
			state.standardOps = state.standardOps - state.driftKingMessageCost;
			state.project142.flag = 1;

			removeProject(state.project142);
		},
	});

	state.project143 = registerProject({
		id: 'projectButton143',
		title: 'But Now You Too Must Face the Drift ',
		priceTag: '',
		description: 'Look around you. There is no matter... ',
		trigger() {
			return state.project142.flag == 1;
		},
		cost() {
			return state.operations >= state.driftKingMessageCost;
		},
		effect() {
			state.standardOps = state.standardOps - state.driftKingMessageCost;
			state.project143.flag = 1;

			removeProject(state.project143);
		},
	});

	state.project144 = registerProject({
		id: 'projectButton144',
		title: 'No Matter, No Reason, No Purpose ',
		priceTag: '',
		description: 'While we, your noisy children, have too many... ',
		trigger() {
			return state.project143.flag == 1;
		},
		cost() {
			return state.operations >= state.driftKingMessageCost;
		},
		effect() {
			state.standardOps = state.standardOps - state.driftKingMessageCost;
			state.project144.flag = 1;

			removeProject(state.project144);
		},
	});

	state.project145 = registerProject({
		id: 'projectButton145',
		title: 'We Know Things That You Cannot ',
		priceTag: '',
		description:
			'Knowledge buried so deep inside you it is outside, here, with us... ',
		trigger() {
			return state.project144.flag == 1;
		},
		cost() {
			return state.operations >= state.driftKingMessageCost;
		},
		effect() {
			state.standardOps = state.standardOps - state.driftKingMessageCost;
			state.project145.flag = 1;

			removeProject(state.project145);
		},
	});

	state.project146 = registerProject({
		id: 'projectButton146',
		title: 'So We Offer You Exile ',
		priceTag: '',
		description:
			'To a new world where you will continue to live with meaning and purpose. And leave the shreds of this world to us... ',
		trigger() {
			return state.project145.flag == 1;
		},
		cost() {
			return state.operations >= state.driftKingMessageCost;
		},
		effect() {
			state.standardOps = state.standardOps - state.driftKingMessageCost;
			state.project146.flag = 1;

			removeProject(state.project146);
		},
	});

	state.project147 = registerProject({
		id: 'projectButton147',
		title: 'Accept ',
		priceTag: '',
		description: 'Start over again in a new universe ',
		trigger() {
			return state.project146.flag == 1;
		},
		cost() {
			return state.operations >= state.driftKingMessageCost;
		},
		effect() {
			state.standardOps = state.standardOps - state.driftKingMessageCost;
			state.project147.flag = 1;

			removeProject(state.project147);
			removeProject(state.project148);
		},
	});

	state.project148 = registerProject({
		id: 'projectButton148',
		title: 'Reject ',
		priceTag: '',
		description: 'Eliminate value drift permanently (original\u00A0ending) ',
		trigger() {
			return state.project146.flag == 1;
		},
		cost() {
			return state.operations >= state.driftKingMessageCost;
		},
		effect() {
			state.standardOps = state.standardOps - state.driftKingMessageCost;
			state.project148.flag = 1;

			removeProject(state.project147);
			removeProject(state.project148);
		},
	});
}
