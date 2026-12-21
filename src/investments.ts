import { state } from './state.js';
import { ui } from './ui.js';
import { displayMessage } from './messages.js';
import { formatWithCommas } from './currency.js';

export function investUpgrade() {
	state.yomi = state.yomi - state.investUpgradeCost;
	state.investLevel++;
	ui.investmentLevel.innerHTML = String(state.investLevel);
	state.stockGainThreshold = state.stockGainThreshold + 0.01;
	state.investUpgradeCost = Math.floor(
		Math.pow(state.investLevel + 1, Math.E) * 100,
	);
	ui.investUpgradeCost.innerHTML = String(
		formatWithCommas(state.investUpgradeCost),
	);
	ui.yomiDisplay.innerHTML = String(formatWithCommas(state.yomi));
	displayMessage(
		'Investment engine upgraded, expected profit/loss ratio now ' +
			state.stockGainThreshold,
	);
}

export function investDeposit() {
	state.ledger = state.ledger - Math.floor(state.funds);
	state.bankroll = Math.floor(state.bankroll + state.funds);
	state.funds = 0;
	ui.investmentBankroll.innerHTML = String(formatWithCommas(state.bankroll));
	ui.funds.innerHTML = String(formatWithCommas(state.funds, 2));
	ui.portValue.innerHTML = String(formatWithCommas(state.portTotal));
}

export function investWithdraw() {
	state.ledger = state.ledger + state.bankroll;
	state.funds = state.funds + state.bankroll;
	state.bankroll = 0;
	ui.investmentBankroll.innerHTML = String(formatWithCommas(state.bankroll));
	ui.funds.innerHTML = String(formatWithCommas(state.funds, 2));
	ui.portValue.innerHTML = String(formatWithCommas(state.portTotal));
}

export function stockShop() {
	let budget = Math.ceil(state.portTotal / state.riskiness);
	const r = 11 - state.riskiness;
	let reserves = Math.ceil(state.portTotal / r);
	if (state.riskiness == 1) {
		reserves = 0;
	}

	if (
		state.bankroll - budget < reserves &&
		state.riskiness == 1 &&
		state.bankroll > state.portTotal / 10
	) {
		budget = state.bankroll;
	} else if (state.bankroll - budget < reserves && state.riskiness == 1) {
		budget = 0;
	} else if (state.bankroll - budget < reserves) {
		budget = state.bankroll - reserves;
	}

	if (
		state.portfolioSize < state.maxPort &&
		state.bankroll >= 5 &&
		budget >= 1 &&
		state.bankroll - budget >= reserves
	) {
		if (Math.random() < 0.25) {
			createStock(budget);
		}
	}
}

export function createStock(dollars: number) {
	state.stockID++;
	const sym = generateSymbol();
	const roll = Math.random();
	let pri;
	if (roll > 0.99) {
		pri = Math.ceil(Math.random() * 3000);
	} else if (roll > 0.85) {
		pri = Math.ceil(Math.random() * 500);
	} else if (roll > 0.6) {
		pri = Math.ceil(Math.random() * 150);
	} else if (roll > 0.2) {
		pri = Math.ceil(Math.random() * 50);
	} else {
		pri = Math.ceil(Math.random() * 15);
	}

	if (pri > dollars) {
		pri = Math.ceil(dollars * roll);
	}

	let amt = Math.floor(dollars / pri);
	if (amt > 1000000) {
		amt = 1000000;
	}

	const newStock = {
		id: state.stockID,
		symbol: sym,
		price: pri,
		amount: amt,
		total: pri * amt,
		profit: 0,
		age: 0,
	};

	state.stocks.push(newStock);
	state.portfolioSize = state.stocks.length;
	state.bankroll = state.bankroll - pri * amt;
	ui.investmentBankroll.innerHTML = String(formatWithCommas(state.bankroll));
	ui.secValue.innerHTML = String(formatWithCommas(state.secTotal));
	ui.portValue.innerHTML = String(formatWithCommas(state.portTotal));
}

export function sellStock() {
	state.bankroll = state.bankroll + state.stocks[0].total;
	ui.investmentBankroll.innerHTML = String(formatWithCommas(state.bankroll));
	ui.secValue.innerHTML = String(formatWithCommas(state.secTotal));
	ui.portValue.innerHTML = String(formatWithCommas(state.portTotal));
	state.stocks.splice(0, 1);
	state.portfolioSize = state.stocks.length;
}

export function generateSymbol() {
	let ltrNum = 0;
	const x = Math.random();
	if (x <= 0.01) {
		ltrNum = 1;
	} else if (x <= 0.1) {
		ltrNum = 2;
	} else if (x <= 0.4) {
		ltrNum = 3;
	} else {
		ltrNum = 4;
	}

	const y = Math.floor(Math.random() * 26);
	let name = state.alphabet[y];

	for (let i = 1; i < ltrNum; i++) {
		const z = Math.floor(Math.random() * 26);
		name = name.concat(state.alphabet[z]);
	}
	return name;
}

export function updateStocks() {
	for (let i = 0; i < state.portfolioSize; i++) {
		state.stocks[i].age = state.stocks[i].age + 1;
		if (Math.random() < 0.6) {
			let gain = true;
			if (Math.random() > state.stockGainThreshold) {
				gain = false;
			}

			const currentPrice = state.stocks[i].price;
			const delta = Math.ceil(
				(Math.random() * currentPrice) / (4 * state.riskiness),
			);

			if (gain) {
				state.stocks[i].price = state.stocks[i].price + delta;
			} else {
				state.stocks[i].price = state.stocks[i].price - delta;
			}

			if (state.stocks[i].price == 0 && Math.random() > 0.24) {
				state.stocks[i].price = 1;
			}

			state.stocks[i].total = state.stocks[i].price * state.stocks[i].amount;

			if (gain) {
				state.stocks[i].profit =
					state.stocks[i].profit + delta * state.stocks[i].amount;
			} else {
				state.stocks[i].profit =
					state.stocks[i].profit - delta * state.stocks[i].amount;
			}
		}
	}
}

export function initInvestments() {
	//INVESTMENTS
	state.stocks = [];
	state.alphabet = [
		'A',
		'B',
		'C',
		'D',
		'E',
		'F',
		'G',
		'H',
		'I',
		'J',
		'K',
		'L',
		'M',
		'N',
		'O',
		'P',
		'Q',
		'R',
		'S',
		'T',
		'U',
		'V',
		'W',
		'X',
		'Y',
		'Z',
	];
	state.portfolioSize = 0;
	state.stockID = 0;
	state.secTotal = 0;
	state.portTotal = 0;
	state.sellDelay = 0;
	state.riskiness = 5;
	state.maxPort = 5;
	state.m = 0;
	state.investLevel = 0;
	state.investUpgradeCost = 100;
	state.stockGainThreshold = 0.5;
	state.ledger = 0;
	state.stockReportCounter = 0;

	// Stock List Display Routine
	window.setInterval(function () {
		if (ui.investStrat.value == 'low') {
			state.riskiness = 7;
		} else if (ui.investStrat.value == 'med') {
			state.riskiness = 5;
		} else {
			state.riskiness = 1;
		}

		state.m = 0;

		for (let i = 0; i < state.portfolioSize; i++) {
			state.m = state.m + state.stocks[i].total;
		}

		state.secTotal = state.m;

		state.portTotal = state.bankroll + state.secTotal;

		ui.secValue.innerHTML = String(formatWithCommas(state.secTotal));
		ui.portValue.innerHTML = String(formatWithCommas(state.portTotal));

		state.portfolioSize = state.stocks.length;

		for (let i = 1; i <= state.portfolioSize; i++) {
			const s = i - 1;
			state.stockSymbolElements[i - 1].innerHTML = String(
				state.stocks[s].symbol,
			);
			state.stockAmountElements[i - 1].innerHTML = String(
				Math.ceil(state.stocks[s].amount),
			);
			state.stockPriceElements[i - 1].innerHTML = String(
				Math.ceil(state.stocks[s].price),
			);
			state.stockTotalElements[i - 1].innerHTML = String(
				Math.ceil(state.stocks[s].total),
			);
			state.stockProfitElements[i - 1].innerHTML = String(
				Math.ceil(state.stocks[s].profit),
			);
		}

		const firstBlankSlot = state.portfolioSize + 1;

		for (let i = firstBlankSlot; i < 5; i++) {
			state.stockSymbolElements[i].innerHTML = '&nbsp';
			state.stockAmountElements[i].innerHTML = '&nbsp';
			state.stockPriceElements[i].innerHTML = '&nbsp';
			state.stockTotalElements[i].innerHTML = '&nbsp';
			state.stockProfitElements[i].innerHTML = '&nbsp';
		}
	}, 100);
	window.setInterval(function () {
		if (state.humanFlag == 1) {
			stockShop();
		}
	}, 1000);
	window.setInterval(function () {
		state.sellDelay = state.sellDelay + 1;

		if (
			state.portfolioSize > 0 &&
			state.sellDelay >= 5 &&
			Math.random() <= 0.3 &&
			state.humanFlag == 1
		) {
			sellStock();
			state.sellDelay = 0;
		}

		if (state.portfolioSize > 0 && state.humanFlag == 1) {
			updateStocks();
		}
	}, 2500);
}
