import { displayMessage } from './messages.js';
import { state } from './state.js';
import { ui } from './ui.js';
import { findBiggestPayoff, whatBeatsLast } from './tournaments.js';

export function initStrategy() {
	//STRATEGY
	state.tourneyCost = 1000;
	state.tourneyLvl = 1;
	state.choiceANames = [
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
	state.choiceBNames = [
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
	state.stratCounter = 0;
	state.roundNum = 0;
	state.hMove = 1;
	state.vMove = 1;
	state.hMovePrev = 1;
	state.vMovePrev = 1;
	state.aa = 0;
	state.ab = 0;
	state.ba = 0;
	state.bb = 0;
	state.rounds = 0;
	state.currentRound = 0;
	state.rCounter = 0;
	state.tourneyInProg = 0;
	state.winnerPtr = 0;
	state.placeScore = 0;
	state.showScore = 0;
	state.high = 0;
	state.pick = 10;
	state.yomi = 0;
	state.yomiBoost = 1;
	state.allStrats = [];
	state.strats = [];
	state.resultsTimer = 0;
	state.results = [];
	state.resultsFlag = 0;
	state.payoffGrid = {
		valueAA: 0,
		valueAB: 0,
		valueBA: 0,
		valueBB: 0,
	};
	state.stratRandom = {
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
	state.allStrats.push(state.stratRandom);
	state.strats.push(state.stratRandom);
	state.stratA100 = {
		name: 'A100',
		active: 0,
		currentScore: 0,
		currentPos: 1,
		pickMove() {
			return 1;
		},
	};
	state.allStrats.push(state.stratA100);
	state.stratB100 = {
		name: 'B100',
		active: 0,
		currentScore: 0,
		currentPos: 1,
		pickMove() {
			return 2;
		},
	};
	state.allStrats.push(state.stratB100);
	state.stratGreedy = {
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
	state.allStrats.push(state.stratGreedy);
	state.stratGenerous = {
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
	state.allStrats.push(state.stratGenerous);
	state.stratMinimax = {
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
	state.allStrats.push(state.stratMinimax);
	state.stratTitfortat = {
		name: 'TIT FOR TAT',
		active: 0,
		currentScore: 0,
		currentPos: 1,
		pickMove() {
			if (this.currentPos == 1) {
				return state.vMovePrev;
			} else {
				return state.hMovePrev;
			}
		},
	};
	state.allStrats.push(state.stratTitfortat);
	state.stratBeatlast = {
		name: 'BEAT LAST',
		active: 0,
		currentScore: 0,
		currentPos: 1,
		pickMove() {
			const w = whatBeatsLast(this.currentPos);
			return w;
		},
	};
	state.allStrats.push(state.stratBeatlast);
	state.hStrat = state.strats[0];
	state.vStrat = state.strats[0];
	ui.btnRunTournament.disabled = true;
}

export function addStrategy(index: number) {
	const strategy = state.allStrats[index];
	strategy.active = 1;
	state.strats.push(strategy);
	ui.stratPicker.add(new Option(strategy.name, String(index)));
}
export function unlockStrategy(index: number) {
	addStrategy(index);
	displayMessage(state.allStrats[index].name + ' added to strategy pool');
	state.tourneyCost += 1000;
	ui.newTourneyCost.textContent = String(state.tourneyCost.toLocaleString());
}
