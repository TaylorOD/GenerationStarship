import { host, ui } from './ui.js';
import { cadence, every, later } from './scheduler.js';
import { tournament, computer, run, research } from './state.js';

import { displayMessage } from './messages.js';
import { formatWithCommas } from './currency.js';

export function findBiggestPayoff() {
	if (
		tournament.payoffAA >= tournament.payoffAB &&
		tournament.payoffAA >= tournament.payoffBA &&
		tournament.payoffAA >= tournament.payoffBB
	) {
		return 1;
	} else if (
		tournament.payoffAB >= tournament.payoffAA &&
		tournament.payoffAB >= tournament.payoffBA &&
		tournament.payoffAB >= tournament.payoffBB
	) {
		return 2;
	} else if (
		tournament.payoffBA >= tournament.payoffAA &&
		tournament.payoffBA >= tournament.payoffAB &&
		tournament.payoffBA >= tournament.payoffBB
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
	if (oppsPos == 1 && tournament.lastHorizontalMove == 1) {
		if (tournament.payoffAA > tournament.payoffBA) {
			return 1;
		} else {
			return 2;
		}
	} else if (oppsPos == 1 && tournament.lastHorizontalMove == 2) {
		if (tournament.payoffAB > tournament.payoffBB) {
			return 1;
		} else {
			return 2;
		}
	} else if (oppsPos == 2 && tournament.lastVerticalMove == 1) {
		if (tournament.payoffAA > tournament.payoffBA) {
			return 1;
		} else {
			return 2;
		}
	} else {
		if (tournament.payoffAB > tournament.payoffBB) {
			return 1;
		} else {
			return 2;
		}
	}
}

export function pickStrats(roundNum: number) {
	if (roundNum < tournament.strategies.length) {
		tournament.horizontalStrategyIndex = 0;
		tournament.verticalStrategyIndex = roundNum;
	} else {
		tournament.strategyIndex++;
		if (tournament.strategyIndex >= tournament.strategies.length) {
			tournament.strategyIndex =
				tournament.strategyIndex - tournament.strategies.length;
		}
		tournament.horizontalStrategyIndex = Math.floor(
			roundNum / tournament.strategies.length,
		);
		tournament.verticalStrategyIndex = tournament.strategyIndex;
	}

	tournament.verticalStrategy =
		tournament.strategies[tournament.verticalStrategyIndex];
	tournament.horizontalStrategy =
		tournament.strategies[tournament.horizontalStrategyIndex];

	tournament.strategies[tournament.horizontalStrategyIndex].currentPos = 1;
	tournament.strategies[tournament.verticalStrategyIndex].currentPos = 2;

	ui.vertStrat.textContent = String(tournament.verticalStrategy.name);
	ui.horizStrat.textContent = String(tournament.horizontalStrategy.name);
}

export function generateGrid() {
	tournament.payoffGrid.valueAA = Math.ceil(Math.random() * 10);
	tournament.payoffGrid.valueAB = Math.ceil(Math.random() * 10);
	tournament.payoffGrid.valueBA = Math.ceil(Math.random() * 10);
	tournament.payoffGrid.valueBB = Math.ceil(Math.random() * 10);

	tournament.payoffAA = tournament.payoffGrid.valueAA;
	tournament.payoffAB = tournament.payoffGrid.valueAB;
	tournament.payoffBA = tournament.payoffGrid.valueBA;
	tournament.payoffBB = tournament.payoffGrid.valueBB;

	gridChoice = Math.floor(Math.random() * tournament.choiceANames.length);

	paintGrid(gridChoice);
}
let gridChoice = 0;
function paintGrid(choiceIndex: number) {
	ui.vLabela.textContent = String(tournament.choiceANames[choiceIndex]);
	ui.vLabelb.textContent = String(tournament.choiceBNames[choiceIndex]);
	ui.hLabela.textContent = String(tournament.choiceANames[choiceIndex]);
	ui.hLabelb.textContent = String(tournament.choiceBNames[choiceIndex]);
	ui.aaPayoffH.textContent = String(tournament.payoffGrid.valueAA);
	ui.aaPayoffV.textContent = String(tournament.payoffGrid.valueAA);
	ui.abPayoffH.textContent = String(tournament.payoffGrid.valueAB);
	ui.abPayoffV.textContent = String(tournament.payoffGrid.valueBA);
	ui.baPayoffH.textContent = String(tournament.payoffGrid.valueBA);
	ui.baPayoffV.textContent = String(tournament.payoffGrid.valueAB);
	ui.bbPayoffH.textContent = String(tournament.payoffGrid.valueBB);
	ui.bbPayoffV.textContent = String(tournament.payoffGrid.valueBB);
}

export function toggleAutoTourney() {
	if (tournament.autoTournamentEnabled == 1) {
		tournament.autoTournamentEnabled = 0;
		ui.autoTourneyStatus.textContent = 'OFF';
	} else {
		tournament.autoTournamentEnabled = 1;
		ui.autoTourneyStatus.textContent = 'ON';
	}
}

export function newTourney() {
	tournament.resultsFlag = 0;

	ui.tournamentTable.style.display = '';
	tournament.showingResults = false;
	ui.tournamentResultsTable.style.display = 'none';

	tournament.high = 0;
	tournament.tournamentInProgress = 1;
	tournament.currentRound = 0;
	tournament.roundMoveCount = 0;
	tournament.rounds =
		tournament.strategies.length * tournament.strategies.length;
	for (let i = 0; i < tournament.strategies.length; i++) {
		tournament.strategies[i].currentScore = 0;
	}
	tournament.strategyIndex = 0;
	computer.standardOps = computer.standardOps - tournament.tournamentCost;
	tournament.tournamentLevel++;
	generateGrid();

	ui.btnRunTournament.disabled = false;
	ui.vertStrat.textContent = '\u00a0';
	ui.horizStrat.textContent = '\u00a0';
	ui.tourneyDisplay.textContent = 'Pick strategy, run tournament, gain yomi';
}

export function runTourney() {
	ui.btnRunTournament.disabled = true;
	if (tournament.currentRound < tournament.rounds) {
		round(tournament.currentRound);
	} else {
		tournament.tournamentInProgress = 0;
		pickWinner();
		calculatePlaceScore();
		calculateShowScore();
		declareWinner();
	}
}

export function pickWinner() {
	tournament.results = [];

	const remainingStrategies = [];
	let highestScore = 0;
	let winnerIndex = 0;

	// 1. Make a remainingStrategies copy of the strats array

	for (let i = 0; i < tournament.strategies.length; i++) {
		remainingStrategies[i] = tournament.strategies[i];
	}

	for (let rank = 0; rank < tournament.strategies.length; rank++) {
		highestScore = 0;
		winnerIndex = 0;

		// 2. Find a high scoring strat in remainingStrategies

		for (let i = 0; i < remainingStrategies.length; i++) {
			if (remainingStrategies[i].currentScore > highestScore) {
				winnerIndex = i;
				highestScore = remainingStrategies[i].currentScore;
			}
		}

		// 3. Move the high scoring strat to slot one in results

		tournament.results.push(remainingStrategies[winnerIndex]);
		remainingStrategies.splice(winnerIndex, 1);
	}

	for (let i = 0; i < tournament.strategies.length; i++) {
		if (tournament.strategies[i].currentScore > tournament.high) {
			tournament.winnerIndex = i;
			tournament.high = tournament.strategies[i].currentScore;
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
		let beatenCount = 0;
		let strategyLabel = 'strats';
		let beatBoost = (calculateStratsBeat() ?? 1) - 1;
		if (beatBoost == 1) {
			strategyLabel = 'strat';
		}
		if (beatBoost == 0) {
			beatenCount = 0;
			beatBoost = 1;
		} else {
			beatenCount = beatBoost;
		}

		tourneyReport('TOURNAMENT RESULTS (roll over for payoff grid)');
		tournament.yomi =
			tournament.yomi +
			tournament.strategies[Number(tournament.pick)].currentScore *
				tournament.yomiBoost *
				beatBoost;
		ui.yomiDisplay.textContent = String(formatWithCommas(tournament.yomi));

		if (run.milestoneFlag < 15) {
			displayMessage(
				tournament.strategies[Number(tournament.pick)].name +
					' scored ' +
					tournament.strategies[Number(tournament.pick)].currentScore +
					' and beat ' +
					beatenCount +
					' ' +
					strategyLabel +
					'. Yomi increased by ' +
					tournament.strategies[Number(tournament.pick)].currentScore *
						tournament.yomiBoost *
						beatBoost,
			);
		}

		if (
			research.project128.flag == 1 &&
			tournament.strategies[tournament.winnerIndex].currentScore ==
				tournament.strategies[Number(tournament.pick)].currentScore
		) {
			tournament.yomi = tournament.yomi + 50000;

			if (run.milestoneFlag < 15) {
				displayMessage(
					'Selected strategy won the tournament (or tied for first). +50,000 yomi',
				);
			}
			ui.yomiDisplay.textContent = String(formatWithCommas(tournament.yomi));
		} else if (
			research.project128.flag == 1 &&
			tournament.placeScore ==
				tournament.strategies[Number(tournament.pick)].currentScore
		) {
			tournament.yomi = tournament.yomi + 30000;
			if (run.milestoneFlag < 15) {
				displayMessage(
					'Selected strategy finished in (or tied for) second place. +30,000 yomi',
				);
			}
			ui.yomiDisplay.textContent = String(formatWithCommas(tournament.yomi));
		} else if (
			research.project128.flag == 1 &&
			tournament.showScore ==
				tournament.strategies[Number(tournament.pick)].currentScore
		) {
			tournament.yomi = tournament.yomi + 20000;
			if (run.milestoneFlag < 15) {
				displayMessage(
					'Selected strategy finished in (or tied for) third place. +20,000 yomi',
				);
			}
			ui.yomiDisplay.textContent = String(formatWithCommas(tournament.yomi));
		} else {
			tourneyReport('TOURNAMENT RESULTS (roll over for grid)');
		}

		populateTourneyReport();
		displayTourneyReport();
	}
}

export function calculateStratsBeat() {
	let strategiesBeaten = 0;
	for (let i = 0; i < tournament.results.length; i++) {
		if (
			tournament.results[i].name ==
			tournament.strategies[Number(tournament.pick)].name
		) {
			strategiesBeaten = tournament.results.length - i;
			return strategiesBeaten;
		}
	}
}

export function populateTourneyReport() {
	//m@ make results array

	for (let i = 0; i < tournament.results.length; i++) {
		tournament.tourneyResultsElements[i].textContent = String(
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
				tournament.strategies[Number(tournament.pick)].name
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

	ui.vertStrat.textContent = '\u00a0';
	ui.horizStrat.textContent = '\u00a0';
	ui.tournamentTable.style.display = 'none';
	tournament.showingResults = true;
	ui.tournamentResultsTable.style.display = '';
}

export function tourneyReport(report: string) {
	ui.tourneyDisplay.textContent = String(report);
}

export function revealGrid() {
	if (tournament.resultsFlag == 1) {
		tournament.resultsTimer = 0;
		ui.tournamentTable.style.display = '';
		tournament.showingResults = false;
		ui.tournamentResultsTable.style.display = 'none';
	}
}

export function revealResults() {
	if (tournament.resultsFlag == 1) {
		ui.tournamentTable.style.display = 'none';
		tournament.showingResults = true;
		ui.tournamentResultsTable.style.display = '';
	}
}

export function calcPayoff(hm: number, vm: number) {
	if (hm == 1 && vm == 1) {
		ui.payoffCellAA.style.backgroundColor = 'LightGrey';

		tournament.strategies[tournament.horizontalStrategyIndex].currentScore =
			tournament.strategies[tournament.horizontalStrategyIndex].currentScore +
			tournament.payoffGrid.valueAA;
		tournament.strategies[tournament.verticalStrategyIndex].currentScore =
			tournament.strategies[tournament.verticalStrategyIndex].currentScore +
			tournament.payoffGrid.valueAA;
	} else if (hm == 1 && vm == 2) {
		ui.payoffCellAB.style.backgroundColor = 'LightGrey';

		tournament.strategies[tournament.horizontalStrategyIndex].currentScore =
			tournament.strategies[tournament.horizontalStrategyIndex].currentScore +
			tournament.payoffGrid.valueAB;
		tournament.strategies[tournament.verticalStrategyIndex].currentScore =
			tournament.strategies[tournament.verticalStrategyIndex].currentScore +
			tournament.payoffGrid.valueBA;
	} else if (hm == 2 && vm == 1) {
		ui.payoffCellBA.style.backgroundColor = 'LightGrey';

		tournament.strategies[tournament.horizontalStrategyIndex].currentScore =
			tournament.strategies[tournament.horizontalStrategyIndex].currentScore +
			tournament.payoffGrid.valueBA;
		tournament.strategies[tournament.verticalStrategyIndex].currentScore =
			tournament.strategies[tournament.verticalStrategyIndex].currentScore +
			tournament.payoffGrid.valueAB;
	} else if (hm == 2 && vm == 2) {
		ui.payoffCellBB.style.backgroundColor = 'LightGrey';

		tournament.strategies[tournament.horizontalStrategyIndex].currentScore =
			tournament.strategies[tournament.horizontalStrategyIndex].currentScore +
			tournament.payoffGrid.valueBB;
		tournament.strategies[tournament.verticalStrategyIndex].currentScore =
			tournament.strategies[tournament.verticalStrategyIndex].currentScore +
			tournament.payoffGrid.valueBB;
	}
}

let cancelMove: (() => void) | undefined;
export function round(roundNum: number, resume = false) {
	if (resume) {
		// The saved move already contributed to the score.
		pickStrats(roundNum);
		tourneyReport('Round ' + (roundNum + 1));
		cancelMove = later(roundLoop, cadence.round);
	} else {
		roundSetup();
		roundLoop();
	}

	function roundSetup() {
		tournament.roundMoveCount = 0;
		pickStrats(roundNum);
		const report = 'Round ' + (roundNum + 1);
		tourneyReport(report);
	}

	function roundLoop() {
		if (tournament.roundMoveCount < 10) {
			runRound();
			cancelMove = later(clearGrid, cadence.round);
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

		cancelMove = later(roundLoop, cadence.round);
	}

	function runRound() {
		tournament.roundMoveCount++;

		tournament.lastHorizontalMove = tournament.horizontalMove;
		tournament.lastVerticalMove = tournament.verticalMove;
		tournament.horizontalMove = tournament.horizontalStrategy.pickMove();
		tournament.verticalMove = tournament.verticalStrategy.pickMove();

		calcPayoff(tournament.horizontalMove, tournament.verticalMove);
	}
}

export function tournamentSnapshot() {
	if (
		!tournament.tournamentInProgress &&
		!(tournament.resultsFlag && tournament.autoTournamentUnlocked)
	)
		return {};
	return {
		gridChoice,
		tournamentScores: tournament.strategies.map((s) => s.currentScore),
	};
}

export function restoreTournament(game: Record<string, unknown>) {
	cancelMove?.();
	cancelMove = undefined;
	tournament.showingResults = false;
	ui.tournamentResultsTable.style.display = 'none';
	ui.tournamentTable.style.display = '';
	ui.btnRunTournament.disabled = true;
	if (
		!tournament.tournamentInProgress &&
		!(tournament.resultsFlag && tournament.autoTournamentUnlocked)
	)
		return;
	const scores = game.tournamentScores;
	const hasScores =
		Array.isArray(scores) &&
		scores.length === tournament.strategies.length &&
		scores.every((n) => Number.isSafeInteger(n) && n >= 0);
	tournament.strategies.forEach((strategy, i) => {
		strategy.currentScore = hasScores ? scores[i] : 0;
	});
	const choice = Number(game.gridChoice);
	gridChoice =
		Number.isInteger(choice) &&
		choice >= 0 &&
		choice < tournament.choiceANames.length
			? choice
			: 0;
	tournament.payoffGrid = {
		valueAA: tournament.payoffAA,
		valueAB: tournament.payoffAB,
		valueBA: tournament.payoffBA,
		valueBB: tournament.payoffBB,
	};
	paintGrid(gridChoice);
	if (!tournament.tournamentInProgress) {
		// Rebuild the report without issuing the same Yomi award again.
		if (hasScores) {
			pickWinner();
			populateTourneyReport();
			tourneyReport('TOURNAMENT RESULTS (roll over for payoff grid)');
		} else tourneyReport('Tournament complete');
		displayTourneyReport();
		return;
	}
	if (!hasScores) {
		// Legacy games saved the paid grid but no scores. Replay it at no cost.
		tournament.currentRound = 0;
		tournament.rounds = tournament.strategies.length ** 2;
		tournament.strategyIndex = 0;
		if (
			tournament.autoTournamentUnlocked &&
			tournament.autoTournamentEnabled &&
			tournament.pick !== '10'
		) {
			runTourney();
			return;
		}
		tournament.roundMoveCount = 0;
	}
	if (tournament.roundMoveCount === 0) {
		ui.btnRunTournament.disabled = false;
		tourneyReport('Pick strategy, run tournament, gain yomi');
		return;
	}
	// pickStrats increments the vertical index when entering later rows.
	if (tournament.currentRound >= tournament.strategies.length)
		tournament.strategyIndex--;
	round(tournament.currentRound, true);
}

export function initTournaments() {
	every(function () {
		tournament.pick = host.inputs.strategy;
	}, cadence.strategy);
}

export function advanceAutoTournament() {
	if (
		tournament.resultsFlag == 1 &&
		tournament.autoTournamentUnlocked == 1 &&
		tournament.autoTournamentEnabled == 1 &&
		tournament.showingResults
	) {
		tournament.resultsTimer++;

		if (
			tournament.resultsTimer >= 300 &&
			computer.operations >= tournament.tournamentCost
		) {
			newTourney();
			runTourney();
			tournament.resultsTimer = 0;
		}
	}
}
