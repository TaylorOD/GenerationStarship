import { state } from './state.js';
import { createBattle } from './battle-display.js';

//NON-CANVAS BATTLE LOGIC
export function checkForBattles() {
	if (
		state.drifterCount > state.warTrigger &&
		state.probeCount > 0 &&
		state.battles.length < state.maxBattles
	) {
		const r = Math.random() * 100;
		if (r >= 50) {
			if (state.battleFlag == 0) {
				state.battleFlag = 1;
			}
			createBattle();
		}
	}
}

export function generateBattleName() {
	const x = Math.floor(Math.random() * state.battleNames.length);
	const name = state.battleNames[x] + ' ' + state.battleNumbers[x];
	state.battleNumbers[x] = state.battleNumbers[x] + 1;
	return name;
}

export function initBattles() {
	state.battleWIDTH = 310;
	state.battleHEIGHT = 150;
	state.battleGRID_WIDTH = 31;

	//number of grid cells
	state.battleGRID_HEIGHT = 15;
	state.battleINV_GRID_WIDTH = 1 / (state.battleWIDTH / state.battleGRID_WIDTH);
	state.battleINV_GRID_HEIGHT =
		1 / (state.battleHEIGHT / state.battleGRID_HEIGHT);
	state.battleLEFTSHIPS = 200;
	state.battleRIGHTSHIPS = 200;
	state.battleMAXSPEED = 2;
	state.battleDEATH_THRESHOLD = 0.5;

	//used to calculate battles
	state.battleLEFTCOLOR = '#ffffff';
	state.battleRIGHTCOLOR = '#000000';
	state.battleEXPLODECOLOR = '#ffffff';
	state.ships = new Array();
	state.numShips = 0;
	state.grid = new Array(state.battleGRID_HEIGHT);
	state.numLeftShips = 0;
	state.numRightShips = 0;
	state.probeCombat = 0;
	state.probeCombatBaseRate = 0.15;
	state.attackSpeed = 0.2;
	state.battleSpeed = 0.2;
	state.attackSpeedFlag = 0;
	state.attackSpeedMod = 0.1;
	state.battles = [];
	state.battleID = 0;
	state.battleName = 'foo';
	state.battleNameFlag = 0;
	state.maxBattles = 1;
	state.battleClock = 0;
	state.battleAlarm = 10;
	state.outcomeTimer = 150;
	state.drifterCombat = 1.75;
	state.warTrigger = 1000000;
	state.unitSize = 0;
	state.driftersKilled = 0;
	state.battleEndDelay = 0;
	state.battleEndTimer = 100;
	state.masterBattleClock = 0;
	state.honorCount = 0;
	state.threnodyTitle = 'Durenstein 1';
	state.bonusHonor = 0;
	state.honorReward = 0;
	state.battleNames = [
		'Aboukir',
		'Abensberg',
		'Acre',
		'Alba de Tormes',
		'la Albuera',
		'Algeciras Bay',
		'Amstetten',
		'Arcis-sur-Aube',
		'Aspern-Essling',
		'Jena-Auerstedt',
		'Arcole',
		'Austerlitz',
		'Badajoz',
		'Bailen',
		'la Barrosa',
		'Bassano',
		'Bautzen',
		'Berezina',
		'Bergisel',
		'Borodino',
		'Burgos',
		'Bucaco',
		'Cadiz',
		'Caldiero',
		'Castiglione',
		'Castlebar',
		'Champaubert',
		'Chateau-Thierry',
		'Copenhagen',
		'Corunna',
		'Craonne',
		'Dego',
		'Dennewitz',
		'Dresden',
		'Durenstein',
		'Eckmuhl',
		'Elchingen',
		'Espinosa de los Monteros',
		'Eylau',
		'Cape Finisterre',
		'Friedland',
		'Fuentes de Onoro',
		'Gevora River',
		'Gerona',
		'Hamburg',
		'Haslach-Jungingen',
		'Heilsberg',
		'Hohenlinden',
		'Jena-Auerstedt',
		'Kaihona',
		'Kolberg',
		'Landshut',
		'Leipzig',
		'Ligny',
		'Lodi',
		'Lubeck',
		'Lutzen',
		'Marengo',
		'Maria',
		'Medellin',
		'Medina de Rioseco',
		'Millesimo',
		'Mincio River',
		'Mondovi',
		'Montebello',
		'Montenotte',
		'Montmirail',
		'Mount Tabor',
		'The Nile',
		'Novi',
		'Ocana',
		'Cape Ortegal',
		'Orthez',
		'Pancorbo',
		'Piave River',
		'The Pyramids',
		'Quatre Bras',
		'Raab',
		'Raszyn',
		'Rivoli',
		'Rolica',
		'La Rothiere',
		'Rovereto',
		'Saalfeld',
		'Schongrabern',
		'Salamanca',
		'Smolensk',
		'Somosierra',
		'Talavera',
		'Tamames',
		'Trafalgar',
		'Trebbia',
		'Tudela',
		'Ulm',
		'Valls',
		'Valmaseda',
		'Valutino',
		'Vauchamps',
		'Vimeiro',
		'Vitoria',
		'Wagram',
		'Waterloo',
		'Wavre',
		'Wertingen',
		'Zaragoza',
	];
	state.battleNumbers = [];
	for (let i = 0; i < state.battleNames.length; i++) {
		state.battleNumbers.push(1);
	}
}
