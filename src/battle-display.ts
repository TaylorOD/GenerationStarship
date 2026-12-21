import { host, ui } from './ui.js';
import { cadence, every } from './scheduler.js';
import { combat, research, fleet, industry } from './state.js';
import { generateBattleName } from './battles.js';
import { formatCompactNumber } from './numbers.js';

//CANVAS BATTLE DISPLAY
function initRenderer() {
	battleRestart();

	// Both initial resets consume random numbers in the original patch.
	const context = host.arena(combat.arenaWidth, combat.arenaHeight);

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
					ui.victoryDiv.style.visibility = 'visible';

					if (combat.numLeftShips == 0) {
						if (combat.honorCount == 0) {
							combat.bonusHonor = 0;
							combat.honor = combat.honor - combat.leftFleetSize;
							combat.honorCount = 1;
						}
						ui.battleResult.textContent = 'DEFEAT';
						ui.battleResultSign.textContent = '-';
						ui.honorAmount.textContent = String(combat.leftFleetSize);
						ui.honorDisplay.textContent = String(
							Math.round(combat.honor).toLocaleString(),
						);
						combat.threnodyTitle = combat.battleName;
					}

					if (combat.numRightShips == 0) {
						if (combat.honorCount == 0) {
							combat.honorReward = combat.rightFleetSize + combat.bonusHonor;
							ui.honorAmount.textContent = String(combat.honorReward);
							combat.honor = combat.honor + combat.honorReward;

							if (research.project134.flag == 1) {
								combat.bonusHonor = combat.bonusHonor + 10;
							}

							combat.honorCount = 1;
						}

						ui.battleResult.textContent = 'VICTORY';
						ui.battleResultSign.textContent = '+';
						ui.honorDisplay.textContent = String(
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
		ui.victoryDiv.style.visibility = 'hidden';
		combat.honorCount = 0;
		combat.battleClock = 0;
		combat.masterBattleClock = 0;
		combat.battleEndDelay = 0;
		combat.battles.splice(0, 1);
	}

	function updateGrid() {
		//First clear grid out

		let ship;
		let row;
		let column;
		for (row = 0; row < combat.gridRows; row++) {
			for (column = 0; column < combat.gridColumns; column++) {
				combat.grid[row][column].ships.length = 0;
				combat.grid[row][column].numShips = 0;
			}
		}

		//update Grid cells with ships in each cell

		for (let i = 0; i < combat.numShips; i++) {
			ship = combat.ships[i];
			if (!combat.ships[i].alive) continue;

			//figure out which grid cell the ship is in

			ship.gridColumn = Math.floor(ship.x * combat.inverseCellWidth);
			ship.gridRow = Math.floor(ship.y * combat.inverseCellHeight);

			if (ship.gridColumn < 0) {
				ship.gridColumn = 0;
			}
			if (ship.gridRow < 0) {
				ship.gridRow = 0;
			}
			if (ship.gridColumn > combat.gridColumns - 1) {
				ship.gridColumn = combat.gridColumns - 1;
			}
			if (ship.gridRow > combat.gridRows - 1) {
				ship.gridRow = combat.gridRows - 1;
			}

			combat.grid[ship.gridRow][ship.gridColumn].add(ship); //add ship to this grid cell
		}
	}

	function doCombat() {
		const probeAttack = fleet.probeCombat * fleet.probeCombatBaseRate;

		const drifterAttack = fleet.drifterCombat;

		let ship;
		let row;
		let column;
		let numLeftTeam;
		let numRightTeam;
		let diceRoll;
		let speedBonus = 0;

		if (fleet.attackSpeedFlag == 1) {
			speedBonus = fleet.probeSpeed * 0.2;
		}

		for (row = 0; row < combat.gridRows; row++) {
			for (column = 0; column < combat.gridColumns; column++) {
				//First Check if there are enough ships in this cell to do combat

				if (combat.grid[row][column].numShips < 2) continue;

				numLeftTeam = 0;
				numRightTeam = 0;

				for (let i = 0; i < combat.grid[row][column].numShips; i++) {
					ship = combat.grid[row][column].ships[i];
					if (!ship.alive) continue;
					if (ship.team == 0) numLeftTeam++;
					else numRightTeam++;
				}

				if (numLeftTeam == 0 || numRightTeam == 0) continue;

				//now we have at least one ship of each team in this cell.
				//roll a weighted die to see if each ship gets killed

				for (let i = 0; i < combat.grid[row][column].numShips; i++) {
					ship = combat.grid[row][column].ships[i];
					if (ship.team == 0) {
						diceRoll =
							Math.random() *
							drifterAttack *
							((numRightTeam / numLeftTeam) * 0.5);
						combat.deathThreshold = combat.deathThreshold + speedBonus;
					} else {
						diceRoll =
							(Math.random() * probeAttack + fleet.probeCombat * 0.1) *
							((numLeftTeam / numRightTeam) * 0.5);
					}
					if (diceRoll > combat.deathThreshold) {
						ship.alive = false;
						if (ship.team == 0) {
							combat.numLeftShips--;
							if (combat.unitSize > fleet.probeCount) {
								combat.unitSize = fleet.probeCount;
							}
							fleet.probeCount = fleet.probeCount - combat.unitSize;
							fleet.probesLostCombat = fleet.probesLostCombat + combat.unitSize;
							ui.probesLostCombatDisplay.textContent = String(
								formatCompactNumber(fleet.probesLostCombat),
							);
						} else {
							combat.numRightShips--;
							if (combat.unitSize > fleet.drifterCount) {
								combat.unitSize = fleet.drifterCount;
							}
							fleet.drifterCount = fleet.drifterCount - combat.unitSize;
							fleet.driftersKilled = fleet.driftersKilled + combat.unitSize;
							ui.driftersKilled.textContent = String(
								formatCompactNumber(fleet.driftersKilled),
							);
							ui.drifterCount.textContent = String(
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
		let ship;
		const centroid = findCentroid();

		for (let i = 0; i < combat.numShips; i++) {
			ship = combat.ships[i];
			if (!ship.alive) {
				if (ship.framesDead < 10) {
					//draw explosion
					context.fillStyle = combat.explosionColor;
					if (ship.framesDead < 1) {
						context.fillRect(ship.x - 3, ship.y - 3, 7, 7); //big square for one frame
					} else if (ship.framesDead < 2) {
						context.fillRect(ship.x - 1, ship.y - 1, 3, 3); //little square for 1 frame
					}
					//4 little pixel squares moving out from the point of explosion
					context.fillRect(
						ship.x + ship.framesDead,
						ship.y + ship.framesDead,
						1,
						1,
					);
					context.fillRect(
						ship.x - ship.framesDead,
						ship.y + ship.framesDead,
						1,
						1,
					);
					context.fillRect(
						ship.x + ship.framesDead,
						ship.y - ship.framesDead,
						1,
						1,
					);
					context.fillRect(
						ship.x - ship.framesDead,
						ship.y - ship.framesDead,
						1,
						1,
					);
					ship.framesDead++;
				}
			} else {
				moveSingleShip(ship, centroid);
				context.fillStyle = ship.color;
				context.fillRect(ship.x - 1, ship.y - 1, 2, 2);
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

	function moveSingleShip(ship: Ship, centroid: { x: number; y: number }) {
		//accelerate to group centroid
		ship.velocityX += (centroid.x - ship.x) * 0.001;
		ship.velocityY += (centroid.y - ship.y) * 0.001;

		//accelerate to enemy ships in adjacent grid cells
		let row;
		let column;
		let otherShip;
		let teammatesConsidered = 0;
		for (
			row = Math.max(ship.gridRow - 1, 0);
			row < Math.min(ship.gridRow + 2, combat.gridRows);
			row++
		) {
			for (
				column = Math.max(ship.gridColumn - 1, 0);
				column < Math.min(ship.gridColumn + 2, combat.gridColumns);
				column++
			) {
				if (combat.grid[row][column].ships.length < 2) continue;
				for (let i = 0; i < combat.grid[row][column].ships.length; i++) {
					otherShip = combat.grid[row][column].ships[i];
					if (!otherShip.alive) continue; //ignore dead ships
					if (otherShip.team == ship.team) {
						teammatesConsidered++;

						if (teammatesConsidered > 3) continue; //don't fixate on teammates

						//mild acceleration to match teammates
						ship.velocityX += otherShip.velocityX * 0.01;
						ship.velocityY += otherShip.velocityY * 0.01;

						//mild acceleration to get space from teammates
						ship.velocityX -= (otherShip.x - ship.x) * 0.1;
						ship.velocityY -= (otherShip.y - ship.y) * 0.1;
					} else {
						ship.velocityX += otherShip.velocityX * 0.2;
						ship.velocityY += otherShip.velocityY * 0.2;
						ship.velocityX += (otherShip.x - ship.x) * 0.2; // acceleration toward enemies
						ship.velocityY += (otherShip.y - ship.y) * 0.2;
					}
				}
			}
		}

		//limit speed to max
		if (Math.abs(ship.velocityX) > combat.maxShipSpeed)
			ship.velocityX =
				ship.velocityX < 0 ? -combat.maxShipSpeed : combat.maxShipSpeed;
		if (Math.abs(ship.velocityY) > combat.maxShipSpeed)
			ship.velocityY =
				ship.velocityY < 0 ? -combat.maxShipSpeed : combat.maxShipSpeed;

		//move the ship
		/*ship.velocityX += Math.random() * .1;
    ship.velocityX += Math.random() * .1;
    ship.velocityX -= Math.random() * .1;
    ship.velocityX -= Math.random() * .1;*/

		ship.x += ship.velocityX;
		ship.y += ship.velocityY;

		//bounce off edges
		if (ship.x > combat.arenaWidth) {
			ship.x = combat.arenaWidth;
			ship.velocityX = -combat.maxShipSpeed;
		} else if (ship.x < 0) {
			ship.x = 0;
			ship.velocityX = combat.maxShipSpeed;
		}
		if (ship.y > combat.arenaHeight) {
			ship.y = combat.arenaHeight;
			ship.velocityY = -combat.maxShipSpeed;
		} else if (ship.y < 0) {
			ship.y = 0;
			ship.velocityY = combat.maxShipSpeed;
		}
	}

	function clearFrame() {
		context.clear();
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
	gridColumn = 0;
	gridRow = 0;
	x: number;
	y: number;
	velocityX: number;
	velocityY: number;
	color: string;
	constructor(public team: 0 | 1) {
		switch (team) {
			case 0:
				this.x = Math.random() * 0.2 * combat.arenaWidth;
				this.y = Math.random() * combat.arenaHeight;
				this.velocityX = Math.random() * combat.maxShipSpeed;
				this.velocityY = Math.random() - 0.5;
				this.color = combat.leftFleetColor;
				break;
			case 1:
				this.x = (Math.random() * 0.2 + 0.8) * combat.arenaWidth;
				this.y = Math.random() * combat.arenaHeight;
				this.velocityX = -1 * Math.random() * combat.maxShipSpeed;
				this.velocityY = Math.random() - 0.5;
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
	ui.battleScale.textContent = String(formatCompactNumber(combat.unitSize, 0));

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

	ui.battleName.textContent = String(combat.battleName);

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
	let column;
	for (row = 0; row < combat.gridRows; row++) {
		combat.grid[row] = new Array();
		for (column = 0; column < combat.gridColumns; column++) {
			combat.grid[row][column] = new Cell();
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
