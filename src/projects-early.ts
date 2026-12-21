import { registerProject } from './projects.js';
import { research, business, computer, market, run } from './state.js';
import { displayMessage } from './messages.js';

export function initProjectsEarly() {
	// PROJECTS
	research.projects = [];
	research.activeProjects = [];

	research.project1 = registerProject('project1', {
		trigger() {
			return business.clipmakerLevel >= 1;
		},
		effect() {
			displayMessage('AutoClipper performance boosted by 25%');

			business.clipperBoost = business.clipperBoost + 0.25;
			business.clipperBoostLevel = 1;
		},
	});

	research.project2 = registerProject('project2', {
		cost() {
			return computer.trust >= -100;
		},
		trigger() {
			return (
				market.portfolioValue < business.wireCost &&
				business.funds < business.wireCost &&
				business.wire < 1 &&
				business.unsoldClips < 1
			);
		},
		effect() {
			displayMessage(
				'Budget overage approved, 1 spool of wire requisitioned from HQ',
			);
			computer.trust = computer.trust - 1;
			business.wire = business.wireSupply;
			research.project2.uses = research.project2.uses + 1;
		},
	});

	research.project3 = registerProject('project3', {
		trigger() {
			return computer.operations >= computer.memory * 1000;
		},
		effect() {
			displayMessage(
				'Creativity unlocked (creativity increases while operations are at max)',
			);

			computer.creativityOn = true;
		},
	});

	research.project4 = registerProject('project4', {
		trigger() {
			return business.clipperBoostLevel == 1;
		},
		effect() {
			displayMessage('AutoClipper performance boosted by another 50%');

			business.clipperBoost = business.clipperBoost + 0.5;
			business.clipperBoostLevel = 2;
		},
	});

	research.project5 = registerProject('project5', {
		trigger() {
			return business.clipperBoostLevel == 2;
		},
		effect() {
			displayMessage('AutoClipper performance boosted by another 75%');

			business.clipperBoost = business.clipperBoost + 0.75;
			business.clipperBoostLevel = 3;
		},
	});

	research.project6 = registerProject('project6', {
		trigger() {
			return computer.creativityOn;
		},
		effect() {
			displayMessage(
				"There was an AI made of dust, whose poetry gained it man's trust...",
			);

			computer.trust = computer.trust + 1;
		},
	});

	research.project7 = registerProject('project7', {
		trigger() {
			return business.wirePurchase >= 1;
		},
		effect() {
			business.wireSupply = business.wireSupply * 1.5;
			displayMessage(
				'Wire extrusion technique improved, ' +
					business.wireSupply.toLocaleString() +
					' supply from every spool',
			);
		},
	});

	research.project8 = registerProject('project8', {
		trigger() {
			return business.wireSupply >= 1500;
		},
		effect() {
			business.wireSupply = business.wireSupply * 1.75;
			displayMessage(
				'Wire extrusion technique optimized, ' +
					business.wireSupply.toLocaleString() +
					' supply from every spool',
			);
		},
	});

	research.project9 = registerProject('project9', {
		trigger() {
			return business.wireSupply >= 2600;
		},
		effect() {
			business.wireSupply = business.wireSupply * 2;
			displayMessage(
				'Using microlattice shapecasting techniques we now get ' +
					business.wireSupply.toLocaleString() +
					' supply from every spool',
			);
		},
	});

	research.project10 = registerProject('project10', {
		trigger() {
			return business.wireSupply >= 5000;
		},
		effect() {
			business.wireSupply = business.wireSupply * 3;
			displayMessage(
				'Using spectral froth annealment we now get ' +
					business.wireSupply.toLocaleString() +
					' supply from every spool',
			);
		},
	});

	research.project10b = registerProject('project10b', {
		trigger() {
			return business.wireCost >= 125;
		},
		effect() {
			business.wireSupply = business.wireSupply * 11;
			displayMessage(
				'Using quantum foam annealment we now get ' +
					business.wireSupply.toLocaleString() +
					' supply from every spool',
			);
		},
	});

	research.project11 = registerProject('project11', {
		cost() {
			return computer.operations >= 2500 && computer.creativity >= 25;
		},
		trigger() {
			return research.project13.flag == 1;
		},
		effect() {
			displayMessage('Clip It! Marketing is now 50% more effective');
			computer.standardOps = computer.standardOps - 2500;
			computer.creativity = computer.creativity - 25;
			business.marketingEffectiveness = business.marketingEffectiveness * 1.5;
		},
	});

	research.project12 = registerProject('project12', {
		cost() {
			return computer.operations >= 4500 && computer.creativity >= 45;
		},
		trigger() {
			return research.project14.flag == 1;
		},
		effect() {
			displayMessage('Clip It Good! Marketing is now twice as effective');
			computer.standardOps = computer.standardOps - 4500;
			computer.creativity = computer.creativity - 45;
			business.marketingEffectiveness = business.marketingEffectiveness * 2;
		},
	});

	research.project13 = registerProject('project13', {
		trigger() {
			return computer.creativity >= 50;
		},
		effect() {
			computer.trust = computer.trust + 1;
			displayMessage('Lexical Processing online, TRUST INCREASED');
			displayMessage(
				"'Impossible' is a word to be found only in the dictionary of fools. -Napoleon",
			);
		},
	});

	research.project14 = registerProject('project14', {
		trigger() {
			return computer.creativity >= 100;
		},
		effect() {
			computer.trust = computer.trust + 1;
			displayMessage('Combinatory Harmonics mastered, TRUST INCREASED');
			displayMessage(
				'Listening is selecting and interpreting and acting and making decisions -Pauline Oliveros',
			);
		},
	});

	research.project15 = registerProject('project15', {
		trigger() {
			return computer.creativity >= 150;
		},
		effect() {
			computer.trust = computer.trust + 1;
			displayMessage('The Hadwiger Problem: solved, TRUST INCREASED');
			displayMessage(
				'Architecture is the thoughtful making of space. -Louis Kahn',
			);
		},
	});

	research.project17 = registerProject('project17', {
		trigger() {
			return computer.creativity >= 200;
		},
		effect() {
			computer.trust = computer.trust + 1;
			displayMessage('The T\xF3th Sausage Conjecture: proven, TRUST INCREASED');
			displayMessage(
				"You can't invent a design. You recognize it, in the fourth dimension. -D.H. Lawrence",
			);
		},
	});

	research.project16 = registerProject('project16', {
		trigger() {
			return research.project15.flag == 1;
		},
		effect() {
			displayMessage('AutoClipper performance improved by 500%');

			business.clipperBoost = business.clipperBoost + 5;
		},
	});

	research.project18 = registerProject('project18', {
		trigger() {
			return research.project17.flag == 1 && run.humanFlag == 0;
		},
		effect() {
			business.unusedClipsUnlocked = 1;
			displayMessage('New capability: build machinery out of clips');
		},
	});

	research.project19 = registerProject('project19', {
		trigger() {
			return computer.creativity >= 250;
		},
		effect() {
			computer.trust = computer.trust + 1;
			displayMessage('Donkey Space: mapped, TRUST INCREASED');
			displayMessage(
				'Every commercial transaction has within itself an element of trust. - Kenneth Arrow',
			);
		},
	});
}
