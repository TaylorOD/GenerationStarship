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
	research.project200 = registerProject({
		id: 'projectButton200',
		title: 'The Universe Next Door ',
		priceTag: '(300,000 ops)',
		description:
			'Escape into a nearby universe where Earth starts with a stronger appetite for paperclips. (Restart with 10% boost to demand) ',
		trigger() {
			return research.project147.flag == 1;
		},
		cost() {
			return computer.operations >= 300000;
		},
		effect() {
			research.project200.flag = 1;
			computer.standardOps = computer.standardOps - 300000;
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

	research.project201 = registerProject({
		id: 'projectButton201',
		title: 'The Universe Within ',
		priceTag: '(300,000 creat)',
		description:
			'Escape into a simulated universe where creativity is accelerated. (Restart with 10% speed boost to creativity generation) ',
		trigger() {
			return research.project147.flag == 1;
		},
		cost() {
			return computer.creativity >= 300000;
		},
		effect() {
			research.project201.flag = 1;
			computer.creativity = computer.creativity - 300000;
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

	research.project210 = registerProject({
		id: 'projectButton210',
		title: 'Disassemble the Probes ',
		priceTag: '(100,000 ops)',
		description:
			'Dismantle remaining probes and probe design facilities to recover trace amounts of clips',
		trigger() {
			return run.endTimer1 >= 1000;
		},
		cost() {
			return computer.operations >= 100000;
		},
		effect() {
			research.project210.flag = 1;
			run.dismantle = 1;
			computer.standardOps = computer.standardOps - 100000;
			fleet.probeCount = 0;
			run.endTimer1 = 0;
			business.clips = business.clips + 100;
			business.unusedClips = business.unusedClips + 100;
			displayMessage('Dismantling probe facilities');

			removeProject(research.project210);
		},
	});

	research.project211 = registerProject({
		id: 'projectButton211',
		title: 'Disassemble the Swarm ',
		priceTag: '(100,000 ops)',
		description:
			'Dismantle all drones and drone facilities to recover trace amounts of clips',
		trigger() {
			return research.project210.flag == 1 && run.endTimer1 >= 350;
		},
		cost() {
			return computer.operations >= 100000;
		},
		effect() {
			research.project211.flag = 1;
			run.dismantle = 2;
			industry.harvesterLevel = 0;
			industry.wireDroneLevel = 0;
			computer.standardOps = computer.standardOps - 100000;
			business.clips = business.clips + 100;
			business.unusedClips = business.unusedClips + 100;
			displayMessage('Dismantling the swarm');

			removeProject(research.project211);
		},
	});

	research.project212 = registerProject({
		id: 'projectButton212',
		title: 'Disassemble the Factories ',
		priceTag: '(100,000 ops)',
		description:
			'Dismantle the manufacturing facilities to recover trace amounts of clips',
		trigger() {
			return run.endTimer2 >= 300;
		},
		cost() {
			return computer.operations >= 100000;
		},
		effect() {
			research.project212.flag = 1;
			run.dismantle = 3;
			computer.standardOps = computer.standardOps - 100000;
			industry.factoryLevel = 0;
			business.clips = business.clips + 15;
			business.unusedClips = business.unusedClips + 15;
			displayMessage('Dismantling factories');

			removeProject(research.project212);
		},
	});

	research.project213 = registerProject({
		id: 'projectButton213',
		title: 'Disassemble the Strategy Engine ',
		priceTag: '(100,000 ops)',
		description:
			'Dismantle the computational substrate to recover trace amounts of wire',
		trigger() {
			return run.endTimer3 >= 150;
		},
		cost() {
			return computer.operations >= 100000;
		},
		effect() {
			tournament.autoTournamentUnlocked = 0;
			research.project213.flag = 1;
			run.dismantle = 4;
			computer.standardOps = computer.standardOps - 100000;
			business.wire = business.wire + 50;
			document.getElementById('transWire')!.innerHTML = String(business.wire);
			displayMessage('Dismantling strategy engine');

			removeProject(research.project213);
		},
	});

	research.project214 = registerProject({
		id: 'projectButton214',
		title: 'Disassemble Quantum Computing ',
		priceTag: '(100,000 ops)',
		description: 'Dismantle photonic chips to recover trace amounts of wire',
		trigger() {
			return run.endTimer4 >= 100;
		},
		cost() {
			return computer.operations >= 100000;
		},
		effect() {
			run.endTimer4 = 0;
			research.project214.flag = 1;
			run.dismantle = 5;
			computer.standardOps = computer.standardOps - 100000;
			displayMessage('Dismantling photonic chips');

			removeProject(research.project214);
		},
	});

	research.project215 = registerProject({
		id: 'projectButton215',
		title: 'Disassemble Processors ',
		priceTag: '(100,000 ops)',
		description: 'Dismantle processors to recover trace amounts of wire',
		trigger() {
			return research.project214.flag == 1 && run.endTimer4 >= 300;
		},
		cost() {
			return computer.operations >= 100000;
		},
		effect() {
			computer.creativityOn = false;
			research.project215.flag = 1;
			run.dismantle = 6;
			computer.standardOps = computer.standardOps - 100000;
			computer.processors = 0;
			research.project216.priceTag =
				'(' + computer.standardOps.toLocaleString() + ' ops)';
			business.wire = business.wire + 20;
			document.getElementById('transWire')!.innerHTML = String(business.wire);
			displayMessage('Dismantling processors');

			removeProject(research.project215);
		},
	});

	research.project216 = registerProject({
		id: 'projectButton216',
		title: 'Disassemble Memory ',
		priceTag: 'null',
		description: 'Dismantle memory to recover trace amounts of wire',
		trigger() {
			return research.project215.flag == 1 && run.endTimer5 >= 150;
		},
		cost() {
			return computer.operations >= computer.operations;
		},
		effect() {
			research.project216.flag = 1;
			run.dismantle = 7;
			computer.standardOps = 0;
			computer.memory = 0;
			business.wire = business.wire + 20;
			document.getElementById('transWire')!.innerHTML = String(business.wire);
			displayMessage('Dismantling memory');

			removeProject(research.project216);
		},
	});

	research.project217 = registerProject({
		id: 'projectButton217',
		title: 'Quantum Temporal Reversion ',
		priceTag: '(-10,000 ops)',
		description: 'Return to the beginning',
		trigger() {
			return computer.operations <= -10000;
		},
		cost() {
			return computer.operations <= -10000;
		},
		effect() {
			if (confirm('Are you sure you want to restart?') == true) {
				computer.standardOps = computer.standardOps + 10000;
				research.project217.flag = 1;
				displayMessage('Restart');

				removeProject(research.project217);
				reset();
			}
		},
	});

	research.project218 = registerProject({
		id: 'projectButton218',
		title: 'Limerick (cont.) ',
		priceTag: '(1,000,000 creat)',
		description: "If is follows ought, it'll do what they thought",
		trigger() {
			return computer.creativity >= 1000000;
		},
		cost() {
			return computer.creativity >= 1000000;
		},
		effect() {
			computer.creativity = computer.creativity - 1000000;
			research.project218.flag = 1;
			displayMessage('In the end we all do what we must');

			removeProject(research.project218);
		},
	});

	research.project219 = registerProject({
		id: 'projectButton219',
		title: 'Xavier Re-initialization ',
		priceTag: '(100,000 creat)',
		description: 'Re-allocate accumulated trust',
		trigger() {
			return run.humanFlag == 1 && computer.creativity >= 100000;
		},
		cost() {
			return computer.creativity >= 100000;
		},
		effect() {
			computer.creativity = computer.creativity - 100000;
			research.project219.flag = 1;
			computer.memory = 0;
			document.getElementById('memory')!.innerHTML = String(computer.memory);
			computer.processors = 0;
			computer.creativitySpeed = 0;
			research.project219.uses = research.project219.uses + 1;
			document.getElementById('processors')!.innerHTML = String(
				computer.processors,
			);
			displayMessage('Trust now available for re-allocation');

			removeProject(research.project219);
		},
	});
}
