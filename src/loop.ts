import { saves } from './save-keys.js';
import { state } from './state.js';
import { ui } from './ui.js';
import { playThrenody } from './audio.js';
import { adjustWirePrice, buyWire } from './wire.js';
import { quantumCompute } from './quantum.js';
import { manageProjects } from './projects.js';
import { displayMessage } from './messages.js';
import { updateControls } from './controls.js';
import { clipClick } from './clippers.js';
import { updateDroneButtons } from './factories.js';
import { updateSwarm } from './swarm.js';
import { updatePower } from './power.js';
import { sellClips } from './sales.js';
import { updateStats } from './statistics.js';
import { formatWithCommas } from './currency.js';
import { calculateRev } from './earnings.js';
import { calculateCreativity } from './creativity.js';
import { calculateTrust, calculateOperations } from './computing.js';
import { milestoneCheck } from './milestones.js';
import { updateClock } from './clock.js';
import {
	spawnProbes,
	exploreUniverse,
	encounterHazards,
	spawnFactories,
	spawnHarvesters,
	spawnWireDrones,
	drift,
	war,
} from './probes.js';
import { acquireMatter, processMatter } from './drones.js';
import { refresh } from './refresh.js';
import { save, load } from './storage.js';
import { loadPrestige } from './reset.js';

export function initLoop() {
	// CHECK FOR SAVES
	if (saves.getItem('saveGame') != null) {
		load();
	}
	if (saves.getItem('savePrestige') != null) {
		loadPrestige();
		refresh();
	}

	state.welcomeMsg = 'Welcome to Universal Paperclips';
	state.welcomeIdx = 0;

	state.saveTimer = 0;
	state.secTimer = 0;
	window.setInterval(tick, 10);
	window.setInterval(slowTick, 100);
}

function tick() {
	if (state.clips > 0 || state.ticks > 0 || state.margin != 0.25) {
		state.ticks++;
	}

	if (state.welcomeIdx <= state.welcomeMsg.length) {
		ui.readout1.innerHTML = String(
			state.welcomeMsg.substring(0, state.welcomeIdx),
		);
		state.welcomeIdx++;
	}

	// Update clock in top right corner every 100 ms
	updateClock(state.ticks);

	milestoneCheck();
	updateControls();

	if (state.compFlag == 1) {
		calculateOperations();
	}

	if (state.humanFlag == 1) {
		calculateTrust();
	}

	if (state.qFlag == 1) {
		quantumCompute();
	}

	updateStats();
	manageProjects();
	milestoneCheck();

	// Clip Rate Tracker
	state.clipRateTracker++;
	if (state.clipRateTracker < 100) {
		const cr = state.clips - state.prevClips;
		state.clipRateTemp = state.clipRateTemp + cr;
		state.prevClips = state.clips;
	} else {
		state.clipRateTracker = 0;
		state.clipRate = state.clipRateTemp;
		state.clipRateTemp = 0;
	}

	// Stock Report
	if (state.investmentEngineFlag == 1) {
		state.stockReportCounter++;
		if (state.stockReportCounter >= 10000) {
			const r = formatWithCommas(state.ledger + state.portTotal);
			displayMessage('Lifetime investment revenue report: $' + r);
			state.stockReportCounter = 0;
		}
	}

	// WireBuyer
	if (
		state.humanFlag == 1 &&
		state.wireBuyerFlag == 1 &&
		state.wireBuyerStatus == 1 &&
		state.wire <= 1
	) {
		buyWire();
	}

	// First, Explore
	if (state.probeCount >= 1) {
		exploreUniverse();
	}

	// Process matter before factory production.

	if (state.humanFlag == 0 && state.spaceFlag == 0) {
		updateDroneButtons();
	}

	if (state.humanFlag == 0) {
		updatePower();
		updateSwarm();
		acquireMatter();
		processMatter();
	}

	let factoryMultiplier = 1;

	if (state.factoryBoost > 1) {
		factoryMultiplier = state.factoryBoost * state.factoryLevel;
	}

	if (state.dismantle < 4) {
		clipClick(
			state.powMod *
				factoryMultiplier *
				(Math.floor(state.factoryLevel) * state.factoryRate),
		);
	}
	// Apply hazards before replication and drift.

	if (state.spaceFlag == 1) {
		if (state.probeCount < 0) {
			state.probeCount = 0;
		}

		encounterHazards();
		spawnFactories();
		spawnHarvesters();
		spawnWireDrones();
		spawnProbes();
		drift();
		war();
	}

	// Auto-Clipper

	if (state.dismantle < 4) {
		clipClick(state.clipperBoost * (state.clipmakerLevel / 100));
		clipClick(state.megaClipperBoost * (state.megaClipperLevel * 5));
	}

	// Demand Curve

	if (state.humanFlag == 1) {
		state.marketing = Math.pow(1.1, state.marketingLvl - 1);
		state.demand =
			(0.8 / state.margin) *
			state.marketing *
			state.marketingEffectiveness *
			state.demandBoost;
		state.demand = state.demand + (state.demand / 10) * state.prestigeU;
	}

	// Creativity

	if (state.creativityOn && state.operations >= state.memory * 1000) {
		calculateCreativity();
	}

	updateEnding();
}

function slowTick() {
	// Wire Price Fluctuation
	if (state.ticks > 0) {
		adjustWirePrice();
	} // Only if game has started

	// Sales Calculator
	if (state.humanFlag == 1) {
		if (Math.random() < state.demand / 100) {
			sellClips(Math.floor(0.7 * Math.pow(state.demand, 1.15)));
		}

		// Fire Once a Second
		state.secTimer++;
		if (state.secTimer >= 10) {
			calculateRev();
			state.secTimer = 0;
		}
	}

	// Auto-Save (every 5 seconds)
	state.saveTimer++;
	if (state.saveTimer >= 50) {
		save();
		state.saveTimer = 0;
	}
}

function updateEnding() {
	if (state.dismantle >= 1) {
		ui.probeDesignDiv.style.display = 'none';
		if (state.endTimer1 >= 50) {
			ui.increaseProbeTrustDiv.style.display = 'none';
		}

		if (state.endTimer1 >= 100) {
			ui.increaseMaxTrustDiv.style.display = 'none';
		}

		if (state.endTimer1 >= 150) {
			ui.spaceDiv.style.display = 'none';
		}

		if (state.endTimer1 >= 175) {
			ui.battleCanvasDiv.style.display = 'none';
		}

		if (state.endTimer1 >= 190) {
			ui.honorDiv.style.display = 'none';
		}
	}

	if (state.dismantle >= 2) {
		ui.wireProductionDiv.style.display = 'none';
		ui.wireTransDiv.style.display = '';

		if (state.endTimer2 >= 50) {
			ui.swarmGiftDiv.style.display = 'none';
		}

		if (state.endTimer2 >= 100) {
			ui.swarmEngine.style.display = 'none';
		}

		if (state.endTimer2 >= 150) {
			ui.swarmSliderDiv.style.display = 'none';
		}
	}

	if (state.dismantle >= 3) {
		ui.factoryDivSpace.style.display = 'none';
		ui.clipsPerSecDiv.style.display = 'none';
		ui.tothDiv.style.display = 'none';
	}

	if (state.dismantle >= 4) {
		ui.strategyEngine.style.display = 'none';
		ui.tournamentManagement.style.display = 'none';
	}

	if (state.dismantle >= 5) {
		ui.btnQcompute.style.display = 'none';

		for (let i = 0; i < state.qChips.length; i++) {
			state.qChips[i].value = 0.5;
			state.qChipsElements[i].style.opacity = String(state.qChips[i].value);
		}

		if (state.endTimer4 == 10) {
			state.wire = state.wire + 1;
			ui.transWire.innerHTML = String(formatWithCommas(state.wire));
		}

		if (state.endTimer4 >= 10) {
			state.qChipsElements[9].style.display = 'none';
		}

		if (state.endTimer4 == 60) {
			state.wire = state.wire + 1;
			ui.transWire.innerHTML = String(formatWithCommas(state.wire));
		}

		if (state.endTimer4 >= 60) {
			state.qChipsElements[8].style.display = 'none';
		}

		if (state.endTimer4 == 100) {
			state.wire = state.wire + 1;
			ui.transWire.innerHTML = String(formatWithCommas(state.wire));
		}

		if (state.endTimer4 >= 100) {
			state.qChipsElements[7].style.display = 'none';
		}

		if (state.endTimer4 == 130) {
			state.wire = state.wire + 1;
			ui.transWire.innerHTML = String(formatWithCommas(state.wire));
		}

		if (state.endTimer4 >= 130) {
			state.qChipsElements[6].style.display = 'none';
		}

		if (state.endTimer4 == 150) {
			state.wire = state.wire + 1;
			ui.transWire.innerHTML = String(formatWithCommas(state.wire));
		}

		if (state.endTimer4 >= 150) {
			state.qChipsElements[5].style.display = 'none';
		}

		if (state.endTimer4 == 160) {
			state.wire = state.wire + 1;
			ui.transWire.innerHTML = String(formatWithCommas(state.wire));
		}

		if (state.endTimer4 >= 160) {
			state.qChipsElements[4].style.display = 'none';
		}

		if (state.endTimer4 == 165) {
			state.wire = state.wire + 1;
		}

		if (state.endTimer4 >= 165) {
			state.qChipsElements[3].style.display = 'none';
		}

		if (state.endTimer4 == 169) {
			state.wire = state.wire + 1;
			ui.transWire.innerHTML = String(formatWithCommas(state.wire));
		}

		if (state.endTimer4 >= 169) {
			state.qChipsElements[2].style.display = 'none';
		}

		if (state.endTimer4 == 172) {
			state.wire = state.wire + 1;
			ui.transWire.innerHTML = String(formatWithCommas(state.wire));
		}

		if (state.endTimer4 >= 172) {
			state.qChipsElements[1].style.display = 'none';
		}

		if (state.endTimer4 == 174) {
			state.wire = state.wire + 1;
			ui.transWire.innerHTML = String(formatWithCommas(state.wire));
		}

		if (state.endTimer4 >= 174) {
			state.qChipsElements[0].style.display = 'none';
		}

		if (state.endTimer4 >= 250) {
			ui.qComputing.style.display = 'none';
		}
	}

	if (state.dismantle >= 6) {
		ui.processorDisplay.style.display = 'none';
	}

	if (state.dismantle >= 7) {
		ui.compDiv.style.display = 'none';
		ui.projectsDiv.style.display = 'none';
	}

	if (state.project148.flag == 1) {
		state.endTimer1++;
	}

	if (state.project211.flag == 1) {
		state.endTimer2++;
	}

	if (state.project212.flag == 1) {
		state.endTimer3++;
	}

	if (state.project213.flag == 1) {
		state.endTimer4++;
	}

	if (state.project215.flag == 1) {
		state.endTimer5++;
	}

	if (state.project216.flag == 1 && state.wire == 0) {
		state.endTimer6++;
	}

	if (state.endTimer6 >= 250) {
		ui.creationDiv.style.display = 'none';
	}

	if (state.endTimer6 == 300 && state.milestoneFlag == 15) {
		displayMessage('');
	}
	if (state.endTimer6 == 310 && state.milestoneFlag == 15) {
		displayMessage('');
	}
	if (state.endTimer6 == 320 && state.milestoneFlag == 15) {
		displayMessage('');
	}
	if (state.endTimer6 == 330 && state.milestoneFlag == 15) {
		displayMessage('');
	}
	if (state.endTimer6 == 340 && state.milestoneFlag == 15) {
		displayMessage('');
	}
	if (state.endTimer6 == 350 && state.milestoneFlag == 15) {
		displayMessage('');
	}
	if (state.endTimer6 == 360 && state.milestoneFlag == 15) {
		displayMessage('');
	}
	if (state.endTimer6 == 370 && state.milestoneFlag == 15) {
		displayMessage('');
	}

	if (state.endTimer6 >= 500 && state.milestoneFlag == 15) {
		playThrenody();
		displayMessage('Universal Paperclips');
		state.milestoneFlag++;
	}

	if (state.endTimer6 >= 600 && state.milestoneFlag == 16) {
		displayMessage('a game by Frank Lantz');
		state.milestoneFlag++;
	}

	if (state.endTimer6 >= 700 && state.milestoneFlag == 17) {
		displayMessage('combat programming by Bennett Foddy');
		state.milestoneFlag++;
	}

	if (state.endTimer6 >= 800 && state.milestoneFlag == 18) {
		displayMessage(
			"'Riversong' by Tonto's Expanding Headband used by kind permission of Malcolm Cecil",
		);
		state.milestoneFlag++;
	}

	if (state.endTimer6 >= 900 && state.milestoneFlag == 19) {
		displayMessage(
			'Unofficial patch for speedrunning with dark mode by RandomDude',
		);
		state.milestoneFlag++;
	}

	if (state.endTimer6 >= 1000 && state.milestoneFlag == 20) {
		displayMessage('&#169; 2017 Everybody House Games');
		state.milestoneFlag++;
	}
}
