import { host } from './ui.js';
import { advanceAutoTournament } from './tournaments.js';
import { countProbeTrust } from './probes.js';
import { checkForBattles } from './battles.js';
import { hideCreation, showWelcome, showDismantling } from './ending-view.js';
import { cadence, every } from './scheduler.js';
import { saves } from './save-keys.js';
import {
	run,
	business,
	computer,
	market,
	fleet,
	industry,
	research,
} from './state.js';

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
} from './probes.js';
import { acquireMatter, processMatter } from './drones.js';
import { refresh } from './refresh.js';
import { save, load } from './storage.js';
import { loadPrestige } from './reset.js';

export function initLoop() {
	run.welcomeMessage = 'Welcome to Universal Paperclips';
	run.welcomeIndex = 0;
	load();
	if (saves.getItem('savePrestige') != null) {
		loadPrestige();
		refresh();
	}

	run.autosaveTicks = 0;
	run.salesTicks = 0;
	every(tick, cadence.production);
	every(slowTick, cadence.sales);
}

function tick() {
	// The title card advances the milestone to 16. Credits keep their own clock.
	if (
		run.milestoneFlag < 16 &&
		(business.clips > 0 || run.ticks > 0 || business.margin != 0.25)
	) {
		run.ticks++;
	}

	if (run.welcomeIndex <= run.welcomeMessage.length) {
		showWelcome(run.welcomeMessage.substring(0, run.welcomeIndex));
		run.welcomeIndex++;
	}

	// Update clock in top right corner every 100 ms
	updateClock(run.ticks);

	milestoneCheck();
	advanceAutoTournament();
	countProbeTrust();
	updateControls();
	// These transitions appear on the next tick in the original game.
	computer.quantumFade -= 0.001;
	if (business.funds >= 5) business.autoClipperFlag = 1;
	if (run.humanFlag === 0) {
		market.investmentEngineFlag = 0;
		business.wireBuyerFlag = 0;
	}

	if (computer.compFlag == 1) {
		calculateOperations();
	}

	if (run.humanFlag == 1) {
		calculateTrust();
	}

	if (computer.quantumUnlocked == 1) {
		quantumCompute();
	}

	updateStats();
	manageProjects();
	milestoneCheck();

	// Clip Rate Tracker
	business.clipRateTracker++;
	if (business.clipRateTracker < 100) {
		const newClips = business.clips - business.previousClips;
		business.clipsThisSecond = business.clipsThisSecond + newClips;
		business.previousClips = business.clips;
	} else {
		business.clipRateTracker = 0;
		business.clipRate = business.clipsThisSecond;
		business.clipsThisSecond = 0;
	}

	// Stock Report
	if (market.investmentEngineFlag == 1) {
		market.stockReportCounter++;
		if (market.stockReportCounter >= 10000) {
			const lifetimeRevenue = formatWithCommas(
				market.ledger + market.portfolioValue,
			);
			displayMessage('Lifetime investment revenue report: $' + lifetimeRevenue);
			market.stockReportCounter = 0;
		}
	}

	// WireBuyer
	if (
		run.humanFlag == 1 &&
		business.wireBuyerFlag == 1 &&
		business.wireBuyerStatus == 1 &&
		business.wire <= 1
	) {
		buyWire();
	}

	// First, Explore
	if (fleet.probeCount >= 1) {
		exploreUniverse();
	}

	// Process matter before factory production.

	if (run.humanFlag == 0 && fleet.spaceFlag == 0) {
		updateDroneButtons();
	}

	if (run.humanFlag == 0) {
		updatePower();
		updateSwarm();
		acquireMatter();
		processMatter();
	}

	let factoryMultiplier = 1;

	if (industry.factoryBoost > 1) {
		factoryMultiplier = industry.factoryBoost * industry.factoryLevel;
	}

	if (run.dismantle < 4) {
		clipClick(
			industry.powerMultiplier *
				factoryMultiplier *
				(Math.floor(industry.factoryLevel) * industry.factoryRate),
		);
	}
	// Apply hazards before replication and drift.

	if (fleet.spaceFlag == 1) {
		if (fleet.probeCount < 0) {
			fleet.probeCount = 0;
		}

		encounterHazards();
		spawnFactories();
		spawnHarvesters();
		spawnWireDrones();
		spawnProbes();
		drift();
		checkForBattles();
	}

	// Auto-Clipper

	if (run.dismantle < 4) {
		clipClick(business.clipperBoost * (business.clipmakerLevel / 100));
		clipClick(business.megaClipperBoost * (business.megaClipperLevel * 5));
	}

	// Demand Curve

	if (run.humanFlag == 1) {
		business.marketing = Math.pow(1.1, business.marketingLevel - 1);
		business.demand =
			(0.8 / business.margin) *
			business.marketing *
			business.marketingEffectiveness *
			business.demandBoost;
		business.demand = business.demand + (business.demand / 10) * run.prestigeU;
	}

	// Creativity

	if (computer.creativityOn && computer.operations >= computer.memory * 1000) {
		calculateCreativity();
	}

	updateEnding();
}

function slowTick() {
	// Wire Price Fluctuation
	if (run.ticks > 0) {
		adjustWirePrice();
	} // Only if game has started

	// Sales Calculator
	if (run.humanFlag == 1) {
		if (Math.random() < business.demand / 100) {
			sellClips(Math.floor(0.7 * Math.pow(business.demand, 1.15)));
		}

		// Fire Once a Second
		run.salesTicks++;
		if (run.salesTicks >= 10) {
			calculateRev();
			run.salesTicks = 0;
		}
	}

	// Auto-Save (every 5 seconds)
	run.autosaveTicks++;
	if (run.autosaveTicks >= 50) {
		if (!host.replaying) save();
		run.autosaveTicks = 0;
	}
}

const chipTimes = [10, 60, 100, 130, 150, 160, 165, 169, 172, 174];
function updateEnding() {
	if (run.dismantle >= 5) {
		for (const chip of computer.qChips) chip.value = 0.5;
		if (chipTimes.includes(run.endTimer4)) business.wire++;
	}
	showDismantling(chipTimes);
	if (research.project148.flag == 1) {
		run.endTimer1++;
	}

	if (research.project211.flag == 1) {
		run.endTimer2++;
	}

	if (research.project212.flag == 1) {
		run.endTimer3++;
	}

	if (research.project213.flag == 1) {
		run.endTimer4++;
	}

	if (research.project215.flag == 1) {
		run.endTimer5++;
	}

	if (research.project216.flag == 1 && business.wire == 0) {
		run.endTimer6++;
	}

	if (run.endTimer6 >= 250) {
		hideCreation();
	}

	if (run.endTimer6 == 300 && run.milestoneFlag == 15) {
		displayMessage('');
	}
	if (run.endTimer6 == 310 && run.milestoneFlag == 15) {
		displayMessage('');
	}
	if (run.endTimer6 == 320 && run.milestoneFlag == 15) {
		displayMessage('');
	}
	if (run.endTimer6 == 330 && run.milestoneFlag == 15) {
		displayMessage('');
	}
	if (run.endTimer6 == 340 && run.milestoneFlag == 15) {
		displayMessage('');
	}
	if (run.endTimer6 == 350 && run.milestoneFlag == 15) {
		displayMessage('');
	}
	if (run.endTimer6 == 360 && run.milestoneFlag == 15) {
		displayMessage('');
	}
	if (run.endTimer6 == 370 && run.milestoneFlag == 15) {
		displayMessage('');
	}

	if (run.endTimer6 >= 500 && run.milestoneFlag == 15) {
		playThrenody();
		displayMessage('Universal Paperclips');
		run.milestoneFlag++;
	}

	if (run.endTimer6 >= 600 && run.milestoneFlag == 16) {
		displayMessage('a game by Frank Lantz');
		run.milestoneFlag++;
	}

	if (run.endTimer6 >= 700 && run.milestoneFlag == 17) {
		displayMessage('combat programming by Bennett Foddy');
		run.milestoneFlag++;
	}

	if (run.endTimer6 >= 800 && run.milestoneFlag == 18) {
		displayMessage(
			"'Riversong' by Tonto's Expanding Headband used by kind permission of Malcolm Cecil",
		);
		run.milestoneFlag++;
	}

	if (run.endTimer6 >= 900 && run.milestoneFlag == 19) {
		displayMessage(
			'Unofficial patch for speedrunning with dark mode by RandomDude',
		);
		run.milestoneFlag++;
	}

	if (run.endTimer6 === 950 && run.milestoneFlag === 20) {
		displayMessage('Mobile and modernization patch by Taylor Dorsett');
	}
	if (run.endTimer6 >= 1000 && run.milestoneFlag == 20) {
		displayMessage('© 2017 Everybody House Games');
		run.milestoneFlag++;
	}
}
