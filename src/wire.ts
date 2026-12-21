import { ui } from './ui.js';
import { business } from './state.js';

import { formatWithCommas } from './currency.js';

// Wire
export function adjustWirePrice() {
	business.wirePriceTimer++;

	if (business.wirePriceTimer > 250 && business.wireBasePrice > 15) {
		business.wireBasePrice =
			business.wireBasePrice - business.wireBasePrice / 1000;
		business.wirePriceTimer = 0;
	}

	if (Math.random() < 0.015) {
		business.wirePriceCounter++;
		const wireAdjust = 6 * Math.sin(business.wirePriceCounter);
		business.wireCost = Math.ceil(business.wireBasePrice + wireAdjust);
		ui.wireCost.textContent = String(business.wireCost);
	}
}

export function toggleWireBuyer() {
	if (business.wireBuyerStatus == 1) {
		business.wireBuyerStatus = 0;
		ui.wireBuyerStatus.textContent = 'OFF';
	} else {
		business.wireBuyerStatus = 1;
		ui.wireBuyerStatus.textContent = 'ON';
	}
}

export function buyWire() {
	if (business.funds >= business.wireCost) {
		business.wirePriceTimer = 0;
		business.wire = business.wire + business.wireSupply;
		business.funds = business.funds - business.wireCost;
		business.wirePurchase = business.wirePurchase + 1;
		business.wireBasePrice = business.wireBasePrice + 0.05;
		ui.wire.textContent = String(formatWithCommas(Math.floor(business.wire)));
		ui.funds.textContent = String(formatWithCommas(business.funds, 2));
	}
}
