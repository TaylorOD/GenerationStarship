import { startGame } from './simulation.js';
import { browser } from './browser.js';
import { initActions } from './actions.js';
startGame(browser);
initActions();

import { mountMobile } from './mobile.js';
mountMobile();

import { mountHistory } from './history.js';
mountHistory();

import { connectAnnouncements } from './announcements.js';
connectAnnouncements();
