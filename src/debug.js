import { saves } from './save-keys.js';
import { state } from './state.js';
import { ui } from './ui.js';
import { hypnoDroneEvent } from './messages.js';
import { formatWithCommas } from './currency.js';
import { refresh } from './refresh.js';

export function cheatPrestigeU() {
	state.prestigeU++;
	const savePrestige = {
		prestigeU: state.prestigeU,
		prestigeS: state.prestigeS,
	};
	saves.setItem('savePrestige', JSON.stringify(savePrestige));
	refresh();
}

export function cheatPrestigeS() {
	state.prestigeS++;
	const savePrestige = {
		prestigeU: state.prestigeU,
		prestigeS: state.prestigeS,
	};
	saves.setItem('savePrestige', JSON.stringify(savePrestige));
	refresh();
}

export function setB() {
	state.battleNumbers[1] = 7;
}

export function cheatClips() {
	state.clips = state.clips + 100000000;
	state.unusedClips = state.unusedClips + 100000000;
	//displayMessage("you just cheated");
}

export function cheatMoney() {
	state.funds = state.funds + 10000000;
	ui.funds.innerHTML = formatWithCommas(state.funds, 2);
	//displayMessage("LIZA just cheated");
}

export function cheatTrust() {
	state.trust = state.trust + 1;
	//displayMessage("Hilary is nice. Also, Liza just cheated");
}

export function cheatOps() {
	state.standardOps = state.standardOps + 10000;
	//displayMessage("you just cheated, Liza");
}

export function cheatCreat() {
	state.creativityOn = 1;
	state.creativity = state.creativity + 1000;
	//displayMessage("Liza just cheated. Very creative!");
}

export function cheatYomi() {
	state.yomi = state.yomi + 1000000;
	ui.yomiDisplay.innerHTML = formatWithCommas(state.yomi);
	//displayMessage("you just cheated");
}

export function cheatHypno() {
	hypnoDroneEvent();
}

export function zeroMatter() {
	state.availableMatter = 0;
	//displayMessage("you just cheated");
}
