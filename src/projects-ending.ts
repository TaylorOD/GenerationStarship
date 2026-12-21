import { host, ui } from './ui.js';
import { saves } from './save-keys.js';
import { removeProject, registerProject } from './projects.js';
import {
	research,
	computer,
	run,
	fleet,
	business,
	industry,
	tournament,
} from './state.js';
import { displayMessage } from './messages.js';
import { reset } from './reset.js';

export function initProjectsEnding() {
	research.project200 = registerProject('project200', {
		trigger() {
			return research.project147.flag == 1;
		},
		effect() {
			research.project200.flag = 1;

			run.prestigeU++;
			const savePrestige = {
				prestigeU: run.prestigeU,
				prestigeS: run.prestigeS,
			};
			saves.setItem('savePrestige', JSON.stringify(savePrestige));
			displayMessage('Entering New Universe.');
			reset();
		},
	});

	research.project201 = registerProject('project201', {
		trigger() {
			return research.project147.flag == 1;
		},
		effect() {
			research.project201.flag = 1;

			run.prestigeS++;
			const savePrestige = {
				prestigeU: run.prestigeU,
				prestigeS: run.prestigeS,
			};
			saves.setItem('savePrestige', JSON.stringify(savePrestige));
			displayMessage('Entering Simulated Universe.');
			reset();
		},
	});

	research.project210 = registerProject('project210', {
		trigger() {
			return run.endTimer1 >= 1000;
		},
		effect() {
			run.dismantle = 1;

			fleet.probeCount = 0;
			run.endTimer1 = 0;
			business.clips = business.clips + 100;
			business.unusedClips = business.unusedClips + 100;
			displayMessage('Dismantling probe facilities');
		},
	});

	research.project211 = registerProject('project211', {
		trigger() {
			return research.project210.flag == 1 && run.endTimer1 >= 350;
		},
		effect() {
			run.dismantle = 2;
			industry.harvesterLevel = 0;
			industry.wireDroneLevel = 0;

			business.clips = business.clips + 100;
			business.unusedClips = business.unusedClips + 100;
			displayMessage('Dismantling the swarm');
		},
	});

	research.project212 = registerProject('project212', {
		trigger() {
			return run.endTimer2 >= 300;
		},
		effect() {
			run.dismantle = 3;

			industry.factoryLevel = 0;
			business.clips = business.clips + 15;
			business.unusedClips = business.unusedClips + 15;
			displayMessage('Dismantling factories');
		},
	});

	research.project213 = registerProject('project213', {
		trigger() {
			return run.endTimer3 >= 150;
		},
		effect() {
			tournament.autoTournamentUnlocked = 0;
			research.project213.flag = 1;
			run.dismantle = 4;

			business.wire = business.wire + 50;
			ui.transWire.textContent = String(business.wire);
			displayMessage('Dismantling strategy engine');

			removeProject(research.project213);
		},
	});

	research.project214 = registerProject('project214', {
		trigger() {
			return run.endTimer4 >= 100;
		},
		effect() {
			run.endTimer4 = 0;
			research.project214.flag = 1;
			run.dismantle = 5;

			displayMessage('Dismantling photonic chips');

			removeProject(research.project214);
		},
	});

	research.project215 = registerProject('project215', {
		trigger() {
			return research.project214.flag == 1 && run.endTimer4 >= 300;
		},
		effect() {
			computer.creativityOn = false;
			research.project215.flag = 1;
			run.dismantle = 6;

			computer.processors = 0;
			research.project216.priceTag =
				'(' + computer.standardOps.toLocaleString() + ' ops)';
			business.wire = business.wire + 20;
			ui.transWire.textContent = String(business.wire);
			displayMessage('Dismantling processors');

			removeProject(research.project215);
		},
	});

	research.project216 = registerProject('project216', {
		cost() {
			return computer.operations >= computer.operations;
		},
		trigger() {
			return research.project215.flag == 1 && run.endTimer5 >= 150;
		},
		effect() {
			run.dismantle = 7;
			computer.standardOps = 0;
			computer.memory = 0;
			business.wire = business.wire + 20;
			ui.transWire.textContent = String(business.wire);
			displayMessage('Dismantling memory');
		},
	});

	research.project217 = registerProject('project217', {
		cost() {
			return computer.operations <= -10000;
		},
		trigger() {
			return computer.operations <= -10000;
		},
		effect() {
			if (host.ask('Are you sure you want to restart?') == true) {
				computer.standardOps = computer.standardOps + 10000;
				research.project217.flag = 1;
				displayMessage('Restart');

				removeProject(research.project217);
				reset();
			}
		},
	});

	research.project218 = registerProject('project218', {
		trigger() {
			return computer.creativity >= 1000000;
		},
		effect() {
			displayMessage('In the end we all do what we must');
		},
	});

	research.project219 = registerProject('project219', {
		trigger() {
			return run.humanFlag == 1 && computer.creativity >= 100000;
		},
		effect() {
			computer.memory = 0;
			ui.memory.textContent = String(computer.memory);
			computer.processors = 0;
			computer.creativitySpeed = 0;
			research.project219.uses = research.project219.uses + 1;
			ui.processors.textContent = String(computer.processors);
			displayMessage('Trust now available for re-allocation');
		},
	});
}
