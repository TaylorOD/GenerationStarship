import { host, ui } from './ui.js';
import { cadence, every } from './scheduler.js';
import { tournament, market, business, run } from './state.js';

import { displayMessage } from './messages.js';
import { formatWithCommas } from './currency.js';

// These numeric values are part of the original save format.
const riskLevels = { low: 7, med: 5, hi: 1 } as const;
export function applyInvestmentRisk() {
	const choice = host.inputs.investmentRisk;
	market.riskiness =
		choice === 'hi' || choice === 'med' ? riskLevels[choice] : riskLevels.low;
}
export function restoreInvestmentRisk(saved: unknown) {
	const choice =
		Object.entries(riskLevels).find(([, value]) => value === saved)?.[0] ??
		'low';
	host.inputs.investmentRisk = choice;
	host.setInvestmentRisk?.(choice);
	applyInvestmentRisk();
}
export function investUpgrade() {
	tournament.yomi = tournament.yomi - market.investUpgradeCost;
	market.investLevel++;
	ui.investmentLevel.textContent = String(market.investLevel);
	market.stockGainThreshold = market.stockGainThreshold + 0.01;
	market.investUpgradeCost = Math.floor(
		Math.pow(market.investLevel + 1, Math.E) * 100,
	);
	ui.investUpgradeCost.textContent = String(
		formatWithCommas(market.investUpgradeCost),
	);
	ui.yomiDisplay.textContent = String(formatWithCommas(tournament.yomi));
	displayMessage(
		'Investment engine upgraded, expected profit/loss ratio now ' +
			market.stockGainThreshold,
	);
}

export function investDeposit() {
	market.ledger = market.ledger - Math.floor(business.funds);
	market.bankroll = Math.floor(market.bankroll + business.funds);
	business.funds = 0;
	ui.investmentBankroll.textContent = String(formatWithCommas(market.bankroll));
	ui.funds.textContent = String(formatWithCommas(business.funds, 2));
	ui.portValue.textContent = String(formatWithCommas(market.portfolioValue));
}

export function investWithdraw() {
	market.ledger = market.ledger + market.bankroll;
	business.funds = business.funds + market.bankroll;
	market.bankroll = 0;
	ui.investmentBankroll.textContent = String(formatWithCommas(market.bankroll));
	ui.funds.textContent = String(formatWithCommas(business.funds, 2));
	ui.portValue.textContent = String(formatWithCommas(market.portfolioValue));
}

export function stockShop() {
	let budget = Math.ceil(market.portfolioValue / market.riskiness);
	const riskFactor = 11 - market.riskiness;
	let reserves = Math.ceil(market.portfolioValue / riskFactor);
	if (market.riskiness == 1) {
		reserves = 0;
	}

	if (
		market.bankroll - budget < reserves &&
		market.riskiness == 1 &&
		market.bankroll > market.portfolioValue / 10
	) {
		budget = market.bankroll;
	} else if (market.bankroll - budget < reserves && market.riskiness == 1) {
		budget = 0;
	} else if (market.bankroll - budget < reserves) {
		budget = market.bankroll - reserves;
	}

	if (
		market.portfolioSize < market.maxPortfolioSize &&
		market.bankroll >= 5 &&
		budget >= 1 &&
		market.bankroll - budget >= reserves
	) {
		if (Math.random() < 0.25) {
			createStock(budget);
		}
	}
}

export function createStock(dollars: number) {
	market.stockID++;
	const symbol = generateSymbol();
	const roll = Math.random();
	let price;
	if (roll > 0.99) {
		price = Math.ceil(Math.random() * 3000);
	} else if (roll > 0.85) {
		price = Math.ceil(Math.random() * 500);
	} else if (roll > 0.6) {
		price = Math.ceil(Math.random() * 150);
	} else if (roll > 0.2) {
		price = Math.ceil(Math.random() * 50);
	} else {
		price = Math.ceil(Math.random() * 15);
	}

	if (price > dollars) {
		price = Math.ceil(dollars * roll);
	}

	let shares = Math.floor(dollars / price);
	if (shares > 1000000) {
		shares = 1000000;
	}

	const newStock = {
		id: market.stockID,
		symbol: symbol,
		price: price,
		amount: shares,
		total: price * shares,
		profit: 0,
		age: 0,
	};

	market.stocks.push(newStock);
	market.portfolioSize = market.stocks.length;
	market.bankroll = market.bankroll - price * shares;
	ui.investmentBankroll.textContent = String(formatWithCommas(market.bankroll));
	ui.secValue.textContent = String(formatWithCommas(market.securitiesValue));
	ui.portValue.textContent = String(formatWithCommas(market.portfolioValue));
}

export function sellStock() {
	market.bankroll = market.bankroll + market.stocks[0].total;
	ui.investmentBankroll.textContent = String(formatWithCommas(market.bankroll));
	ui.secValue.textContent = String(formatWithCommas(market.securitiesValue));
	ui.portValue.textContent = String(formatWithCommas(market.portfolioValue));
	market.stocks.splice(0, 1);
	market.portfolioSize = market.stocks.length;
}

export function generateSymbol() {
	let ltrNum = 0;
	const riskRoll = Math.random();
	if (riskRoll <= 0.01) {
		ltrNum = 1;
	} else if (riskRoll <= 0.1) {
		ltrNum = 2;
	} else if (riskRoll <= 0.4) {
		ltrNum = 3;
	} else {
		ltrNum = 4;
	}

	const firstLetterIndex = Math.floor(Math.random() * 26);
	let name = market.alphabet[firstLetterIndex];

	for (let i = 1; i < ltrNum; i++) {
		const letterIndex = Math.floor(Math.random() * 26);
		name = name.concat(market.alphabet[letterIndex]);
	}
	return name;
}

export function updateStocks() {
	for (let i = 0; i < market.portfolioSize; i++) {
		market.stocks[i].age = market.stocks[i].age + 1;
		if (Math.random() < 0.6) {
			let gain = true;
			if (Math.random() > market.stockGainThreshold) {
				gain = false;
			}

			const currentPrice = market.stocks[i].price;
			const delta = Math.ceil(
				(Math.random() * currentPrice) / (4 * market.riskiness),
			);

			if (gain) {
				market.stocks[i].price = market.stocks[i].price + delta;
			} else {
				market.stocks[i].price = market.stocks[i].price - delta;
			}

			if (market.stocks[i].price == 0 && Math.random() > 0.24) {
				market.stocks[i].price = 1;
			}

			market.stocks[i].total = market.stocks[i].price * market.stocks[i].amount;

			if (gain) {
				market.stocks[i].profit =
					market.stocks[i].profit + delta * market.stocks[i].amount;
			} else {
				market.stocks[i].profit =
					market.stocks[i].profit - delta * market.stocks[i].amount;
			}
		}
	}
}

export function initInvestments() {
	//INVESTMENTS
	market.stocks = [];
	market.alphabet = [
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
	market.portfolioSize = 0;
	market.stockID = 0;
	market.securitiesValue = 0;
	market.portfolioValue = 0;
	market.sellDelay = 0;
	market.riskiness = 5;
	market.maxPortfolioSize = 5;
	market.stockValueTotal = 0;
	market.investLevel = 0;
	market.investUpgradeCost = 100;
	market.stockGainThreshold = 0.5;
	market.ledger = 0;
	market.stockReportCounter = 0;

	// Stock List Display Routine
	every(function () {
		applyInvestmentRisk();

		market.stockValueTotal = 0;

		for (let i = 0; i < market.portfolioSize; i++) {
			market.stockValueTotal = market.stockValueTotal + market.stocks[i].total;
		}

		market.securitiesValue = market.stockValueTotal;

		market.portfolioValue = market.bankroll + market.securitiesValue;

		ui.secValue.textContent = String(formatWithCommas(market.securitiesValue));
		ui.portValue.textContent = String(formatWithCommas(market.portfolioValue));

		market.portfolioSize = market.stocks.length;

		for (let i = 1; i <= market.portfolioSize; i++) {
			const stockIndex = i - 1;
			market.stockSymbolElements[i - 1].textContent = String(
				market.stocks[stockIndex].symbol,
			);
			market.stockAmountElements[i - 1].textContent = String(
				Math.ceil(market.stocks[stockIndex].amount),
			);
			market.stockPriceElements[i - 1].textContent = String(
				Math.ceil(market.stocks[stockIndex].price),
			);
			market.stockTotalElements[i - 1].textContent = String(
				Math.ceil(market.stocks[stockIndex].total),
			);
			market.stockProfitElements[i - 1].textContent = String(
				Math.ceil(market.stocks[stockIndex].profit),
			);
		}

		const firstBlankSlot = market.portfolioSize + 1;

		for (let i = firstBlankSlot; i < 5; i++) {
			market.stockSymbolElements[i].textContent = '\u00a0';
			market.stockAmountElements[i].textContent = '\u00a0';
			market.stockPriceElements[i].textContent = '\u00a0';
			market.stockTotalElements[i].textContent = '\u00a0';
			market.stockProfitElements[i].textContent = '\u00a0';
		}
	}, cadence.quotes);
	every(function () {
		if (run.humanFlag == 1) {
			stockShop();
		}
	}, cadence.orders);
	every(function () {
		market.sellDelay = market.sellDelay + 1;

		if (
			market.portfolioSize > 0 &&
			market.sellDelay >= 5 &&
			Math.random() <= 0.3 &&
			run.humanFlag == 1
		) {
			sellStock();
			market.sellDelay = 0;
		}

		if (market.portfolioSize > 0 && run.humanFlag == 1) {
			updateStocks();
		}
	}, cadence.market);
}
