import { state } from './state.js';
import { generateBattleName } from './battles.js';
import { formatCompactNumber } from './numbers.js';

//CANVAS BATTLE DISPLAY
function initRenderer() {
	battleRestart();

	// Both initial resets consume random numbers in the original patch.
	const canvas = document.getElementById('canvas');

	const context = canvas.getContext('2d');

	canvas.width = state.battleWIDTH;
	canvas.height = state.battleHEIGHT;

	setInterval(update, 16);

	battleRestart();

	function update() {
		clearFrame();
		updateGrid();
		moveShips();
		doCombat();
	}

	function checkForBattleEnd() {
		if (state.battles.length > 0) {
			if (state.numLeftShips == 0 || state.numRightShips == 0) {
				if (state.project121.flag == 1) {
					document.getElementById('victoryDiv').style.visibility = 'visible';

					if (state.numLeftShips == 0) {
						if (state.honorCount == 0) {
							state.bonusHonor = 0;
							state.honor = state.honor - state.battleLEFTSHIPS;
							state.honorCount = 1;
						}
						document.getElementById('battleResult').innerHTML = 'DEFEAT';
						document.getElementById('battleResultSign').innerHTML = '-';
						document.getElementById('honorAmount').innerHTML =
							state.battleLEFTSHIPS;
						document.getElementById('honorDisplay').innerHTML = Math.round(
							state.honor,
						).toLocaleString();
						state.threnodyTitle = state.battleName;
					}

					if (state.numRightShips == 0) {
						if (state.honorCount == 0) {
							state.honorReward = state.battleRIGHTSHIPS + state.bonusHonor;
							document.getElementById('honorAmount').innerHTML =
								state.honorReward;
							state.honor = state.honor + state.honorReward;

							if (state.project134.flag == 1) {
								state.bonusHonor = state.bonusHonor + 10;
							}

							state.honorCount = 1;
						}

						document.getElementById('battleResult').innerHTML = 'VICTORY';
						document.getElementById('battleResultSign').innerHTML = '+';
						document.getElementById('honorDisplay').innerHTML = Math.round(
							state.honor,
						).toLocaleString();
					}
				}

				state.battleEndDelay++;
			} else if (state.numLeftShips <= 4 || state.numRightShips <= 4) {
				state.battleClock = state.battleClock + 1;
				if (state.battleClock > 2000) {
					endBattle();
				}
			}

			if (state.battleEndDelay >= state.battleEndTimer) {
				endBattle();
			}

			state.masterBattleClock++;
			if (state.masterBattleClock >= 8000) {
				endBattle();
			}
		}
	}

	function endBattle() {
		document.getElementById('victoryDiv').style.visibility = 'hidden';
		state.honorCount = 0;
		state.battleClock = 0;
		state.masterBattleClock = 0;
		state.battleEndDelay = 0;
		state.battles.splice(0, 1);
	}

	function updateGrid() {
		//First clear grid out

		let p;
		let row;
		let col;
		for (row = 0; row < state.battleGRID_HEIGHT; row++) {
			for (col = 0; col < state.battleGRID_WIDTH; col++) {
				state.grid[row][col].ships.length = 0;
				state.grid[row][col].numShips = 0;
			}
		}

		//update Grid cells with ships in each cell

		for (let i = 0; i < state.numShips; i++) {
			p = state.ships[i];
			if (!state.ships[i].alive) continue;

			//figure out which grid cell the ship is in

			p.gx = Math.floor(p.x * state.battleINV_GRID_WIDTH);
			p.gy = Math.floor(p.y * state.battleINV_GRID_HEIGHT);

			if (p.gx < 0) {
				p.gx = 0;
			}
			if (p.gy < 0) {
				p.gy = 0;
			}
			if (p.gx > state.battleGRID_WIDTH - 1) {
				p.gx = state.battleGRID_WIDTH - 1;
			}
			if (p.gy > state.battleGRID_HEIGHT - 1) {
				p.gy = state.battleGRID_HEIGHT - 1;
			}

			state.grid[p.gy][p.gx].add(p); //add ship to this grid cell
		}
	}

	function doCombat() {
		const pX = state.probeCombat * state.probeCombatBaseRate;

		//        if (battleNameFlag == 1){
		//        pX = pX*2;
		//        }

		const dX = state.drifterCombat;

		let p;
		let row;
		let col;
		let numLeftTeam;
		let numRightTeam;
		let diceRoll;
		let ooda = 0;

		if (state.attackSpeedFlag == 1) {
			ooda = state.probeSpeed * 0.2;
		}

		for (row = 0; row < state.battleGRID_HEIGHT; row++) {
			for (col = 0; col < state.battleGRID_WIDTH; col++) {
				//First Check if there are enough ships in this cell to do combat

				if (state.grid[row][col].numShips < 2) continue;

				numLeftTeam = 0;
				numRightTeam = 0;

				//Now count how many ships for each team in this cell;

				for (let i = 0; i < state.grid[row][col].numShips; i++) {
					p = state.grid[row][col].ships[i];
					if (!p.alive) continue;
					if (p.team == 0) numLeftTeam++;
					else numRightTeam++;
				}

				if (numLeftTeam == 0 || numRightTeam == 0) continue;

				//now we have at least one ship of each team in this cell.
				//roll a weighted die to see if each ship gets killed

				for (let i = 0; i < state.grid[row][col].numShips; i++) {
					p = state.grid[row][col].ships[i];
					if (p.team == 0) {
						diceRoll =
							Math.random() * dX * ((numRightTeam / numLeftTeam) * 0.5);
						state.battleDEATH_THRESHOLD = state.battleDEATH_THRESHOLD + ooda;
					} else {
						diceRoll =
							(Math.random() * pX + state.probeCombat * 0.1) *
							((numLeftTeam / numRightTeam) * 0.5);
					}
					if (diceRoll > state.battleDEATH_THRESHOLD) {
						p.alive = false;
						if (p.team == 0) {
							state.numLeftShips--;
							if (state.unitSize > state.probeCount) {
								state.unitSize = state.probeCount;
							}
							state.probeCount = state.probeCount - state.unitSize;
							state.probesLostCombat = state.probesLostCombat + state.unitSize;
							document.getElementById('probesLostCombatDisplay').innerHTML =
								formatCompactNumber(state.probesLostCombat);
						} else {
							state.numRightShips--;
							if (state.unitSize > state.drifterCount) {
								state.unitSize = state.drifterCount;
							}
							state.drifterCount = state.drifterCount - state.unitSize;
							state.driftersKilled = state.driftersKilled + state.unitSize;
							document.getElementById('driftersKilled').innerHTML =
								formatCompactNumber(state.driftersKilled);
							document.getElementById('drifterCount').innerHTML =
								formatCompactNumber(state.drifterCount);
						}
					}

					state.battleDEATH_THRESHOLD = 0.5;
				}
			}
		}

		checkForBattleEnd();
	}

	function moveShips() {
		let p;
		const centroid = findCentroid();

		for (let i = 0; i < state.numShips; i++) {
			p = state.ships[i];
			if (!p.alive) {
				if (p.framesDead < 10) {
					//draw explosion
					context.fillStyle = state.battleEXPLODECOLOR;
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

		for (let i = 0; i < state.numShips; i++) {
			if (!state.ships[i].alive) continue;
			centroid.x += state.ships[i].x;
			centroid.y += state.ships[i].y;
			shipsAlive++;
		}

		centroid.x /= shipsAlive;
		centroid.y /= shipsAlive;

		//give some tendency to center, so they bunch in the middle
		centroid.x = centroid.x * 0.8 + (state.battleWIDTH / 2) * 0.2;
		centroid.y = centroid.y * 0.8 + (state.battleHEIGHT / 2) * 0.2;
		return centroid;
	}

	function moveSingleShip(p, centroid) {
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
			row < Math.min(p.gy + 2, state.battleGRID_HEIGHT);
			row++
		) {
			for (
				col = Math.max(p.gx - 1, 0);
				col < Math.min(p.gx + 2, state.battleGRID_WIDTH);
				col++
			) {
				if (state.grid[row][col].ships.length < 2) continue;
				for (let i = 0; i < state.grid[row][col].ships.length; i++) {
					othership = state.grid[row][col].ships[i];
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
		if (Math.abs(p.vx) > state.battleMAXSPEED)
			p.vx = p.vx < 0 ? -state.battleMAXSPEED : state.battleMAXSPEED;
		if (Math.abs(p.vy) > state.battleMAXSPEED)
			p.vy = p.vy < 0 ? -state.battleMAXSPEED : state.battleMAXSPEED;

		//move the ship
		/*p.vx += Math.random() * .1;
    p.vx += Math.random() * .1;
    p.vx -= Math.random() * .1;
    p.vx -= Math.random() * .1;*/

		p.x += p.vx;
		p.y += p.vy;

		//bounce off edges
		if (p.x > state.battleWIDTH) {
			p.x = state.battleWIDTH;
			p.vx = -state.battleMAXSPEED;
		} else if (p.x < 0) {
			p.x = 0;
			p.vx = state.battleMAXSPEED;
		}
		if (p.y > state.battleHEIGHT) {
			p.y = state.battleHEIGHT;
			p.vy = -state.battleMAXSPEED;
		} else if (p.y < 0) {
			p.y = 0;
			p.vy = state.battleMAXSPEED;
		}
	}

	//Clear the screen,

	//		e.preventDefault();
	//		battleRestart();
	//	}

	function clearFrame() {
		canvas.width = canvas.width;

		//        ctx.font = "16px Times";
		//        ctx.fillStyle="white";
		//        ctx.fillText("Combat",10,20);
	}
}

//Grid cells for quicker grouping
export function Cell() {
	this.ships = new Array();
	this.numShips = 0;
	this.add = function (ship) {
		this.ships[this.numShips++] = ship;
	};
}

export function Ship(team) {
	this.alive = true;

	this.team = team;
	this.framesDead = 0;
	//grid cell coord - we'll set this later
	this.gx = 0;
	this.gy = 0;

	switch (team) {
		case 0:
			this.x = Math.random() * 0.2 * state.battleWIDTH;
			this.y = Math.random() * state.battleHEIGHT;
			this.vx = Math.random() * state.battleMAXSPEED;
			this.vy = Math.random() - 0.5;
			this.color = state.battleLEFTCOLOR;
			break;
		case 1:
			this.x = (Math.random() * 0.2 + 0.8) * state.battleWIDTH;
			this.y = Math.random() * state.battleHEIGHT;
			this.vx = -1 * Math.random() * state.battleMAXSPEED;
			this.vy = Math.random() - 0.5;
			this.color = state.battleRIGHTCOLOR;
			break;
	}
}

export function createBattle() {
	state.unitSize = 0;

	if (state.drifterCount >= state.probeCount) {
		state.unitSize = state.probeCount / 100;
	} else {
		state.unitSize = state.drifterCount / 100;
	}

	if (state.unitSize < 1) {
		state.unitSize = 1;
	}
	document.getElementById('battleScale').innerHTML = formatCompactNumber(
		state.unitSize,
		0,
	);

	let rr = Math.random() * state.drifterCount;
	if (rr < 1) {
		rr = 1;
	}
	let ss = Math.random() * state.probeCount;
	if (ss < 1) {
		ss = 1;
	}
	const tt = Math.random() * state.availableMatter;

	state.battleID++;

	const newBattle = {
		id: state.battleID,
		clipProbes: ss,
		drifterProbes: rr,
		victory: false,
		loss: false,
		whiteFlag: 0,
		territory: tt,
		reportCount: 0,
		garbageFlag: 0,
	};

	state.battleLEFTSHIPS = Math.ceil(ss / 1000000);
	if (state.battleLEFTSHIPS > 200) {
		state.battleLEFTSHIPS = 200;
	}
	if (state.battleLEFTSHIPS == 200) {
		const hinder = Math.random();
		if (hinder < 0.5) {
			state.battleLEFTSHIPS = Math.ceil(Math.random() * 175);
		}
	}

	state.battleRIGHTSHIPS = Math.ceil(rr / 1000000);
	if (state.battleRIGHTSHIPS > 200) {
		state.battleRIGHTSHIPS = 200;
	}

	battleRestart();

	state.battleName = 'Drifter Attack ' + newBattle.id;

	if (state.battleNameFlag == 1) {
		state.battleName = generateBattleName();
	}

	document.getElementById('battleName').innerHTML = state.battleName;

	state.battles.push(newBattle);
}

export function initBattleDisplay() {
	initRenderer();
}

function battleRestart() {
	state.numLeftShips = 0;
	state.numRightShips = 0;
	state.numShips = 0;
	state.ships = new Array();
	state.grid = new Array(state.battleGRID_HEIGHT);

	//reset the grid

	let row;
	let col;
	for (row = 0; row < state.battleGRID_HEIGHT; row++) {
		state.grid[row] = new Array();
		for (col = 0; col < state.battleGRID_WIDTH; col++) {
			state.grid[row][col] = new Cell();
		}
	}

	//create ships... alternate left team and right team so there's no advantage
	//for array position

	let leftShipTurn = false;
	let i = 0;
	while (
		state.numLeftShips < state.battleLEFTSHIPS ||
		state.numRightShips < state.battleRIGHTSHIPS
	) {
		if (leftShipTurn) {
			state.ships[i] = new Ship(0);
			state.numLeftShips++;
			state.numShips++;
			if (state.numRightShips < state.battleRIGHTSHIPS) leftShipTurn = false;
		} else {
			state.ships[i] = new Ship(1);
			state.numRightShips++;
			state.numShips++;
			if (state.numLeftShips < state.battleLEFTSHIPS) leftShipTurn = true;
		}
		i++;
	}
}
