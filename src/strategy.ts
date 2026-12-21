import { host, ui } from './ui.js';
import { displayMessage } from './messages.js';
import { tournament } from './state.js';

import { findBiggestPayoff, whatBeatsLast } from './tournaments.js';

export function initStrategy() {
	//STRATEGY
	tournament.tournamentCost = 1000;
	tournament.tournamentLevel = 1;
	tournament.choiceANames = [
		'cooperate',
		'swerve',
		'macro',
		'fight',
		'bet',
		'raise_price',
		'opera',
		'go',
		'heads',
		'particle',
		'discrete',
		'peace',
		'search',
		'lead',
		'accept',
		'accept',
		'attack',
	];
	tournament.choiceBNames = [
		'defect',
		'straight',
		'micro',
		'back_down',
		'fold',
		'lower_price',
		'football',
		'stay',
		'tails',
		'wave',
		'continuous',
		'war',
		'evaluate',
		'follow',
		'reject',
		'deny',
		'decay',
	];
	tournament.strategyIndex = 0;
	tournament.roundNum = 0;
	tournament.horizontalMove = 1;
	tournament.verticalMove = 1;
	tournament.lastHorizontalMove = 1;
	tournament.lastVerticalMove = 1;
	tournament.payoffAA = 0;
	tournament.payoffAB = 0;
	tournament.payoffBA = 0;
	tournament.payoffBB = 0;
	tournament.rounds = 0;
	tournament.currentRound = 0;
	tournament.roundMoveCount = 0;
	tournament.tournamentInProgress = 0;
	tournament.winnerIndex = 0;
	tournament.placeScore = 0;
	tournament.showScore = 0;
	tournament.high = 0;
	tournament.pick = 10;
	tournament.yomi = 0;
	tournament.yomiBoost = 1;
	tournament.allStrategies = [];
	tournament.strategies = [];
	tournament.resultsTimer = 0;
	tournament.results = [];
	tournament.showingResults = false;
	tournament.resultsFlag = 0;
	tournament.payoffGrid = {
		valueAA: 0,
		valueAB: 0,
		valueBA: 0,
		valueBB: 0,
	};
	tournament.stratRandom = {
		name: 'RANDOM',
		active: 1,
		currentScore: 0,
		currentPos: 1,
		pickMove() {
			const roll = Math.random();
			if (roll < 0.5) {
				return 1;
			} else {
				return 2;
			}
		},
	};
	tournament.allStrategies.push(tournament.stratRandom);
	tournament.strategies.push(tournament.stratRandom);
	tournament.stratA100 = {
		name: 'A100',
		active: 0,
		currentScore: 0,
		currentPos: 1,
		pickMove() {
			return 1;
		},
	};
	tournament.allStrategies.push(tournament.stratA100);
	tournament.stratB100 = {
		name: 'B100',
		active: 0,
		currentScore: 0,
		currentPos: 1,
		pickMove() {
			return 2;
		},
	};
	tournament.allStrategies.push(tournament.stratB100);
	tournament.stratGreedy = {
		name: 'GREEDY',
		active: 0,
		currentScore: 0,
		currentPos: 1,
		pickMove() {
			const bestPayoff = findBiggestPayoff();
			if (bestPayoff < 3) {
				return 1;
			} else {
				return 2;
			}
		},
	};
	tournament.allStrategies.push(tournament.stratGreedy);
	tournament.stratGenerous = {
		name: 'GENEROUS',
		active: 0,
		currentScore: 0,
		currentPos: 1,
		pickMove() {
			const bestPayoff = findBiggestPayoff();
			if (bestPayoff == 1) {
				return 1;
			} else if (bestPayoff == 3) {
				return 1;
			} else {
				return 2;
			}
		},
	};
	tournament.allStrategies.push(tournament.stratGenerous);
	tournament.stratMinimax = {
		name: 'MINIMAX',
		active: 0,
		currentScore: 0,
		currentPos: 1,
		pickMove() {
			const bestPayoff = findBiggestPayoff();
			if (bestPayoff == 1) {
				return 2;
			} else if (bestPayoff == 3) {
				return 2;
			} else {
				return 1;
			}
		},
	};
	tournament.allStrategies.push(tournament.stratMinimax);
	tournament.stratTitfortat = {
		name: 'TIT FOR TAT',
		active: 0,
		currentScore: 0,
		currentPos: 1,
		pickMove() {
			if (this.currentPos == 1) {
				return tournament.lastVerticalMove;
			} else {
				return tournament.lastHorizontalMove;
			}
		},
	};
	tournament.allStrategies.push(tournament.stratTitfortat);
	tournament.stratBeatlast = {
		name: 'BEAT LAST',
		active: 0,
		currentScore: 0,
		currentPos: 1,
		pickMove() {
			const counterMove = whatBeatsLast(this.currentPos);
			return counterMove;
		},
	};
	tournament.allStrategies.push(tournament.stratBeatlast);
	tournament.horizontalStrategy = tournament.strategies[0];
	tournament.verticalStrategy = tournament.strategies[0];
	ui.btnRunTournament.disabled = true;
}

export function addStrategy(index: number) {
	const strategy = tournament.allStrategies[index];
	strategy.active = 1;
	tournament.strategies.push(strategy);
	host.addStrategy(strategy.name, index);
}
export function unlockStrategy(index: number) {
	addStrategy(index);
	displayMessage(
		tournament.allStrategies[index].name + ' added to strategy pool',
	);
	tournament.tournamentCost += 1000;
	ui.newTourneyCost.textContent = String(
		tournament.tournamentCost.toLocaleString(),
	);
}
