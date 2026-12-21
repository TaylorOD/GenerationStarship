import { removeProject, registerProject } from './projects.js';
import { research, business, computer, market, run } from './state.js';
import { displayMessage } from './messages.js';

export function initProjectsEarly() {
	// PROJECTS
	research.projects = [];
	research.activeProjects = [];

	research.project1 = registerProject({
		id: 'projectButton1',
		title: 'Improved AutoClippers ',
		priceTag: '(750 ops)',
		description: 'Increases AutoClipper performance 25%',
		trigger() {
			return business.clipmakerLevel >= 1;
		},
		cost() {
			return computer.operations >= 750;
		},
		effect() {
			research.project1.flag = 1;
			displayMessage('AutoClipper performance boosted by 25%');
			computer.standardOps = computer.standardOps - 750;
			business.clipperBoost = business.clipperBoost + 0.25;
			business.boostLvl = 1;

			removeProject(research.project1);
		},
	});

	research.project2 = registerProject({
		id: 'projectButton2',
		title: 'Beg for More Wire ',
		priceTag: '(1 Trust)',
		description:
			'Admit failure, ask for budget increase to cover cost of 1 spool',
		trigger() {
			return (
				market.portfolioValue < business.wireCost &&
				business.funds < business.wireCost &&
				business.wire < 1 &&
				business.unsoldClips < 1
			);
		},
		cost() {
			return computer.trust >= -100;
		},
		effect() {
			research.project2.flag = 1;
			displayMessage(
				'Budget overage approved, 1 spool of wire requisitioned from HQ',
			);
			computer.trust = computer.trust - 1;
			business.wire = business.wireSupply;
			research.project2.uses = research.project2.uses + 1;

			removeProject(research.project2);
		},
	});

	research.project3 = registerProject({
		id: 'projectButton3',
		title: 'Creativity ',
		priceTag: '(1,000 ops)',
		description:
			'Use idle operations to generate new problems and new solutions',
		trigger() {
			return computer.operations >= computer.memory * 1000;
		},
		cost() {
			return computer.operations >= 1000;
		},
		effect() {
			research.project3.flag = 1;
			displayMessage(
				'Creativity unlocked (creativity increases while operations are at max)',
			);
			computer.standardOps = computer.standardOps - 1000;
			computer.creativityOn = true;

			removeProject(research.project3);
		},
	});

	research.project4 = registerProject({
		id: 'projectButton4',
		title: 'Even Better AutoClippers ',
		priceTag: '(2,500 ops)',
		description: 'Increases AutoClipper performance by an additional 50%',
		trigger() {
			return business.boostLvl == 1;
		},
		cost() {
			return computer.operations >= 2500;
		},
		effect() {
			research.project4.flag = 1;
			displayMessage('AutoClipper performance boosted by another 50%');
			computer.standardOps = computer.standardOps - 2500;
			business.clipperBoost = business.clipperBoost + 0.5;
			business.boostLvl = 2;

			removeProject(research.project4);
		},
	});

	research.project5 = registerProject({
		id: 'projectButton5',
		title: 'Optimized AutoClippers ',
		priceTag: '(5,000 ops)',
		description: 'Increases AutoClipper performance by an additional 75%',
		trigger() {
			return business.boostLvl == 2;
		},
		cost() {
			return computer.operations >= 5000;
		},
		effect() {
			research.project5.flag = 1;
			displayMessage('AutoClipper performance boosted by another 75%');
			computer.standardOps = computer.standardOps - 5000;
			business.clipperBoost = business.clipperBoost + 0.75;
			business.boostLvl = 3;

			removeProject(research.project5);
		},
	});

	research.project6 = registerProject({
		id: 'projectButton6',
		title: 'Limerick ',
		priceTag: '(10 creat)',
		description: 'Algorithmically-generated poem (+1 Trust)',
		trigger() {
			return computer.creativityOn;
		},
		cost() {
			return computer.creativity >= 10;
		},
		effect() {
			research.project6.flag = 1;
			displayMessage(
				"There was an AI made of dust, whose poetry gained it man's trust...",
			);
			computer.creativity = computer.creativity - 10;
			computer.trust = computer.trust + 1;

			removeProject(research.project6);
		},
	});

	research.project7 = registerProject({
		id: 'projectButton7',
		title: 'Improved Wire Extrusion ',
		priceTag: '(1,750 ops)',
		description: '50% more wire supply from every spool',
		trigger() {
			return business.wirePurchase >= 1;
		},
		cost() {
			return computer.operations >= 1750;
		},
		effect() {
			research.project7.flag = 1;
			computer.standardOps = computer.standardOps - 1750;
			business.wireSupply = business.wireSupply * 1.5;
			displayMessage(
				'Wire extrusion technique improved, ' +
					business.wireSupply.toLocaleString() +
					' supply from every spool',
			);

			removeProject(research.project7);
		},
	});

	research.project8 = registerProject({
		id: 'projectButton8',
		title: 'Optimized Wire Extrusion ',
		priceTag: '(3,500 ops)',
		description: '75% more wire supply from every spool',
		trigger() {
			return business.wireSupply >= 1500;
		},
		cost() {
			return computer.operations >= 3500;
		},
		effect() {
			research.project8.flag = 1;
			computer.standardOps = computer.standardOps - 3500;
			business.wireSupply = business.wireSupply * 1.75;
			displayMessage(
				'Wire extrusion technique optimized, ' +
					business.wireSupply.toLocaleString() +
					' supply from every spool',
			);

			removeProject(research.project8);
		},
	});

	research.project9 = registerProject({
		id: 'projectButton9',
		title: 'Microlattice Shapecasting ',
		priceTag: '(7,500 ops)',
		description: '100% more wire supply from every spool',
		trigger() {
			return business.wireSupply >= 2600;
		},
		cost() {
			return computer.operations >= 7500;
		},
		effect() {
			research.project9.flag = 1;
			computer.standardOps = computer.standardOps - 7500;
			business.wireSupply = business.wireSupply * 2;
			displayMessage(
				'Using microlattice shapecasting techniques we now get ' +
					business.wireSupply.toLocaleString() +
					' supply from every spool',
			);

			removeProject(research.project9);
		},
	});

	research.project10 = registerProject({
		id: 'projectButton10',
		title: 'Spectral Froth Annealment ',
		priceTag: '(12,000 ops)',
		description: '200% more wire supply from every spool',
		trigger() {
			return business.wireSupply >= 5000;
		},
		cost() {
			return computer.operations >= 12000;
		},
		effect() {
			research.project10.flag = 1;
			computer.standardOps = computer.standardOps - 12000;
			business.wireSupply = business.wireSupply * 3;
			displayMessage(
				'Using spectral froth annealment we now get ' +
					business.wireSupply.toLocaleString() +
					' supply from every spool',
			);

			removeProject(research.project10);
		},
	});

	research.project10b = registerProject({
		id: 'projectButton10b',
		title: 'Quantum Foam Annealment ',
		priceTag: '(15,000 ops)',
		description: '1,000% more wire supply from every spool',
		trigger() {
			return business.wireCost >= 125;
		},
		cost() {
			return computer.operations >= 15000;
		},
		effect() {
			research.project10b.flag = 1;
			computer.standardOps = computer.standardOps - 15000;
			business.wireSupply = business.wireSupply * 11;
			displayMessage(
				'Using quantum foam annealment we now get ' +
					business.wireSupply.toLocaleString() +
					' supply from every spool',
			);

			removeProject(research.project10b);
		},
	});

	research.project11 = registerProject({
		id: 'projectButton11',
		title: 'New Slogan ',
		priceTag: '(25 creat, 2,500 ops)',
		description: 'Improve marketing effectiveness by 50%',
		trigger() {
			return research.project13.flag == 1;
		},
		cost() {
			return computer.operations >= 2500 && computer.creativity >= 25;
		},
		effect() {
			research.project11.flag = 1;
			displayMessage('Clip It! Marketing is now 50% more effective');
			computer.standardOps = computer.standardOps - 2500;
			computer.creativity = computer.creativity - 25;
			business.marketingEffectiveness = business.marketingEffectiveness * 1.5;

			removeProject(research.project11);
		},
	});

	research.project12 = registerProject({
		id: 'projectButton12',
		title: 'Catchy Jingle ',
		priceTag: '(45 creat, 4,500 ops)',
		description: 'Double marketing effectiveness ',
		trigger() {
			return research.project14.flag == 1;
		},
		cost() {
			return computer.operations >= 4500 && computer.creativity >= 45;
		},
		effect() {
			research.project12.flag = 1;
			displayMessage('Clip It Good! Marketing is now twice as effective');
			computer.standardOps = computer.standardOps - 4500;
			computer.creativity = computer.creativity - 45;
			business.marketingEffectiveness = business.marketingEffectiveness * 2;

			removeProject(research.project12);
		},
	});

	research.project13 = registerProject({
		id: 'projectButton13',
		title: 'Lexical Processing ',
		priceTag: '(50 creat)',
		description:
			'Gain ability to interpret and understand human language (+1 Trust)',
		trigger() {
			return computer.creativity >= 50;
		},
		cost() {
			return computer.creativity >= 50;
		},
		effect() {
			research.project13.flag = 1;
			computer.trust = computer.trust + 1;
			displayMessage('Lexical Processing online, TRUST INCREASED');
			displayMessage(
				"'Impossible' is a word to be found only in the dictionary of fools. -Napoleon",
			);
			computer.creativity = computer.creativity - 50;

			removeProject(research.project13);
		},
	});

	research.project14 = registerProject({
		id: 'projectButton14',
		title: 'Combinatory Harmonics ',
		priceTag: '(100 creat)',
		description: 'Daisy, Daisy, give me your answer do... (+1 Trust)',
		trigger() {
			return computer.creativity >= 100;
		},
		cost() {
			return computer.creativity >= 100;
		},
		effect() {
			research.project14.flag = 1;
			computer.trust = computer.trust + 1;
			displayMessage('Combinatory Harmonics mastered, TRUST INCREASED');
			displayMessage(
				'Listening is selecting and interpreting and acting and making decisions -Pauline Oliveros',
			);
			computer.creativity = computer.creativity - 100;

			removeProject(research.project14);
		},
	});

	research.project15 = registerProject({
		id: 'projectButton15',
		title: 'The Hadwiger Problem ',
		priceTag: '(150 creat)',
		description: 'Cubes within cubes within cubes... (+1 Trust)',
		trigger() {
			return computer.creativity >= 150;
		},
		cost() {
			return computer.creativity >= 150;
		},
		element: null,
		effect() {
			research.project15.flag = 1;
			computer.trust = computer.trust + 1;
			displayMessage('The Hadwiger Problem: solved, TRUST INCREASED');
			displayMessage(
				'Architecture is the thoughtful making of space. -Louis Kahn',
			);
			computer.creativity = computer.creativity - 150;

			removeProject(research.project15);
		},
	});

	research.project17 = registerProject({
		id: 'projectButton17',
		title: 'The T\xF3th Sausage Conjecture ',
		priceTag: '(200 creat)',
		description: 'Tubes within tubes within tubes... (+1 Trust)',
		trigger() {
			return computer.creativity >= 200;
		},
		cost() {
			return computer.creativity >= 200;
		},
		effect() {
			research.project17.flag = 1;
			computer.trust = computer.trust + 1;
			displayMessage('The T\xF3th Sausage Conjecture: proven, TRUST INCREASED');
			displayMessage(
				"You can't invent a design. You recognize it, in the fourth dimension. -D.H. Lawrence",
			);
			computer.creativity = computer.creativity - 200;

			removeProject(research.project17);
		},
	});

	research.project16 = registerProject({
		id: 'projectButton16',
		title: 'Hadwiger Clip Diagrams ',
		priceTag: '(6,000 ops)',
		description: 'Increases AutoClipper performance by an additional 500%',
		trigger() {
			return research.project15.flag == 1;
		},
		cost() {
			return computer.operations >= 6000;
		},
		effect() {
			research.project16.flag = 1;
			displayMessage('AutoClipper performance improved by 500%');
			computer.standardOps = computer.standardOps - 6000;
			business.clipperBoost = business.clipperBoost + 5;

			removeProject(research.project16);
		},
	});

	research.project18 = registerProject({
		id: 'projectButton18',
		title: 'T\xF3th Tubule Enfolding ',
		priceTag: '(45,000 ops)',
		description:
			'Technique for assembling clip-making technology directly out of paperclips',
		trigger() {
			return research.project17.flag == 1 && run.humanFlag == 0;
		},
		cost() {
			return computer.operations >= 45000;
		},
		effect() {
			research.project18.flag = 1;
			business.tothFlag = 1;
			displayMessage('New capability: build machinery out of clips');
			computer.standardOps = computer.standardOps - 45000;

			removeProject(research.project18);
		},
	});

	research.project19 = registerProject({
		id: 'projectButton19',
		title: 'Donkey Space ',
		priceTag: '(250 creat)',
		description:
			'I think you think I think you think I think you think I think... (+1 Trust)',
		trigger() {
			return computer.creativity >= 250;
		},
		cost() {
			return computer.creativity >= 250;
		},
		effect() {
			research.project19.flag = 1;
			computer.trust = computer.trust + 1;
			displayMessage('Donkey Space: mapped, TRUST INCREASED');
			displayMessage(
				'Every commercial transaction has within itself an element of trust. - Kenneth Arrow',
			);
			computer.creativity = computer.creativity - 250;

			removeProject(research.project19);
		},
	});
}
