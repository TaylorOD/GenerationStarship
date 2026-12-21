import { state } from './state.js';
import { ui } from './ui.js';
import { displayMessage } from './messages.js';
import { formatWithCommas } from './currency.js';

export function findBiggestPayoff() {
	if (state.aa >= state.ab && state.aa >= state.ba && state.aa >= state.bb) {
		return 1;
	} else if (
		state.ab >= state.aa &&
		state.ab >= state.ba &&
		state.ab >= state.bb
	) {
		return 2;
	} else if (
		state.ba >= state.aa &&
		state.ba >= state.ab &&
		state.ba >= state.bb
	) {
		return 3;
	} else {
		return 4;
	}
}

export function whatBeatsLast(myPos: number) {
	let oppsPos = 1;
	if (myPos == 1) {
		oppsPos = 2;
	} else {
		oppsPos = 1;
	}
	if (oppsPos == 1 && state.hMovePrev == 1) {
		if (state.aa > state.ba) {
			return 1;
		} else {
			return 2;
		}
	} else if (oppsPos == 1 && state.hMovePrev == 2) {
		if (state.ab > state.bb) {
			return 1;
		} else {
			return 2;
		}
	} else if (oppsPos == 2 && state.vMovePrev == 1) {
		if (state.aa > state.ba) {
			return 1;
		} else {
			return 2;
		}
	} else {
		if (state.ab > state.bb) {
			return 1;
		} else {
			return 2;
		}
	}
}

export function pickStrats(roundNum: number) {
	if (roundNum < state.strats.length) {
		state.horizontalStrategyIndex = 0;
		state.verticalStrategyIndex = roundNum;
	} else {
		state.stratCounter++;
		if (state.stratCounter >= state.strats.length) {
			state.stratCounter = state.stratCounter - state.strats.length;
		}
		state.horizontalStrategyIndex = Math.floor(roundNum / state.strats.length);
		state.verticalStrategyIndex = state.stratCounter;
	}

	state.vStrat = state.strats[state.verticalStrategyIndex];
	state.hStrat = state.strats[state.horizontalStrategyIndex];

	state.strats[state.horizontalStrategyIndex].currentPos = 1;
	state.strats[state.verticalStrategyIndex].currentPos = 2;

	ui.vertStrat.innerHTML = String(state.vStrat.name);
	ui.horizStrat.innerHTML = String(state.hStrat.name);
}

export function generateGrid() {
	state.payoffGrid.valueAA = Math.ceil(Math.random() * 10);
	state.payoffGrid.valueAB = Math.ceil(Math.random() * 10);
	state.payoffGrid.valueBA = Math.ceil(Math.random() * 10);
	state.payoffGrid.valueBB = Math.ceil(Math.random() * 10);

	state.aa = state.payoffGrid.valueAA;
	state.ab = state.payoffGrid.valueAB;
	state.ba = state.payoffGrid.valueBA;
	state.bb = state.payoffGrid.valueBB;

	const x = Math.floor(Math.random() * state.choiceANames.length);

	ui.vLabela.innerHTML = String(state.choiceANames[x]);
	ui.vLabelb.innerHTML = String(state.choiceBNames[x]);
	ui.hLabela.innerHTML = String(state.choiceANames[x]);
	ui.hLabelb.innerHTML = String(state.choiceBNames[x]);
	ui.aaPayoffH.innerHTML = String(state.payoffGrid.valueAA);
	ui.aaPayoffV.innerHTML = String(state.payoffGrid.valueAA);
	ui.abPayoffH.innerHTML = String(state.payoffGrid.valueAB);
	ui.abPayoffV.innerHTML = String(state.payoffGrid.valueBA);
	ui.baPayoffH.innerHTML = String(state.payoffGrid.valueBA);
	ui.baPayoffV.innerHTML = String(state.payoffGrid.valueAB);
	ui.bbPayoffH.innerHTML = String(state.payoffGrid.valueBB);
	ui.bbPayoffV.innerHTML = String(state.payoffGrid.valueBB);
}

export function toggleAutoTourney() {
	if (state.autoTourneyStatus == 1) {
		state.autoTourneyStatus = 0;
		ui.autoTourneyStatus.innerHTML = 'OFF';
	} else {
		state.autoTourneyStatus = 1;
		ui.autoTourneyStatus.innerHTML = 'ON';
	}
}

export function newTourney() {
	state.resultsFlag = 0;

	ui.tournamentTable.style.display = '';
	ui.tournamentResultsTable.style.display = 'none';

	state.high = 0;
	state.tourneyInProg = 1;
	state.currentRound = 0;
	state.rounds = state.strats.length * state.strats.length;
	for (let i = 0; i < state.strats.length; i++) {
		state.strats[i].currentScore = 0;
	}
	state.stratCounter = 0;
	state.standardOps = state.standardOps - state.tourneyCost;
	state.tourneyLvl++;
	generateGrid();

	ui.btnRunTournament.disabled = false;
	ui.vertStrat.innerHTML = '&nbsp';
	ui.horizStrat.innerHTML = '&nbsp';
	ui.tourneyDisplay.innerHTML = 'Pick strategy, run tournament, gain yomi';
}

export function runTourney() {
	ui.btnRunTournament.disabled = true;
	if (state.currentRound < state.rounds) {
		round(state.currentRound);
	} else {
		state.tourneyInProg = 0;
		pickWinner();
		calculatePlaceScore();
		calculateShowScore();
		declareWinner();
	}
}

export function pickWinner() {
	state.results = [];

	const temp = [];
	let tempHigh = 0;
	let tempWinnerPtr = 0;

	// 1. Make a temp copy of the strats array

	for (let i = 0; i < state.strats.length; i++) {
		temp[i] = state.strats[i];
	}

	for (let n = 0; n < state.strats.length; n++) {
		tempHigh = 0;
		tempWinnerPtr = 0;

		// 2. Find a high scoring strat in temp

		for (let i = 0; i < temp.length; i++) {
			if (temp[i].currentScore > tempHigh) {
				tempWinnerPtr = i;
				tempHigh = temp[i].currentScore;
			}
		}

		// 3. Move the high scoring strat to slot one in results

		state.results.push(temp[tempWinnerPtr]);
		temp.splice(tempWinnerPtr, 1);
	}

	for (let i = 0; i < state.strats.length; i++) {
		if (state.strats[i].currentScore > state.high) {
			state.winnerPtr = i;
			state.high = state.strats[i].currentScore;
		}
	}
}

export function calculatePlaceScore() {
	state.placeScore = 0;

	// 1. Find top non-winning score

	for (let i = 1; i < state.results.length; i++) {
		if (state.results[i].currentScore < state.results[i - 1].currentScore) {
			state.placeScore = state.results[i].currentScore;
			break;
		}
	}
}

export function calculateShowScore() {
	state.showScore = 0;

	// 1. Find top non-placing score

	for (let i = 1; i < state.results.length; i++) {
		if (state.results[i].currentScore < state.placeScore) {
			state.showScore = state.results[i].currentScore;
			break;
		}
	}
}

export function declareWinner() {
	if (Number(state.pick) < 10) {
		let bB = 0;
		let w = 'strats';
		let beatBoost = (calculateStratsBeat() ?? 1) - 1;
		if (beatBoost == 1) {
			w = 'strat';
		}
		if (beatBoost == 0) {
			bB = 0;
			beatBoost = 1;
		} else {
			bB = beatBoost;
		}

		tourneyReport('TOURNAMENT RESULTS (roll over for payoff grid)');
		state.yomi =
			state.yomi +
			state.strats[Number(state.pick)].currentScore *
				state.yomiBoost *
				beatBoost;
		ui.yomiDisplay.innerHTML = String(formatWithCommas(state.yomi));

		if (state.milestoneFlag < 15) {
			displayMessage(
				state.strats[Number(state.pick)].name +
					' scored ' +
					state.strats[Number(state.pick)].currentScore +
					' and beat ' +
					bB +
					' ' +
					w +
					'. Yomi increased by ' +
					state.strats[Number(state.pick)].currentScore *
						state.yomiBoost *
						beatBoost,
			);
		}

		if (
			state.project128.flag == 1 &&
			state.strats[state.winnerPtr].currentScore ==
				state.strats[Number(state.pick)].currentScore
		) {
			state.yomi = state.yomi + 50000;

			if (state.milestoneFlag < 15) {
				displayMessage(
					'Selected strategy won the tournament (or tied for first). +50,000 yomi',
				);
			}
			ui.yomiDisplay.innerHTML = String(formatWithCommas(state.yomi));
		} else if (
			state.project128.flag == 1 &&
			state.placeScore == state.strats[Number(state.pick)].currentScore
		) {
			state.yomi = state.yomi + 30000;
			if (state.milestoneFlag < 15) {
				displayMessage(
					'Selected strategy finished in (or tied for) second place. +30,000 yomi',
				);
			}
			ui.yomiDisplay.innerHTML = String(formatWithCommas(state.yomi));
		} else if (
			state.project128.flag == 1 &&
			state.showScore == state.strats[Number(state.pick)].currentScore
		) {
			state.yomi = state.yomi + 20000;
			if (state.milestoneFlag < 15) {
				displayMessage(
					'Selected strategy finished in (or tied for) third place. +20,000 yomi',
				);
			}
			ui.yomiDisplay.innerHTML = String(formatWithCommas(state.yomi));
		} else {
			tourneyReport('TOURNAMENT RESULTS (roll over for grid)');
		}

		populateTourneyReport();
		displayTourneyReport();
	}
}

export function calculateStratsBeat() {
	let sb = 0;
	for (let i = 0; i < state.results.length; i++) {
		if (state.results[i].name == state.strats[Number(state.pick)].name) {
			sb = state.results.length - i;
			return sb;
		}
	}
}

export function populateTourneyReport() {
	//m@ make results array

	for (let i = 0; i < state.results.length; i++) {
		state.tourneyResultsElements[i].innerHTML = String(
			i +
				1 +
				'. ' +
				state.results[i].name +
				': ' +
				state.results[i].currentScore,
		);

		if (Number(state.pick) < 10) {
			if (state.results[i].name == state.strats[Number(state.pick)].name) {
				state.tourneyResultsElements[i].style.fontWeight = 'bold';
			} else {
				state.tourneyResultsElements[i].style.fontWeight = 'normal';
			}
		}
	}
}

export function displayTourneyReport() {
	state.resultsFlag = 1;

	ui.vertStrat.innerHTML = '&nbsp';
	ui.horizStrat.innerHTML = '&nbsp';
	ui.tournamentTable.style.display = 'none';
	ui.tournamentResultsTable.style.display = '';
}

export function tourneyReport($: string) {
	ui.tourneyDisplay.innerHTML = String($);
}

export function revealGrid() {
	if (state.resultsFlag == 1) {
		state.resultsTimer = 0;
		ui.tournamentTable.style.display = '';
		ui.tournamentResultsTable.style.display = 'none';
	}
}

export function revealResults() {
	if (state.resultsFlag == 1) {
		ui.tournamentTable.style.display = 'none';
		ui.tournamentResultsTable.style.display = '';
	}
}

export function calcPayoff(hm: number, vm: number) {
	if (hm == 1 && vm == 1) {
		ui.payoffCellAA.style.backgroundColor = 'LightGrey';

		state.strats[state.horizontalStrategyIndex].currentScore =
			state.strats[state.horizontalStrategyIndex].currentScore +
			state.payoffGrid.valueAA;
		state.strats[state.verticalStrategyIndex].currentScore =
			state.strats[state.verticalStrategyIndex].currentScore +
			state.payoffGrid.valueAA;
	} else if (hm == 1 && vm == 2) {
		ui.payoffCellAB.style.backgroundColor = 'LightGrey';

		state.strats[state.horizontalStrategyIndex].currentScore =
			state.strats[state.horizontalStrategyIndex].currentScore +
			state.payoffGrid.valueAB;
		state.strats[state.verticalStrategyIndex].currentScore =
			state.strats[state.verticalStrategyIndex].currentScore +
			state.payoffGrid.valueBA;
	} else if (hm == 2 && vm == 1) {
		ui.payoffCellBA.style.backgroundColor = 'LightGrey';

		state.strats[state.horizontalStrategyIndex].currentScore =
			state.strats[state.horizontalStrategyIndex].currentScore +
			state.payoffGrid.valueBA;
		state.strats[state.verticalStrategyIndex].currentScore =
			state.strats[state.verticalStrategyIndex].currentScore +
			state.payoffGrid.valueAB;
	} else if (hm == 2 && vm == 2) {
		ui.payoffCellBB.style.backgroundColor = 'LightGrey';

		state.strats[state.horizontalStrategyIndex].currentScore =
			state.strats[state.horizontalStrategyIndex].currentScore +
			state.payoffGrid.valueBB;
		state.strats[state.verticalStrategyIndex].currentScore =
			state.strats[state.verticalStrategyIndex].currentScore +
			state.payoffGrid.valueBB;
	}
}

export function round(roundNum: number) {
	roundSetup();
	roundLoop();

	function roundSetup() {
		state.rCounter = 0;
		pickStrats(roundNum);
		const $ = 'Round ' + (roundNum + 1);
		tourneyReport($);
	}

	function roundLoop() {
		if (state.rCounter < 10) {
			runRound();
			setTimeout(function () {
				clearGrid();
			}, 50);
		} else {
			state.currentRound++;
			runTourney();
		}
	}

	function clearGrid() {
		ui.payoffCellAA.style.backgroundColor = 'transparent';
		ui.payoffCellAB.style.backgroundColor = 'transparent';
		ui.payoffCellBA.style.backgroundColor = 'transparent';
		ui.payoffCellBB.style.backgroundColor = 'transparent';

		setTimeout(function () {
			roundLoop();
		}, 50);
	}

	function runRound() {
		state.rCounter++;

		state.hMovePrev = state.hMove;
		state.vMovePrev = state.vMove;
		state.hMove = state.hStrat.pickMove();
		state.vMove = state.vStrat.pickMove();

		calcPayoff(state.hMove, state.vMove);
	}
}

export function initTournaments() {
	window.setInterval(function () {
		state.pick = ui.stratPicker.value;
	}, 100);
}
