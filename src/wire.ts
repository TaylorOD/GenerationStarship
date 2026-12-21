import { state } from './state.js';
import { ui } from './ui.js';
import { formatWithCommas } from './currency.js';

// Wire
export function adjustWirePrice() {
	state.wirePriceTimer++;

	if (state.wirePriceTimer > 250 && state.wireBasePrice > 15) {
		state.wireBasePrice = state.wireBasePrice - state.wireBasePrice / 1000;
		state.wirePriceTimer = 0;
	}

	if (Math.random() < 0.015) {
		state.wirePriceCounter++;
		const wireAdjust = 6 * Math.sin(state.wirePriceCounter);
		state.wireCost = Math.ceil(state.wireBasePrice + wireAdjust);
		ui.wireCost.innerHTML = String(state.wireCost);
	}
}

export function toggleWireBuyer() {
	if (state.wireBuyerStatus == 1) {
		state.wireBuyerStatus = 0;
		ui.wireBuyerStatus.innerHTML = 'OFF';
	} else {
		state.wireBuyerStatus = 1;
		ui.wireBuyerStatus.innerHTML = 'ON';
	}
}

export function buyWire() {
	if (state.funds >= state.wireCost) {
		state.wirePriceTimer = 0;
		state.wire = state.wire + state.wireSupply;
		state.funds = state.funds - state.wireCost;
		state.wirePurchase = state.wirePurchase + 1;
		state.wireBasePrice = state.wireBasePrice + 0.05;
		ui.wire.innerHTML = String(formatWithCommas(Math.floor(state.wire)));
		ui.funds.innerHTML = String(formatWithCommas(state.funds, 2));
	}
}
