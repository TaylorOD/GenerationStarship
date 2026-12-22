import { calculate } from './presentation.js';
import { startGame } from './simulation.js';
import { browser } from './browser.js';
import { initActions } from './actions.js';
import { AwayClock } from './away-clock.js';
import { useClock } from './scheduler.js';
import { mountProgress } from './progress.js';
const clock = new AwayClock();
useClock(clock);
calculate(() => startGame(browser));
initActions();

import { mountMobile } from './mobile.js';
mountMobile();

import { mountHistory } from './history.js';
mountHistory();

import { connectAnnouncements } from './announcements.js';
connectAnnouncements();

import { mountTransfer } from './save-controls.js';
mountTransfer();
mountProgress(clock);
