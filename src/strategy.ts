import { displayMessage } from './messages.js';
import { tournament } from './state.js';
import { ui } from './ui.js';
import { findBiggestPayoff, whatBeatsLast } from './tournaments.js';

export function initStrategy() {
	//STRATEGY
	tournament.tourneyCost = 1000;
	tournament.tourneyLvl = 1;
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
	tournament.stratCounter = 0;
	tournament.roundNum = 0;
	tournament.hMove = 1;
	tournament.vMove = 1;
	tournament.hMovePrev = 1;
	tournament.vMovePrev = 1;
	tournament.aa = 0;
	tournament.ab = 0;
	tournament.ba = 0;
	tournament.bb = 0;
	tournament.rounds = 0;
	tournament.currentRound = 0;
	tournament.rCounter = 0;
	tournament.tourneyInProg = 0;
	tournament.winnerPtr = 0;
	tournament.placeScore = 0;
	tournament.showScore = 0;
	tournament.high = 0;
	tournament.pick = 10;
	tournament.yomi = 0;
	tournament.yomiBoost = 1;
	tournament.allStrats = [];
	tournament.strats = [];
	tournament.resultsTimer = 0;
	tournament.results = [];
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
			const r = Math.random();
			if (r < 0.5) {
				return 1;
			} else {
				return 2;
			}
		},
	};
	tournament.allStrats.push(tournament.stratRandom);
	tournament.strats.push(tournament.stratRandom);
	tournament.stratA100 = {
		name: 'A100',
		active: 0,
		currentScore: 0,
		currentPos: 1,
		pickMove() {
			return 1;
		},
	};
	tournament.allStrats.push(tournament.stratA100);
	tournament.stratB100 = {
		name: 'B100',
		active: 0,
		currentScore: 0,
		currentPos: 1,
		pickMove() {
			return 2;
		},
	};
	tournament.allStrats.push(tournament.stratB100);
	tournament.stratGreedy = {
		name: 'GREEDY',
		active: 0,
		currentScore: 0,
		currentPos: 1,
		pickMove() {
			const x = findBiggestPayoff();
			if (x < 3) {
				return 1;
			} else {
				return 2;
			}
		},
	};
	tournament.allStrats.push(tournament.stratGreedy);
	tournament.stratGenerous = {
		name: 'GENEROUS',
		active: 0,
		currentScore: 0,
		currentPos: 1,
		pickMove() {
			const x = findBiggestPayoff();
			if (x == 1) {
				return 1;
			} else if (x == 3) {
				return 1;
			} else {
				return 2;
			}
		},
	};
	tournament.allStrats.push(tournament.stratGenerous);
	tournament.stratMinimax = {
		name: 'MINIMAX',
		active: 0,
		currentScore: 0,
		currentPos: 1,
		pickMove() {
			const x = findBiggestPayoff();
			if (x == 1) {
				return 2;
			} else if (x == 3) {
				return 2;
			} else {
				return 1;
			}
		},
	};
	tournament.allStrats.push(tournament.stratMinimax);
	tournament.stratTitfortat = {
		name: 'TIT FOR TAT',
		active: 0,
		currentScore: 0,
		currentPos: 1,
		pickMove() {
			if (this.currentPos == 1) {
				return tournament.vMovePrev;
			} else {
				return tournament.hMovePrev;
			}
		},
	};
	tournament.allStrats.push(tournament.stratTitfortat);
	tournament.stratBeatlast = {
		name: 'BEAT LAST',
		active: 0,
		currentScore: 0,
		currentPos: 1,
		pickMove() {
			const w = whatBeatsLast(this.currentPos);
			return w;
		},
	};
	tournament.allStrats.push(tournament.stratBeatlast);
	tournament.hStrat = tournament.strats[0];
	tournament.vStrat = tournament.strats[0];
	ui.btnRunTournament.disabled = true;
}

export function addStrategy(index: number) {
	const strategy = tournament.allStrats[index];
	strategy.active = 1;
	tournament.strats.push(strategy);
	ui.stratPicker.add(new Option(strategy.name, String(index)));
}
export function unlockStrategy(index: number) {
	addStrategy(index);
	displayMessage(tournament.allStrats[index].name + ' added to strategy pool');
	tournament.tourneyCost += 1000;
	ui.newTourneyCost.textContent = String(
		tournament.tourneyCost.toLocaleString(),
	);
}
