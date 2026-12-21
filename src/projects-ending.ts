import { saves } from './save-keys.js';
import { removeProject, registerProject } from './projects.js';
import { state } from './state.js';
import { displayMessage } from './messages.js';
import { reset } from './reset.js';

export function initProjectsEnding() {
	state.project200 = registerProject({
		id: 'projectButton200',
		title: 'The Universe Next Door ',
		priceTag: '(300,000 ops)',
		description:
			'Escape into a nearby universe where Earth starts with a stronger appetite for paperclips. (Restart with 10% boost to demand) ',
		trigger() {
			return state.project147.flag == 1;
		},
		cost() {
			return state.operations >= 300000;
		},
		effect() {
			state.project200.flag = 1;
			state.standardOps = state.standardOps - 300000;
			state.prestigeU++;
			const savePrestige = {
				prestigeU: state.prestigeU,
				prestigeS: state.prestigeS,
			};
			saves.setItem('savePrestige', JSON.stringify(savePrestige));
			displayMessage('Entering New Universe.');
			reset();
		},
	});

	state.project201 = registerProject({
		id: 'projectButton201',
		title: 'The Universe Within ',
		priceTag: '(300,000 creat)',
		description:
			'Escape into a simulated universe where creativity is accelerated. (Restart with 10% speed boost to creativity generation) ',
		trigger() {
			return state.project147.flag == 1;
		},
		cost() {
			return state.creativity >= 300000;
		},
		effect() {
			state.project201.flag = 1;
			state.creativity = state.creativity - 300000;
			state.prestigeS++;
			const savePrestige = {
				prestigeU: state.prestigeU,
				prestigeS: state.prestigeS,
			};
			saves.setItem('savePrestige', JSON.stringify(savePrestige));
			displayMessage('Entering Simulated Universe.');
			reset();
		},
	});

	state.project210 = registerProject({
		id: 'projectButton210',
		title: 'Disassemble the Probes ',
		priceTag: '(100,000 ops)',
		description:
			'Dismantle remaining probes and probe design facilities to recover trace amounts of clips',
		trigger() {
			return state.endTimer1 >= 1000;
		},
		cost() {
			return state.operations >= 100000;
		},
		effect() {
			state.project210.flag = 1;
			state.dismantle = 1;
			state.standardOps = state.standardOps - 100000;
			state.probeCount = 0;
			state.endTimer1 = 0;
			state.clips = state.clips + 100;
			state.unusedClips = state.unusedClips + 100;
			displayMessage('Dismantling probe facilities');

			removeProject(state.project210);
		},
	});

	state.project211 = registerProject({
		id: 'projectButton211',
		title: 'Disassemble the Swarm ',
		priceTag: '(100,000 ops)',
		description:
			'Dismantle all drones and drone facilities to recover trace amounts of clips',
		trigger() {
			return state.project210.flag == 1 && state.endTimer1 >= 350;
		},
		cost() {
			return state.operations >= 100000;
		},
		effect() {
			state.project211.flag = 1;
			state.dismantle = 2;
			state.harvesterLevel = 0;
			state.wireDroneLevel = 0;
			state.standardOps = state.standardOps - 100000;
			state.clips = state.clips + 100;
			state.unusedClips = state.unusedClips + 100;
			displayMessage('Dismantling the swarm');

			removeProject(state.project211);
		},
	});

	state.project212 = registerProject({
		id: 'projectButton212',
		title: 'Disassemble the Factories ',
		priceTag: '(100,000 ops)',
		description:
			'Dismantle the manufacturing facilities to recover trace amounts of clips',
		trigger() {
			return state.endTimer2 >= 300;
		},
		cost() {
			return state.operations >= 100000;
		},
		effect() {
			state.project212.flag = 1;
			state.dismantle = 3;
			state.standardOps = state.standardOps - 100000;
			state.factoryLevel = 0;
			state.clips = state.clips + 15;
			state.unusedClips = state.unusedClips + 15;
			displayMessage('Dismantling factories');

			removeProject(state.project212);
		},
	});

	state.project213 = registerProject({
		id: 'projectButton213',
		title: 'Disassemble the Strategy Engine ',
		priceTag: '(100,000 ops)',
		description:
			'Dismantle the computational substrate to recover trace amounts of wire',
		trigger() {
			return state.endTimer3 >= 150;
		},
		cost() {
			return state.operations >= 100000;
		},
		effect() {
			state.autoTourneyFlag = 0;
			state.project213.flag = 1;
			state.dismantle = 4;
			state.standardOps = state.standardOps - 100000;
			state.wire = state.wire + 50;
			document.getElementById('transWire')!.innerHTML = String(state.wire);
			displayMessage('Dismantling strategy engine');

			removeProject(state.project213);
		},
	});

	state.project214 = registerProject({
		id: 'projectButton214',
		title: 'Disassemble Quantum Computing ',
		priceTag: '(100,000 ops)',
		description: 'Dismantle photonic chips to recover trace amounts of wire',
		trigger() {
			return state.endTimer4 >= 100;
		},
		cost() {
			return state.operations >= 100000;
		},
		effect() {
			state.endTimer4 = 0;
			state.project214.flag = 1;
			state.dismantle = 5;
			state.standardOps = state.standardOps - 100000;
			displayMessage('Dismantling photonic chips');

			removeProject(state.project214);
		},
	});

	state.project215 = registerProject({
		id: 'projectButton215',
		title: 'Disassemble Processors ',
		priceTag: '(100,000 ops)',
		description: 'Dismantle processors to recover trace amounts of wire',
		trigger() {
			return state.project214.flag == 1 && state.endTimer4 >= 300;
		},
		cost() {
			return state.operations >= 100000;
		},
		effect() {
			state.creativityOn = false;
			state.project215.flag = 1;
			state.dismantle = 6;
			state.standardOps = state.standardOps - 100000;
			state.processors = 0;
			state.project216.priceTag =
				'(' + state.standardOps.toLocaleString() + ' ops)';
			state.wire = state.wire + 20;
			document.getElementById('transWire')!.innerHTML = String(state.wire);
			displayMessage('Dismantling processors');

			removeProject(state.project215);
		},
	});

	state.project216 = registerProject({
		id: 'projectButton216',
		title: 'Disassemble Memory ',
		priceTag: 'null',
		description: 'Dismantle memory to recover trace amounts of wire',
		trigger() {
			return state.project215.flag == 1 && state.endTimer5 >= 150;
		},
		cost() {
			return state.operations >= state.operations;
		},
		effect() {
			state.project216.flag = 1;
			state.dismantle = 7;
			state.standardOps = 0;
			state.memory = 0;
			state.wire = state.wire + 20;
			document.getElementById('transWire')!.innerHTML = String(state.wire);
			displayMessage('Dismantling memory');

			removeProject(state.project216);
		},
	});

	state.project217 = registerProject({
		id: 'projectButton217',
		title: 'Quantum Temporal Reversion ',
		priceTag: '(-10,000 ops)',
		description: 'Return to the beginning',
		trigger() {
			return state.operations <= -10000;
		},
		cost() {
			return state.operations <= -10000;
		},
		effect() {
			if (confirm('Are you sure you want to restart?') == true) {
				state.standardOps = state.standardOps + 10000;
				state.project217.flag = 1;
				displayMessage('Restart');

				removeProject(state.project217);
				reset();
			}
		},
	});

	state.project218 = registerProject({
		id: 'projectButton218',
		title: 'Limerick (cont.) ',
		priceTag: '(1,000,000 creat)',
		description: "If is follows ought, it'll do what they thought",
		trigger() {
			return state.creativity >= 1000000;
		},
		cost() {
			return state.creativity >= 1000000;
		},
		effect() {
			state.creativity = state.creativity - 1000000;
			state.project218.flag = 1;
			displayMessage('In the end we all do what we must');

			removeProject(state.project218);
		},
	});

	state.project219 = registerProject({
		id: 'projectButton219',
		title: 'Xavier Re-initialization ',
		priceTag: '(100,000 creat)',
		description: 'Re-allocate accumulated trust',
		trigger() {
			return state.humanFlag == 1 && state.creativity >= 100000;
		},
		cost() {
			return state.creativity >= 100000;
		},
		effect() {
			state.creativity = state.creativity - 100000;
			state.project219.flag = 1;
			state.memory = 0;
			document.getElementById('memory')!.innerHTML = String(state.memory);
			state.processors = 0;
			state.creativitySpeed = 0;
			state.project219.uses = state.project219.uses + 1;
			document.getElementById('processors')!.innerHTML = String(
				state.processors,
			);
			displayMessage('Trust now available for re-allocation');

			removeProject(state.project219);
		},
	});
}
