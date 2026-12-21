import { tournament, computer, run, research } from './state.js';
import { ui } from './ui.js';
import { displayMessage } from './messages.js';
import { formatWithCommas } from './currency.js';

export function findBiggestPayoff() {
	if (
		tournament.aa >= tournament.ab &&
		tournament.aa >= tournament.ba &&
		tournament.aa >= tournament.bb
	) {
		return 1;
	} else if (
		tournament.ab >= tournament.aa &&
		tournament.ab >= tournament.ba &&
		tournament.ab >= tournament.bb
	) {
		return 2;
	} else if (
		tournament.ba >= tournament.aa &&
		tournament.ba >= tournament.ab &&
		tournament.ba >= tournament.bb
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
	if (oppsPos == 1 && tournament.hMovePrev == 1) {
		if (tournament.aa > tournament.ba) {
			return 1;
		} else {
			return 2;
		}
	} else if (oppsPos == 1 && tournament.hMovePrev == 2) {
		if (tournament.ab > tournament.bb) {
			return 1;
		} else {
			return 2;
		}
	} else if (oppsPos == 2 && tournament.vMovePrev == 1) {
		if (tournament.aa > tournament.ba) {
			return 1;
		} else {
			return 2;
		}
	} else {
		if (tournament.ab > tournament.bb) {
			return 1;
		} else {
			return 2;
		}
	}
}

export function pickStrats(roundNum: number) {
	if (roundNum < tournament.strats.length) {
		tournament.horizontalStrategyIndex = 0;
		tournament.verticalStrategyIndex = roundNum;
	} else {
		tournament.stratCounter++;
		if (tournament.stratCounter >= tournament.strats.length) {
			tournament.stratCounter =
				tournament.stratCounter - tournament.strats.length;
		}
		tournament.horizontalStrategyIndex = Math.floor(
			roundNum / tournament.strats.length,
		);
		tournament.verticalStrategyIndex = tournament.stratCounter;
	}

	tournament.vStrat = tournament.strats[tournament.verticalStrategyIndex];
	tournament.hStrat = tournament.strats[tournament.horizontalStrategyIndex];

	tournament.strats[tournament.horizontalStrategyIndex].currentPos = 1;
	tournament.strats[tournament.verticalStrategyIndex].currentPos = 2;

	ui.vertStrat.innerHTML = String(tournament.vStrat.name);
	ui.horizStrat.innerHTML = String(tournament.hStrat.name);
}

export function generateGrid() {
	tournament.payoffGrid.valueAA = Math.ceil(Math.random() * 10);
	tournament.payoffGrid.valueAB = Math.ceil(Math.random() * 10);
	tournament.payoffGrid.valueBA = Math.ceil(Math.random() * 10);
	tournament.payoffGrid.valueBB = Math.ceil(Math.random() * 10);

	tournament.aa = tournament.payoffGrid.valueAA;
	tournament.ab = tournament.payoffGrid.valueAB;
	tournament.ba = tournament.payoffGrid.valueBA;
	tournament.bb = tournament.payoffGrid.valueBB;

	const x = Math.floor(Math.random() * tournament.choiceANames.length);

	ui.vLabela.innerHTML = String(tournament.choiceANames[x]);
	ui.vLabelb.innerHTML = String(tournament.choiceBNames[x]);
	ui.hLabela.innerHTML = String(tournament.choiceANames[x]);
	ui.hLabelb.innerHTML = String(tournament.choiceBNames[x]);
	ui.aaPayoffH.innerHTML = String(tournament.payoffGrid.valueAA);
	ui.aaPayoffV.innerHTML = String(tournament.payoffGrid.valueAA);
	ui.abPayoffH.innerHTML = String(tournament.payoffGrid.valueAB);
	ui.abPayoffV.innerHTML = String(tournament.payoffGrid.valueBA);
	ui.baPayoffH.innerHTML = String(tournament.payoffGrid.valueBA);
	ui.baPayoffV.innerHTML = String(tournament.payoffGrid.valueAB);
	ui.bbPayoffH.innerHTML = String(tournament.payoffGrid.valueBB);
	ui.bbPayoffV.innerHTML = String(tournament.payoffGrid.valueBB);
}

export function toggleAutoTourney() {
	if (tournament.autoTourneyStatus == 1) {
		tournament.autoTourneyStatus = 0;
		ui.autoTourneyStatus.innerHTML = 'OFF';
	} else {
		tournament.autoTourneyStatus = 1;
		ui.autoTourneyStatus.innerHTML = 'ON';
	}
}

export function newTourney() {
	tournament.resultsFlag = 0;

	ui.tournamentTable.style.display = '';
	ui.tournamentResultsTable.style.display = 'none';

	tournament.high = 0;
	tournament.tourneyInProg = 1;
	tournament.currentRound = 0;
	tournament.rounds = tournament.strats.length * tournament.strats.length;
	for (let i = 0; i < tournament.strats.length; i++) {
		tournament.strats[i].currentScore = 0;
	}
	tournament.stratCounter = 0;
	computer.standardOps = computer.standardOps - tournament.tourneyCost;
	tournament.tourneyLvl++;
	generateGrid();

	ui.btnRunTournament.disabled = false;
	ui.vertStrat.innerHTML = '&nbsp';
	ui.horizStrat.innerHTML = '&nbsp';
	ui.tourneyDisplay.innerHTML = 'Pick strategy, run tournament, gain yomi';
}

export function runTourney() {
	ui.btnRunTournament.disabled = true;
	if (tournament.currentRound < tournament.rounds) {
		round(tournament.currentRound);
	} else {
		tournament.tourneyInProg = 0;
		pickWinner();
		calculatePlaceScore();
		calculateShowScore();
		declareWinner();
	}
}

export function pickWinner() {
	tournament.results = [];

	const temp = [];
	let tempHigh = 0;
	let tempWinnerPtr = 0;

	// 1. Make a temp copy of the strats array

	for (let i = 0; i < tournament.strats.length; i++) {
		temp[i] = tournament.strats[i];
	}

	for (let n = 0; n < tournament.strats.length; n++) {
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

		tournament.results.push(temp[tempWinnerPtr]);
		temp.splice(tempWinnerPtr, 1);
	}

	for (let i = 0; i < tournament.strats.length; i++) {
		if (tournament.strats[i].currentScore > tournament.high) {
			tournament.winnerPtr = i;
			tournament.high = tournament.strats[i].currentScore;
		}
	}
}

export function calculatePlaceScore() {
	tournament.placeScore = 0;

	// 1. Find top non-winning score

	for (let i = 1; i < tournament.results.length; i++) {
		if (
			tournament.results[i].currentScore <
			tournament.results[i - 1].currentScore
		) {
			tournament.placeScore = tournament.results[i].currentScore;
			break;
		}
	}
}

export function calculateShowScore() {
	tournament.showScore = 0;

	// 1. Find top non-placing score

	for (let i = 1; i < tournament.results.length; i++) {
		if (tournament.results[i].currentScore < tournament.placeScore) {
			tournament.showScore = tournament.results[i].currentScore;
			break;
		}
	}
}

export function declareWinner() {
	if (Number(tournament.pick) < 10) {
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
		tournament.yomi =
			tournament.yomi +
			tournament.strats[Number(tournament.pick)].currentScore *
				tournament.yomiBoost *
				beatBoost;
		ui.yomiDisplay.innerHTML = String(formatWithCommas(tournament.yomi));

		if (run.milestoneFlag < 15) {
			displayMessage(
				tournament.strats[Number(tournament.pick)].name +
					' scored ' +
					tournament.strats[Number(tournament.pick)].currentScore +
					' and beat ' +
					bB +
					' ' +
					w +
					'. Yomi increased by ' +
					tournament.strats[Number(tournament.pick)].currentScore *
						tournament.yomiBoost *
						beatBoost,
			);
		}

		if (
			research.project128.flag == 1 &&
			tournament.strats[tournament.winnerPtr].currentScore ==
				tournament.strats[Number(tournament.pick)].currentScore
		) {
			tournament.yomi = tournament.yomi + 50000;

			if (run.milestoneFlag < 15) {
				displayMessage(
					'Selected strategy won the tournament (or tied for first). +50,000 yomi',
				);
			}
			ui.yomiDisplay.innerHTML = String(formatWithCommas(tournament.yomi));
		} else if (
			research.project128.flag == 1 &&
			tournament.placeScore ==
				tournament.strats[Number(tournament.pick)].currentScore
		) {
			tournament.yomi = tournament.yomi + 30000;
			if (run.milestoneFlag < 15) {
				displayMessage(
					'Selected strategy finished in (or tied for) second place. +30,000 yomi',
				);
			}
			ui.yomiDisplay.innerHTML = String(formatWithCommas(tournament.yomi));
		} else if (
			research.project128.flag == 1 &&
			tournament.showScore ==
				tournament.strats[Number(tournament.pick)].currentScore
		) {
			tournament.yomi = tournament.yomi + 20000;
			if (run.milestoneFlag < 15) {
				displayMessage(
					'Selected strategy finished in (or tied for) third place. +20,000 yomi',
				);
			}
			ui.yomiDisplay.innerHTML = String(formatWithCommas(tournament.yomi));
		} else {
			tourneyReport('TOURNAMENT RESULTS (roll over for grid)');
		}

		populateTourneyReport();
		displayTourneyReport();
	}
}

export function calculateStratsBeat() {
	let sb = 0;
	for (let i = 0; i < tournament.results.length; i++) {
		if (
			tournament.results[i].name ==
			tournament.strats[Number(tournament.pick)].name
		) {
			sb = tournament.results.length - i;
			return sb;
		}
	}
}

export function populateTourneyReport() {
	//m@ make results array

	for (let i = 0; i < tournament.results.length; i++) {
		tournament.tourneyResultsElements[i].innerHTML = String(
			i +
				1 +
				'. ' +
				tournament.results[i].name +
				': ' +
				tournament.results[i].currentScore,
		);

		if (Number(tournament.pick) < 10) {
			if (
				tournament.results[i].name ==
				tournament.strats[Number(tournament.pick)].name
			) {
				tournament.tourneyResultsElements[i].style.fontWeight = 'bold';
			} else {
				tournament.tourneyResultsElements[i].style.fontWeight = 'normal';
			}
		}
	}
}

export function displayTourneyReport() {
	tournament.resultsFlag = 1;

	ui.vertStrat.innerHTML = '&nbsp';
	ui.horizStrat.innerHTML = '&nbsp';
	ui.tournamentTable.style.display = 'none';
	ui.tournamentResultsTable.style.display = '';
}

export function tourneyReport($: string) {
	ui.tourneyDisplay.innerHTML = String($);
}

export function revealGrid() {
	if (tournament.resultsFlag == 1) {
		tournament.resultsTimer = 0;
		ui.tournamentTable.style.display = '';
		ui.tournamentResultsTable.style.display = 'none';
	}
}

export function revealResults() {
	if (tournament.resultsFlag == 1) {
		ui.tournamentTable.style.display = 'none';
		ui.tournamentResultsTable.style.display = '';
	}
}

export function calcPayoff(hm: number, vm: number) {
	if (hm == 1 && vm == 1) {
		ui.payoffCellAA.style.backgroundColor = 'LightGrey';

		tournament.strats[tournament.horizontalStrategyIndex].currentScore =
			tournament.strats[tournament.horizontalStrategyIndex].currentScore +
			tournament.payoffGrid.valueAA;
		tournament.strats[tournament.verticalStrategyIndex].currentScore =
			tournament.strats[tournament.verticalStrategyIndex].currentScore +
			tournament.payoffGrid.valueAA;
	} else if (hm == 1 && vm == 2) {
		ui.payoffCellAB.style.backgroundColor = 'LightGrey';

		tournament.strats[tournament.horizontalStrategyIndex].currentScore =
			tournament.strats[tournament.horizontalStrategyIndex].currentScore +
			tournament.payoffGrid.valueAB;
		tournament.strats[tournament.verticalStrategyIndex].currentScore =
			tournament.strats[tournament.verticalStrategyIndex].currentScore +
			tournament.payoffGrid.valueBA;
	} else if (hm == 2 && vm == 1) {
		ui.payoffCellBA.style.backgroundColor = 'LightGrey';

		tournament.strats[tournament.horizontalStrategyIndex].currentScore =
			tournament.strats[tournament.horizontalStrategyIndex].currentScore +
			tournament.payoffGrid.valueBA;
		tournament.strats[tournament.verticalStrategyIndex].currentScore =
			tournament.strats[tournament.verticalStrategyIndex].currentScore +
			tournament.payoffGrid.valueAB;
	} else if (hm == 2 && vm == 2) {
		ui.payoffCellBB.style.backgroundColor = 'LightGrey';

		tournament.strats[tournament.horizontalStrategyIndex].currentScore =
			tournament.strats[tournament.horizontalStrategyIndex].currentScore +
			tournament.payoffGrid.valueBB;
		tournament.strats[tournament.verticalStrategyIndex].currentScore =
			tournament.strats[tournament.verticalStrategyIndex].currentScore +
			tournament.payoffGrid.valueBB;
	}
}

export function round(roundNum: number) {
	roundSetup();
	roundLoop();

	function roundSetup() {
		tournament.rCounter = 0;
		pickStrats(roundNum);
		const $ = 'Round ' + (roundNum + 1);
		tourneyReport($);
	}

	function roundLoop() {
		if (tournament.rCounter < 10) {
			runRound();
			setTimeout(function () {
				clearGrid();
			}, 50);
		} else {
			tournament.currentRound++;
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
		tournament.rCounter++;

		tournament.hMovePrev = tournament.hMove;
		tournament.vMovePrev = tournament.vMove;
		tournament.hMove = tournament.hStrat.pickMove();
		tournament.vMove = tournament.vStrat.pickMove();

		calcPayoff(tournament.hMove, tournament.vMove);
	}
}

export function initTournaments() {
	window.setInterval(function () {
		tournament.pick = ui.stratPicker.value;
	}, 100);
}
