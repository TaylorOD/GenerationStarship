import { calculate } from './presentation.js';
import { industry, tournament as strategyState } from './state.js';
import { control } from './components.js';
import { revealGrid, revealResults } from './tournaments.js';
import { toggleWireBuyer, buyWire } from './wire.js';
import { computeQuantumOperations } from './quantum.js';
import { host } from './ui.js';
import { save } from './storage.js';
import {
	applyInvestmentRisk,
	investUpgrade,
	investDeposit,
	investWithdraw,
} from './investments.js';
import { toggleAutoTourney, newTourney, runTourney } from './tournaments.js';
import { clipClick, makeClipper, makeMegaClipper } from './clippers.js';
import {
	makeFactory,
	makeHarvester,
	makeWireDrone,
	harvesterReboot,
	wireDroneReboot,
	factoryReboot,
} from './factories.js';
import { synchSwarm, entertainSwarm } from './swarm.js';
import { makeFarm, farmReboot, makeBattery, batteryReboot } from './power.js';
import { buyAds, raisePrice, lowerPrice } from './sales.js';
import { addProc, addMem } from './computing.js';
import {
	increaseProbeTrust,
	increaseMaxTrust,
	adjustProbe as changeProbe,
	countProbeTrust,
	makeProbe,
} from './probes.js';
import { resetButtonClock } from './reset.js';

function adjustProbe(...args: Parameters<typeof changeProbe>) {
	changeProbe(...args);
	countProbeTrust();
	save();
}
const actions: Record<string, () => void> = {
	resetButtonClock,
	clipClick1: () => clipClick(1),
	makeFactory,
	factoryReboot,
	makeHarvester1: () => makeHarvester(1),
	makeHarvester10: () => makeHarvester(10),
	makeHarvester100: () => makeHarvester(100),
	makeHarvester1000: () => makeHarvester(1000),
	harvesterReboot,
	makeWireDrone1: () => makeWireDrone(1),
	makeWireDrone10: () => makeWireDrone(10),
	makeWireDrone100: () => makeWireDrone(100),
	makeWireDrone1000: () => makeWireDrone(1000),
	wireDroneReboot,
	makeProbe,
	lowerPrice,
	raisePrice,
	buyAds,
	toggleWireBuyer,
	buyWire,
	makeClipper,
	makeMegaClipper,
	addProc,
	addMem,
	entertainSwarm,
	synchSwarm,
	computeQuantumOperations,
	investDeposit,
	investWithdraw,
	investUpgrade,
	runTourney: () => {
		runTourney();
		save();
	},
	newTourney: () => {
		newTourney();
		save();
	},
	toggleAutoTourney: () => {
		toggleAutoTourney();
		save();
	},
	makeFarm1: () => makeFarm(1),
	makeFarm10: () => makeFarm(10),
	makeFarm100: () => makeFarm(100),
	farmReboot,
	makeBattery1: () => makeBattery(1),
	makeBattery10: () => makeBattery(10),
	makeBattery100: () => makeBattery(100),
	batteryReboot,
	lowerProbeSpeed: () => adjustProbe('Speed', -1),
	raiseProbeSpeed: () => adjustProbe('Speed', 1),
	lowerProbeNav: () => adjustProbe('Nav', -1),
	raiseProbeNav: () => adjustProbe('Nav', 1),
	lowerProbeRep: () => adjustProbe('Rep', -1),
	raiseProbeRep: () => adjustProbe('Rep', 1),
	lowerProbeHaz: () => adjustProbe('Haz', -1),
	raiseProbeHaz: () => adjustProbe('Haz', 1),
	lowerProbeFac: () => adjustProbe('Fac', -1),
	raiseProbeFac: () => adjustProbe('Fac', 1),
	lowerProbeHarv: () => adjustProbe('Harv', -1),
	raiseProbeHarv: () => adjustProbe('Harv', 1),
	lowerProbeWire: () => adjustProbe('Wire', -1),
	raiseProbeWire: () => adjustProbe('Wire', 1),
	lowerProbeCombat: () => adjustProbe('Combat', -1),
	raiseProbeCombat: () => adjustProbe('Combat', 1),
	increaseProbeTrust,
	increaseMaxTrust,
};

export function initActions() {
	document.getElementById('slider')!.addEventListener('change', () =>
		calculate(() => {
			industry.swarmSliderPosition = host.inputs.swarmBalance;
			save();
		}),
	);
	document.getElementById('stratPicker')!.addEventListener('change', () =>
		calculate(() => {
			strategyState.pick = host.inputs.strategy;
			save();
		}),
	);
	// Save a deliberate selection even if the player reloads before the next tick.
	document.getElementById('investStrat')!.addEventListener('change', () =>
		calculate(() => {
			applyInvestmentRisk();
			save();
		}),
	);
	document.addEventListener('keydown', (event) => {
		if (event.key !== 'Escape') return;
		for (const tip of document.querySelectorAll(
			'.toolTip,.toolTip2,.toolTip3',
		)) {
			if (tip.matches(':hover,:focus-within')) tip.classList.add('dismissed');
		}
	});
	for (const tip of document.querySelectorAll('.toolTip,.toolTip2,.toolTip3')) {
		for (const event of ['mouseenter', 'focusin'])
			tip.addEventListener(event, () => tip.classList.remove('dismissed'));
	}

	const clock = document.getElementById('readoutClock')!;
	clock.addEventListener('keydown', (event) => {
		if (event.key !== 'Enter' && event.key !== ' ') return;
		event.preventDefault();
		if (!event.repeat) clock.click();
	});

	const tournament = document.getElementById('tournamentStuff')!;
	const results = document.getElementById('tournamentResultsTable')!;
	const switchView = control('Show payoff grid', () => {
		calculate(strategyState.showingResults ? revealGrid : revealResults);
	});
	switchView.className = 'button2 payoffToggle';
	tournament.before(switchView);
	function syncView() {
		switchView.hidden = !strategyState.resultsFlag;
		switchView.textContent = !strategyState.showingResults
			? 'Show results'
			: 'Show payoff grid';
	}
	const reportObserver = new MutationObserver(syncView);
	reportObserver.observe(document.getElementById('btnNewTournament')!, {
		attributes: true,
		attributeFilter: ['disabled'],
	});
	reportObserver.observe(results, {
		attributes: true,
		attributeFilter: ['style'],
	});
	syncView();
	document
		.getElementById('tournamentStuff')!
		.addEventListener('mouseover', () => calculate(revealGrid));
	document
		.getElementById('tournamentStuff')!
		.addEventListener('mouseout', () => calculate(revealResults));
	for (const element of document.querySelectorAll<HTMLElement>(
		'[data-action]',
	)) {
		const action = actions[element.dataset.action!];
		element.addEventListener('click', () => calculate(action));
	}
}
