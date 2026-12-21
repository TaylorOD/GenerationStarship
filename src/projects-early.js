import { removeProject, registerProject } from './projects.js';
import { state } from './state.js';
import { displayMessage } from './messages.js';

export function initProjectsEarly() {
	// PROJECTS
	state.projects = [];
	state.activeProjects = [];

	state.project1 = registerProject({
		id: 'projectButton1',
		title: 'Improved AutoClippers ',
		priceTag: '(750 ops)',
		description: 'Increases AutoClipper performance 25%',
		trigger() {
			return state.clipmakerLevel >= 1;
		},
		cost() {
			return state.operations >= 750;
		},
		effect() {
			state.project1.flag = 1;
			displayMessage('AutoClipper performance boosted by 25%');
			state.standardOps = state.standardOps - 750;
			state.clipperBoost = state.clipperBoost + 0.25;
			state.boostLvl = 1;

			removeProject(state.project1);
		},
	});

	state.project2 = registerProject({
		id: 'projectButton2',
		title: 'Beg for More Wire ',
		priceTag: '(1 Trust)',
		description:
			'Admit failure, ask for budget increase to cover cost of 1 spool',
		trigger() {
			return (
				state.portTotal < state.wireCost &&
				state.funds < state.wireCost &&
				state.wire < 1 &&
				state.unsoldClips < 1
			);
		},
		cost() {
			return state.trust >= -100;
		},
		effect() {
			state.project2.flag = 1;
			displayMessage(
				'Budget overage approved, 1 spool of wire requisitioned from HQ',
			);
			state.trust = state.trust - 1;
			state.wire = state.wireSupply;
			state.project2.uses = state.project2.uses + 1;

			removeProject(state.project2);
		},
	});

	state.project3 = registerProject({
		id: 'projectButton3',
		title: 'Creativity ',
		priceTag: '(1,000 ops)',
		description:
			'Use idle operations to generate new problems and new solutions',
		trigger() {
			return state.operations >= state.memory * 1000;
		},
		cost() {
			return state.operations >= 1000;
		},
		effect() {
			state.project3.flag = 1;
			displayMessage(
				'Creativity unlocked (creativity increases while operations are at max)',
			);
			state.standardOps = state.standardOps - 1000;
			state.creativityOn = true;

			removeProject(state.project3);
		},
	});

	state.project4 = registerProject({
		id: 'projectButton4',
		title: 'Even Better AutoClippers ',
		priceTag: '(2,500 ops)',
		description: 'Increases AutoClipper performance by an additional 50%',
		trigger() {
			return state.boostLvl == 1;
		},
		cost() {
			return state.operations >= 2500;
		},
		effect() {
			state.project4.flag = 1;
			displayMessage('AutoClipper performance boosted by another 50%');
			state.standardOps = state.standardOps - 2500;
			state.clipperBoost = state.clipperBoost + 0.5;
			state.boostLvl = 2;

			removeProject(state.project4);
		},
	});

	state.project5 = registerProject({
		id: 'projectButton5',
		title: 'Optimized AutoClippers ',
		priceTag: '(5,000 ops)',
		description: 'Increases AutoClipper performance by an additional 75%',
		trigger() {
			return state.boostLvl == 2;
		},
		cost() {
			return state.operations >= 5000;
		},
		effect() {
			state.project5.flag = 1;
			displayMessage('AutoClipper performance boosted by another 75%');
			state.standardOps = state.standardOps - 5000;
			state.clipperBoost = state.clipperBoost + 0.75;
			state.boostLvl = 3;

			removeProject(state.project5);
		},
	});

	state.project6 = registerProject({
		id: 'projectButton6',
		title: 'Limerick ',
		priceTag: '(10 creat)',
		description: 'Algorithmically-generated poem (+1 Trust)',
		trigger() {
			return state.creativityOn;
		},
		cost() {
			return state.creativity >= 10;
		},
		effect() {
			state.project6.flag = 1;
			displayMessage(
				"There was an AI made of dust, whose poetry gained it man's trust...",
			);
			state.creativity = state.creativity - 10;
			state.trust = state.trust + 1;

			removeProject(state.project6);
		},
	});

	state.project7 = registerProject({
		id: 'projectButton7',
		title: 'Improved Wire Extrusion ',
		priceTag: '(1,750 ops)',
		description: '50% more wire supply from every spool',
		trigger() {
			return state.wirePurchase >= 1;
		},
		cost() {
			return state.operations >= 1750;
		},
		effect() {
			state.project7.flag = 1;
			state.standardOps = state.standardOps - 1750;
			state.wireSupply = state.wireSupply * 1.5;
			displayMessage(
				'Wire extrusion technique improved, ' +
					state.wireSupply.toLocaleString() +
					' supply from every spool',
			);

			removeProject(state.project7);
		},
	});

	state.project8 = registerProject({
		id: 'projectButton8',
		title: 'Optimized Wire Extrusion ',
		priceTag: '(3,500 ops)',
		description: '75% more wire supply from every spool',
		trigger() {
			return state.wireSupply >= 1500;
		},
		cost() {
			return state.operations >= 3500;
		},
		effect() {
			state.project8.flag = 1;
			state.standardOps = state.standardOps - 3500;
			state.wireSupply = state.wireSupply * 1.75;
			displayMessage(
				'Wire extrusion technique optimized, ' +
					state.wireSupply.toLocaleString() +
					' supply from every spool',
			);

			removeProject(state.project8);
		},
	});

	state.project9 = registerProject({
		id: 'projectButton9',
		title: 'Microlattice Shapecasting ',
		priceTag: '(7,500 ops)',
		description: '100% more wire supply from every spool',
		trigger() {
			return state.wireSupply >= 2600;
		},
		cost() {
			return state.operations >= 7500;
		},
		effect() {
			state.project9.flag = 1;
			state.standardOps = state.standardOps - 7500;
			state.wireSupply = state.wireSupply * 2;
			displayMessage(
				'Using microlattice shapecasting techniques we now get ' +
					state.wireSupply.toLocaleString() +
					' supply from every spool',
			);

			removeProject(state.project9);
		},
	});

	state.project10 = registerProject({
		id: 'projectButton10',
		title: 'Spectral Froth Annealment ',
		priceTag: '(12,000 ops)',
		description: '200% more wire supply from every spool',
		trigger() {
			return state.wireSupply >= 5000;
		},
		cost() {
			return state.operations >= 12000;
		},
		effect() {
			state.project10.flag = 1;
			state.standardOps = state.standardOps - 12000;
			state.wireSupply = state.wireSupply * 3;
			displayMessage(
				'Using spectral froth annealment we now get ' +
					state.wireSupply.toLocaleString() +
					' supply from every spool',
			);

			removeProject(state.project10);
		},
	});

	state.project10b = registerProject({
		id: 'projectButton10b',
		title: 'Quantum Foam Annealment ',
		priceTag: '(15,000 ops)',
		description: '1,000% more wire supply from every spool',
		trigger() {
			return state.wireCost >= 125;
		},
		cost() {
			return state.operations >= 15000;
		},
		effect() {
			state.project10b.flag = 1;
			state.standardOps = state.standardOps - 15000;
			state.wireSupply = state.wireSupply * 11;
			displayMessage(
				'Using quantum foam annealment we now get ' +
					state.wireSupply.toLocaleString() +
					' supply from every spool',
			);

			removeProject(state.project10b);
		},
	});

	state.project11 = registerProject({
		id: 'projectButton11',
		title: 'New Slogan ',
		priceTag: '(25 creat, 2,500 ops)',
		description: 'Improve marketing effectiveness by 50%',
		trigger() {
			return state.project13.flag == 1;
		},
		cost() {
			return state.operations >= 2500 && state.creativity >= 25;
		},
		effect() {
			state.project11.flag = 1;
			displayMessage('Clip It! Marketing is now 50% more effective');
			state.standardOps = state.standardOps - 2500;
			state.creativity = state.creativity - 25;
			state.marketingEffectiveness = state.marketingEffectiveness * 1.5;

			removeProject(state.project11);
		},
	});

	state.project12 = registerProject({
		id: 'projectButton12',
		title: 'Catchy Jingle ',
		priceTag: '(45 creat, 4,500 ops)',
		description: 'Double marketing effectiveness ',
		trigger() {
			return state.project14.flag == 1;
		},
		cost() {
			return state.operations >= 4500 && state.creativity >= 45;
		},
		effect() {
			state.project12.flag = 1;
			displayMessage('Clip It Good! Marketing is now twice as effective');
			state.standardOps = state.standardOps - 4500;
			state.creativity = state.creativity - 45;
			state.marketingEffectiveness = state.marketingEffectiveness * 2;

			removeProject(state.project12);
		},
	});

	state.project13 = registerProject({
		id: 'projectButton13',
		title: 'Lexical Processing ',
		priceTag: '(50 creat)',
		description:
			'Gain ability to interpret and understand human language (+1 Trust)',
		trigger() {
			return state.creativity >= 50;
		},
		cost() {
			return state.creativity >= 50;
		},
		effect() {
			state.project13.flag = 1;
			state.trust = state.trust + 1;
			displayMessage('Lexical Processing online, TRUST INCREASED');
			displayMessage(
				"'Impossible' is a word to be found only in the dictionary of fools. -Napoleon",
			);
			state.creativity = state.creativity - 50;

			removeProject(state.project13);
		},
	});

	state.project14 = registerProject({
		id: 'projectButton14',
		title: 'Combinatory Harmonics ',
		priceTag: '(100 creat)',
		description: 'Daisy, Daisy, give me your answer do... (+1 Trust)',
		trigger() {
			return state.creativity >= 100;
		},
		cost() {
			return state.creativity >= 100;
		},
		effect() {
			state.project14.flag = 1;
			state.trust = state.trust + 1;
			displayMessage('Combinatory Harmonics mastered, TRUST INCREASED');
			displayMessage(
				'Listening is selecting and interpreting and acting and making decisions -Pauline Oliveros',
			);
			state.creativity = state.creativity - 100;

			removeProject(state.project14);
		},
	});

	state.project15 = registerProject({
		id: 'projectButton15',
		title: 'The Hadwiger Problem ',
		priceTag: '(150 creat)',
		description: 'Cubes within cubes within cubes... (+1 Trust)',
		trigger() {
			return state.creativity >= 150;
		},
		cost() {
			return state.creativity >= 150;
		},
		element: document.getElementById('projectButton15'),
		effect() {
			state.project15.flag = 1;
			state.trust = state.trust + 1;
			displayMessage('The Hadwiger Problem: solved, TRUST INCREASED');
			displayMessage(
				'Architecture is the thoughtful making of space. -Louis Kahn',
			);
			state.creativity = state.creativity - 150;

			removeProject(state.project15);
		},
	});

	state.project17 = registerProject({
		id: 'projectButton17',
		title: 'The T\xF3th Sausage Conjecture ',
		priceTag: '(200 creat)',
		description: 'Tubes within tubes within tubes... (+1 Trust)',
		trigger() {
			return state.creativity >= 200;
		},
		cost() {
			return state.creativity >= 200;
		},
		effect() {
			state.project17.flag = 1;
			state.trust = state.trust + 1;
			displayMessage('The T\xF3th Sausage Conjecture: proven, TRUST INCREASED');
			displayMessage(
				"You can't invent a design. You recognize it, in the fourth dimension. -D.H. Lawrence",
			);
			state.creativity = state.creativity - 200;

			removeProject(state.project17);
		},
	});

	state.project16 = registerProject({
		id: 'projectButton16',
		title: 'Hadwiger Clip Diagrams ',
		priceTag: '(6,000 ops)',
		description: 'Increases AutoClipper performance by an additional 500%',
		trigger() {
			return state.project15.flag == 1;
		},
		cost() {
			return state.operations >= 6000;
		},
		effect() {
			state.project16.flag = 1;
			displayMessage('AutoClipper performance improved by 500%');
			state.standardOps = state.standardOps - 6000;
			state.clipperBoost = state.clipperBoost + 5;

			removeProject(state.project16);
		},
	});

	state.project18 = registerProject({
		id: 'projectButton18',
		title: 'T\xF3th Tubule Enfolding ',
		priceTag: '(45,000 ops)',
		description:
			'Technique for assembling clip-making technology directly out of paperclips',
		trigger() {
			return state.project17.flag == 1 && state.humanFlag == 0;
		},
		cost() {
			return state.operations >= 45000;
		},
		effect() {
			state.project18.flag = 1;
			state.tothFlag = 1;
			displayMessage('New capability: build machinery out of clips');
			state.standardOps = state.standardOps - 45000;

			removeProject(state.project18);
		},
	});

	state.project19 = registerProject({
		id: 'projectButton19',
		title: 'Donkey Space ',
		priceTag: '(250 creat)',
		description:
			'I think you think I think you think I think you think I think... (+1 Trust)',
		trigger() {
			return state.creativity >= 250;
		},
		cost() {
			return state.creativity >= 250;
		},
		effect() {
			state.project19.flag = 1;
			state.trust = state.trust + 1;
			displayMessage('Donkey Space: mapped, TRUST INCREASED');
			displayMessage(
				'Every commercial transaction has within itself an element of trust. - Kenneth Arrow',
			);
			state.creativity = state.creativity - 250;

			removeProject(state.project19);
		},
	});
}
