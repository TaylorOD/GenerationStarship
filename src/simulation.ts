import { initBattles } from './battles.js';
import { initBattleDisplay } from './battle-display.js';
import { initDefaults } from './defaults.js';
import { initProjectsEarly } from './projects-early.js';
import { initProjectsIndustry } from './projects-industry.js';
import { initProjectsExpansion } from './projects-expansion.js';
import { initProjectsSpace } from './projects-space.js';
import { initProjectsEnding } from './projects-ending.js';
import { initElements } from './elements.js';
import { initQuantum } from './quantum.js';
import { initMessages } from './messages.js';
import { initInvestments } from './investments.js';
import { initStrategy } from './strategy.js';
import { initTournaments } from './tournaments.js';
import { initClippers } from './clippers.js';
import { initFactories } from './factories.js';
import { initSwarm } from './swarm.js';
import { initPower } from './power.js';
import { initEarnings } from './earnings.js';
import { initClock } from './clock.js';
import { initProbes } from './probes.js';
import { initLoop } from './loop.js';
import { configure, type Platform } from './ui.js';
export function startGame(host: Platform) {
	configure(host);

	// Project order is part of the save format. Start the timers after setup.
	initBattles();
	initBattleDisplay();
	initDefaults();
	initProjectsEarly();
	initProjectsIndustry();
	initProjectsExpansion();
	initProjectsSpace();
	initProjectsEnding();
	initElements();
	initQuantum();
	initMessages();
	initInvestments();
	initStrategy();
	initTournaments();
	initClippers();
	initFactories();
	initSwarm();
	initPower();
	initEarnings();
	initClock();
	initProbes();

	initLoop();
}
