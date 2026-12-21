import { fleet, combat, business } from './state.js';
import { createBattle } from './battle-display.js';

//NON-CANVAS BATTLE LOGIC
export function checkForBattles() {
	if (
		fleet.drifterCount > fleet.warTrigger &&
		fleet.probeCount > 0 &&
		combat.battles.length < business.maxBattles
	) {
		const battleRoll = Math.random() * 100;
		if (battleRoll >= 50) {
			if (combat.battleFlag == 0) {
				combat.battleFlag = 1;
			}
			createBattle();
		}
	}
}

export function generateBattleName() {
	const nameIndex = Math.floor(Math.random() * combat.battleNames.length);
	const name =
		combat.battleNames[nameIndex] + ' ' + combat.battleNumbers[nameIndex];
	combat.battleNumbers[nameIndex] = combat.battleNumbers[nameIndex] + 1;
	return name;
}

export function initBattles() {
	combat.arenaWidth = 310;
	combat.arenaHeight = 150;
	combat.gridColumns = 31;

	//number of grid cells
	combat.gridRows = 15;
	combat.inverseCellWidth = 1 / (combat.arenaWidth / combat.gridColumns);
	combat.inverseCellHeight = 1 / (combat.arenaHeight / combat.gridRows);
	combat.leftFleetSize = 200;
	combat.rightFleetSize = 200;
	combat.maxShipSpeed = 2;
	combat.deathThreshold = 0.5;

	//used to calculate battles
	combat.leftFleetColor = '#ffffff';
	combat.rightFleetColor = '#000000';
	combat.explosionColor = '#ffffff';
	combat.ships = new Array();
	combat.numShips = 0;
	combat.grid = new Array(combat.gridRows);
	combat.numLeftShips = 0;
	combat.numRightShips = 0;
	fleet.probeCombat = 0;
	fleet.probeCombatBaseRate = 0.15;
	fleet.attackSpeed = 0.2;
	combat.battleSpeed = 0.2;
	fleet.attackSpeedFlag = 0;
	fleet.attackSpeedModifier = 0.1;
	combat.battles = [];
	combat.battleID = 0;
	combat.battleName = 'foo';
	combat.battleNameFlag = 0;
	business.maxBattles = 1;
	combat.battleClock = 0;
	combat.battleAlarm = 10;
	combat.outcomeTimer = 150;
	fleet.drifterCombat = 1.75;
	fleet.warTrigger = 1000000;
	combat.unitSize = 0;
	fleet.driftersKilled = 0;
	combat.battleEndDelay = 0;
	combat.battleEndTimer = 100;
	combat.masterBattleClock = 0;
	combat.honorCount = 0;
	combat.threnodyTitle = 'Durenstein 1';
	combat.bonusHonor = 0;
	combat.honorReward = 0;
	combat.battleNames = [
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
	combat.battleNumbers = [];
	for (let i = 0; i < combat.battleNames.length; i++) {
		combat.battleNumbers.push(1);
	}
}
