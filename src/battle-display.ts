import { cadence, every } from './scheduler.js';
import { combat, research, fleet, industry } from './state.js';
import { generateBattleName } from './battles.js';
import { formatCompactNumber } from './numbers.js';

//CANVAS BATTLE DISPLAY
function initRenderer() {
	battleRestart();

	// Both initial resets consume random numbers in the original patch.
	const canvas = document.querySelector<HTMLCanvasElement>('#canvas')!;

	const context = canvas.getContext('2d')!;

	canvas.width = combat.arenaWidth;
	canvas.height = combat.arenaHeight;

	every(update, cadence.combat);

	battleRestart();

	function update() {
		clearFrame();
		updateGrid();
		moveShips();
		doCombat();
	}

	function checkForBattleEnd() {
		if (combat.battles.length > 0) {
			if (combat.numLeftShips == 0 || combat.numRightShips == 0) {
				if (research.project121.flag == 1) {
					document.getElementById('victoryDiv')!.style.visibility = 'visible';

					if (combat.numLeftShips == 0) {
						if (combat.honorCount == 0) {
							combat.bonusHonor = 0;
							combat.honor = combat.honor - combat.leftFleetSize;
							combat.honorCount = 1;
						}
						document.getElementById('battleResult')!.innerHTML = 'DEFEAT';
						document.getElementById('battleResultSign')!.innerHTML = '-';
						document.getElementById('honorAmount')!.innerHTML = String(
							combat.leftFleetSize,
						);
						document.getElementById('honorDisplay')!.innerHTML = String(
							Math.round(combat.honor).toLocaleString(),
						);
						combat.threnodyTitle = combat.battleName;
					}

					if (combat.numRightShips == 0) {
						if (combat.honorCount == 0) {
							combat.honorReward = combat.rightFleetSize + combat.bonusHonor;
							document.getElementById('honorAmount')!.innerHTML = String(
								combat.honorReward,
							);
							combat.honor = combat.honor + combat.honorReward;

							if (research.project134.flag == 1) {
								combat.bonusHonor = combat.bonusHonor + 10;
							}

							combat.honorCount = 1;
						}

						document.getElementById('battleResult')!.innerHTML = 'VICTORY';
						document.getElementById('battleResultSign')!.innerHTML = '+';
						document.getElementById('honorDisplay')!.innerHTML = String(
							Math.round(combat.honor).toLocaleString(),
						);
					}
				}

				combat.battleEndDelay++;
			} else if (combat.numLeftShips <= 4 || combat.numRightShips <= 4) {
				combat.battleClock = combat.battleClock + 1;
				if (combat.battleClock > 2000) {
					endBattle();
				}
			}

			if (combat.battleEndDelay >= combat.battleEndTimer) {
				endBattle();
			}

			combat.masterBattleClock++;
			if (combat.masterBattleClock >= 8000) {
				endBattle();
			}
		}
	}

	function endBattle() {
		document.getElementById('victoryDiv')!.style.visibility = 'hidden';
		combat.honorCount = 0;
		combat.battleClock = 0;
		combat.masterBattleClock = 0;
		combat.battleEndDelay = 0;
		combat.battles.splice(0, 1);
	}

	function updateGrid() {
		//First clear grid out

		let p;
		let row;
		let col;
		for (row = 0; row < combat.gridRows; row++) {
			for (col = 0; col < combat.gridColumns; col++) {
				combat.grid[row][col].ships.length = 0;
				combat.grid[row][col].numShips = 0;
			}
		}

		//update Grid cells with ships in each cell

		for (let i = 0; i < combat.numShips; i++) {
			p = combat.ships[i];
			if (!combat.ships[i].alive) continue;

			//figure out which grid cell the ship is in

			p.gx = Math.floor(p.x * combat.inverseCellWidth);
			p.gy = Math.floor(p.y * combat.inverseCellHeight);

			if (p.gx < 0) {
				p.gx = 0;
			}
			if (p.gy < 0) {
				p.gy = 0;
			}
			if (p.gx > combat.gridColumns - 1) {
				p.gx = combat.gridColumns - 1;
			}
			if (p.gy > combat.gridRows - 1) {
				p.gy = combat.gridRows - 1;
			}

			combat.grid[p.gy][p.gx].add(p); //add ship to this grid cell
		}
	}

	function doCombat() {
		const pX = fleet.probeCombat * fleet.probeCombatBaseRate;

		const dX = fleet.drifterCombat;

		let p;
		let row;
		let col;
		let numLeftTeam;
		let numRightTeam;
		let diceRoll;
		let ooda = 0;

		if (fleet.attackSpeedFlag == 1) {
			ooda = fleet.probeSpeed * 0.2;
		}

		for (row = 0; row < combat.gridRows; row++) {
			for (col = 0; col < combat.gridColumns; col++) {
				//First Check if there are enough ships in this cell to do combat

				if (combat.grid[row][col].numShips < 2) continue;

				numLeftTeam = 0;
				numRightTeam = 0;

				for (let i = 0; i < combat.grid[row][col].numShips; i++) {
					p = combat.grid[row][col].ships[i];
					if (!p.alive) continue;
					if (p.team == 0) numLeftTeam++;
					else numRightTeam++;
				}

				if (numLeftTeam == 0 || numRightTeam == 0) continue;

				//now we have at least one ship of each team in this cell.
				//roll a weighted die to see if each ship gets killed

				for (let i = 0; i < combat.grid[row][col].numShips; i++) {
					p = combat.grid[row][col].ships[i];
					if (p.team == 0) {
						diceRoll =
							Math.random() * dX * ((numRightTeam / numLeftTeam) * 0.5);
						combat.deathThreshold = combat.deathThreshold + ooda;
					} else {
						diceRoll =
							(Math.random() * pX + fleet.probeCombat * 0.1) *
							((numLeftTeam / numRightTeam) * 0.5);
					}
					if (diceRoll > combat.deathThreshold) {
						p.alive = false;
						if (p.team == 0) {
							combat.numLeftShips--;
							if (combat.unitSize > fleet.probeCount) {
								combat.unitSize = fleet.probeCount;
							}
							fleet.probeCount = fleet.probeCount - combat.unitSize;
							fleet.probesLostCombat = fleet.probesLostCombat + combat.unitSize;
							document.getElementById('probesLostCombatDisplay')!.innerHTML =
								String(formatCompactNumber(fleet.probesLostCombat));
						} else {
							combat.numRightShips--;
							if (combat.unitSize > fleet.drifterCount) {
								combat.unitSize = fleet.drifterCount;
							}
							fleet.drifterCount = fleet.drifterCount - combat.unitSize;
							fleet.driftersKilled = fleet.driftersKilled + combat.unitSize;
							document.getElementById('driftersKilled')!.innerHTML = String(
								formatCompactNumber(fleet.driftersKilled),
							);
							document.getElementById('drifterCount')!.innerHTML = String(
								formatCompactNumber(fleet.drifterCount),
							);
						}
					}

					combat.deathThreshold = 0.5;
				}
			}
		}

		checkForBattleEnd();
	}

	function moveShips() {
		let p;
		const centroid = findCentroid();

		for (let i = 0; i < combat.numShips; i++) {
			p = combat.ships[i];
			if (!p.alive) {
				if (p.framesDead < 10) {
					//draw explosion
					context.fillStyle = combat.explosionColor;
					if (p.framesDead < 1) {
						context.fillRect(p.x - 3, p.y - 3, 7, 7); //big square for one frame
					} else if (p.framesDead < 2) {
						context.fillRect(p.x - 1, p.y - 1, 3, 3); //little square for 1 frame
					}
					//4 little pixel squares moving out from the point of explosion
					context.fillRect(p.x + p.framesDead, p.y + p.framesDead, 1, 1);
					context.fillRect(p.x - p.framesDead, p.y + p.framesDead, 1, 1);
					context.fillRect(p.x + p.framesDead, p.y - p.framesDead, 1, 1);
					context.fillRect(p.x - p.framesDead, p.y - p.framesDead, 1, 1);
					p.framesDead++;
				}
			} else {
				moveSingleShip(p, centroid);
				context.fillStyle = p.color;
				context.fillRect(p.x - 1, p.y - 1, 2, 2);
			}
		}
	}

	function findCentroid() {
		//find the statistical center of all the ships

		const centroid = { x: 0, y: 0 };
		let shipsAlive = 0;

		for (let i = 0; i < combat.numShips; i++) {
			if (!combat.ships[i].alive) continue;
			centroid.x += combat.ships[i].x;
			centroid.y += combat.ships[i].y;
			shipsAlive++;
		}

		centroid.x /= shipsAlive;
		centroid.y /= shipsAlive;

		//give some tendency to center, so they bunch in the middle
		centroid.x = centroid.x * 0.8 + (combat.arenaWidth / 2) * 0.2;
		centroid.y = centroid.y * 0.8 + (combat.arenaHeight / 2) * 0.2;
		return centroid;
	}

	function moveSingleShip(p: Ship, centroid: { x: number; y: number }) {
		//accelerate to group centroid
		p.vx += (centroid.x - p.x) * 0.001;
		p.vy += (centroid.y - p.y) * 0.001;

		//accelerate to enemy ships in adjacent grid cells
		let row;
		let col;
		let othership;
		let teammatesConsidered = 0;
		for (
			row = Math.max(p.gy - 1, 0);
			row < Math.min(p.gy + 2, combat.gridRows);
			row++
		) {
			for (
				col = Math.max(p.gx - 1, 0);
				col < Math.min(p.gx + 2, combat.gridColumns);
				col++
			) {
				if (combat.grid[row][col].ships.length < 2) continue;
				for (let i = 0; i < combat.grid[row][col].ships.length; i++) {
					othership = combat.grid[row][col].ships[i];
					if (!othership.alive) continue; //ignore dead ships
					if (othership.team == p.team) {
						teammatesConsidered++;

						if (teammatesConsidered > 3) continue; //don't fixate on teammates

						//mild acceleration to match teammates
						p.vx += othership.vx * 0.01;
						p.vy += othership.vy * 0.01;

						//mild acceleration to get space from teammates
						p.vx -= (othership.x - p.x) * 0.1;
						p.vy -= (othership.y - p.y) * 0.1;
					} else {
						p.vx += othership.vx * 0.2;
						p.vy += othership.vy * 0.2;
						p.vx += (othership.x - p.x) * 0.2; // acceleration toward enemies
						p.vy += (othership.y - p.y) * 0.2;
					}
				}
			}
		}

		//limit speed to max
		if (Math.abs(p.vx) > combat.maxShipSpeed)
			p.vx = p.vx < 0 ? -combat.maxShipSpeed : combat.maxShipSpeed;
		if (Math.abs(p.vy) > combat.maxShipSpeed)
			p.vy = p.vy < 0 ? -combat.maxShipSpeed : combat.maxShipSpeed;

		//move the ship
		/*p.vx += Math.random() * .1;
    p.vx += Math.random() * .1;
    p.vx -= Math.random() * .1;
    p.vx -= Math.random() * .1;*/

		p.x += p.vx;
		p.y += p.vy;

		//bounce off edges
		if (p.x > combat.arenaWidth) {
			p.x = combat.arenaWidth;
			p.vx = -combat.maxShipSpeed;
		} else if (p.x < 0) {
			p.x = 0;
			p.vx = combat.maxShipSpeed;
		}
		if (p.y > combat.arenaHeight) {
			p.y = combat.arenaHeight;
			p.vy = -combat.maxShipSpeed;
		} else if (p.y < 0) {
			p.y = 0;
			p.vy = combat.maxShipSpeed;
		}
	}

	function clearFrame() {
		canvas.width = canvas.width;
	}
}

//Grid cells for quicker grouping
export class Cell {
	ships: Ship[] = [];
	numShips = 0;
	add(ship: Ship) {
		this.ships[this.numShips++] = ship;
	}
}
export class Ship {
	alive = true;
	framesDead = 0;
	gx = 0;
	gy = 0;
	x: number;
	y: number;
	vx: number;
	vy: number;
	color: string;
	constructor(public team: 0 | 1) {
		switch (team) {
			case 0:
				this.x = Math.random() * 0.2 * combat.arenaWidth;
				this.y = Math.random() * combat.arenaHeight;
				this.vx = Math.random() * combat.maxShipSpeed;
				this.vy = Math.random() - 0.5;
				this.color = combat.leftFleetColor;
				break;
			case 1:
				this.x = (Math.random() * 0.2 + 0.8) * combat.arenaWidth;
				this.y = Math.random() * combat.arenaHeight;
				this.vx = -1 * Math.random() * combat.maxShipSpeed;
				this.vy = Math.random() - 0.5;
				this.color = combat.rightFleetColor;
				break;
		}
	}
}
export function createBattle() {
	combat.unitSize = 0;

	if (fleet.drifterCount >= fleet.probeCount) {
		combat.unitSize = fleet.probeCount / 100;
	} else {
		combat.unitSize = fleet.drifterCount / 100;
	}

	if (combat.unitSize < 1) {
		combat.unitSize = 1;
	}
	document.getElementById('battleScale')!.innerHTML = String(
		formatCompactNumber(combat.unitSize, 0),
	);

	let attackingDrifters = Math.random() * fleet.drifterCount;
	if (attackingDrifters < 1) {
		attackingDrifters = 1;
	}
	let defendingProbes = Math.random() * fleet.probeCount;
	if (defendingProbes < 1) {
		defendingProbes = 1;
	}
	const contestedMatter = Math.random() * industry.availableMatter;

	combat.battleID++;

	const newBattle = {
		id: combat.battleID,
		clipProbes: defendingProbes,
		drifterProbes: attackingDrifters,
		victory: false,
		loss: false,
		whiteFlag: 0,
		territory: contestedMatter,
		reportCount: 0,
		garbageFlag: 0,
	};

	combat.leftFleetSize = Math.ceil(defendingProbes / 1000000);
	if (combat.leftFleetSize > 200) {
		combat.leftFleetSize = 200;
	}
	if (combat.leftFleetSize == 200) {
		const hinder = Math.random();
		if (hinder < 0.5) {
			combat.leftFleetSize = Math.ceil(Math.random() * 175);
		}
	}

	combat.rightFleetSize = Math.ceil(attackingDrifters / 1000000);
	if (combat.rightFleetSize > 200) {
		combat.rightFleetSize = 200;
	}

	battleRestart();

	combat.battleName = 'Drifter Attack ' + newBattle.id;

	if (combat.battleNameFlag == 1) {
		combat.battleName = generateBattleName();
	}

	document.getElementById('battleName')!.innerHTML = String(combat.battleName);

	combat.battles.push(newBattle);
}

export function initBattleDisplay() {
	initRenderer();
}

function battleRestart() {
	combat.numLeftShips = 0;
	combat.numRightShips = 0;
	combat.numShips = 0;
	combat.ships = new Array();
	combat.grid = new Array(combat.gridRows);

	//reset the grid

	let row;
	let col;
	for (row = 0; row < combat.gridRows; row++) {
		combat.grid[row] = new Array();
		for (col = 0; col < combat.gridColumns; col++) {
			combat.grid[row][col] = new Cell();
		}
	}

	//create ships... alternate left team and right team so there's no advantage
	//for array position

	let leftShipTurn = false;
	let i = 0;
	while (
		combat.numLeftShips < combat.leftFleetSize ||
		combat.numRightShips < combat.rightFleetSize
	) {
		if (leftShipTurn) {
			combat.ships[i] = new Ship(0);
			combat.numLeftShips++;
			combat.numShips++;
			if (combat.numRightShips < combat.rightFleetSize) leftShipTurn = false;
		} else {
			combat.ships[i] = new Ship(1);
			combat.numRightShips++;
			combat.numShips++;
			if (combat.numLeftShips < combat.leftFleetSize) leftShipTurn = true;
		}
		i++;
	}
}
