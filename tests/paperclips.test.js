import { changedPixels } from '../scripts/visual.js';
import { testClock } from './test-clock.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';

const revision = '7ee595fdf0be4787d0037f3611620fd1f12432e2';
const origin = 'http://paperclips.test/';
const cache = new Map();
async function openGame(browser, legacy, viewport, hasTouch = false) {
	const page = await browser.newPage({ viewport, hasTouch });
	const errors = [];
	page.on('pageerror', (error) => errors.push(error.message));
	await page.route('**/*', (route) => {
		const url = new URL(route.request().url());
		if (url.origin + '/' !== origin) return route.abort();
		const file = url.pathname.slice(1);
		const key = legacy + file;
		if (!cache.has(key))
			cache.set(
				key,
				legacy
					? execFileSync(
							'git',
							[
								'show',
								(legacy === 'upstream'
									? 'edd9ee13364c41e2e12ed4e793073c79013a4122'
									: revision) +
									':' +
									file,
							],
							{
								maxBuffer: 8e6,
							},
						)
					: readFileSync('dist/' + file),
			);
		const type = {
			html: 'text/html',
			css: 'text/css',
			js: 'text/javascript',
			png: 'image/png',
			mp3: 'audio/mpeg',
		}[file.split('.').pop()];
		return route.fulfill({ contentType: type, body: cache.get(key) });
	});
	// Run original parity scenarios with the original layout.
	if (!legacy)
		await page.addInitScript(() => {
			if (!localStorage.getItem('paperclips:theme'))
				localStorage.setItem('paperclips:theme', 'classic');
		});
	await page.addInitScript(testClock);
	await page.goto(origin + 'index.html');
	await page.locator('a img').click({ timeout: 4000 });
	await page.waitForLoadState();
	return { page, errors, legacy };
}

async function sample({ page, legacy }, phase) {
	return page.evaluate(
		async ({ legacy, phase }) => {
			const s = legacy ? window : {};
			if (!legacy) {
				const groups = await import('./src/state.js');
				for (const group of Object.values(groups))
					for (const key of Object.keys(group))
						Object.defineProperty(s, key, {
							get: () => group[key],
							set: (value) => {
								group[key] = value;
							},
						});
			}
			const storage = legacy ? window : await import('./src/storage.js');
			const click = (id) => document.getElementById(id).click();
			if (phase === 'opening')
				for (let i = 0; i < 100; i++) click('btnMakePaperclip');
			if (phase === 'research') {
				Object.assign(s, {
					funds: 500,
					compFlag: 1,
					projectsFlag: 1,
					standardOps: 900,
					operations: 900,
					clipmakerLevel: 1,
					[legacy ? 'qFlag' : 'quantumUnlocked']: 1,
				});
				window.advance(100);
				click('projectButton1');
				if (!s.project1.flag) throw Error('project purchase failed');
			}
			if (phase === 'tournament') {
				Object.assign(s, {
					memory: 50,
					standardOps: 40000,
					operations: 40000,
					strategyEngineFlag: 1,
					investmentEngineFlag: 1,
				});
				s.project20.flag = 1;
				window.advance(100);
				click('projectButton60');
				if (!s.project60.flag) throw Error('strategy purchase failed');
				click('btnInvest');
				click('btnNewTournament');
				document.getElementById('stratPicker').value = '1';
				window.advance(100);
				click('btnRunTournament');
			}
			if (phase === 'battle')
				Object.assign(s, {
					probeCount: 2e7,
					drifterCount: 3e6,
					probeCombat: 3,
				});
			if (phase === 'factory')
				Object.assign(s, {
					humanFlag: 0,
					factoryLevel: 2,
					wireDroneLevel: 2,
					harvesterLevel: 2,
					farmLevel: 10,
					swarmFlag: 1,
				});
			if (phase === 'space') {
				Object.assign(s, {
					spaceFlag: 1,
					probeCount: 100,
					probeSpeed: 1,
					probeRep: 1,
					probeNav: 1,
					probeTrust: 10,
				});
				window.advance(100);
				click('btnRaiseProbeHaz');
				if (s.probeHaz !== 1) throw Error('probe adjustment failed');
			}
			if (phase === 'ending') {
				s.project216.flag = 1;
				Object.assign(s, {
					wire: 0,
					wireDroneLevel: 0,
					harvesterLevel: 0,
					probeCount: 0,
					dismantle: 6,
					endTimer6: 550,
					milestoneFlag: 16,
				});
			}
			window.advance(5000);
			if (!localStorage.saveGame) throw Error('autosave failed');
			if (
				phase === 'tournament' &&
				s[legacy ? 'tourneyInProg' : 'tournamentInProgress'] !== 0
			)
				throw Error('unfinished tournament');
			if (phase === 'battle' && !s.battleFlag)
				throw Error('battle did not start');
			if (phase === 'ending' && s.milestoneFlag !== 21)
				throw Error('credits did not finish ' + s.endTimer6);
			storage.save();
			return {
				save: Object.fromEntries(
					Object.entries(localStorage).filter(
						([key]) => !key.startsWith('paperclips:'),
					),
				),
				ids: s.projects.map((p) => p.id),
				// Compare the visible game. The announcement region is outside the page.
				text: legacy
					? document.body.innerText
					: document.getElementById('page').innerText,
				projects: s.projects.map((p) => [
					p.title,
					p.priceTag,
					p.description,
					p.trigger(),
					p.cost(),
				]),
				strategies: Array.from(
					document.querySelector('#stratPicker').options,
					(o) => o.text,
				),
				disabled: Array.from(
					document.querySelectorAll('button:disabled'),
					(b) => b.id,
				),
			};
		},
		{ legacy, phase },
	);
}

test('compare the original patch with the modules', async (t) => {
	const browser = await chromium.launch({
		channel:
			process.env.CHROME_CHANNEL ||
			(process.platform === 'win32' ? 'chrome' : undefined),
	});
	t.after(() => browser.close());
	const original = await openGame(browser, true);
	const upstream = await openGame(browser, 'upstream');
	const current = await openGame(browser, false);
	for (const game of [original, current, upstream]) {
		assert.deepEqual(
			await game.page.evaluate(() => window.intervals()),
			[16, 100, 1000, 2500, 100, 10, 100],
		);
	}
	for (const phase of [
		'opening',
		'research',
		'tournament',
		'factory',
		'space',
		'battle',
		'reload',
		'ending',
	]) {
		await t.test(phase, async () => {
			if (phase === 'reload') {
				const oldSave = await original.page.evaluate(() => ({
					...localStorage,
				}));
				await current.page.evaluate((data) => {
					localStorage.clear();
					Object.assign(localStorage, data);
				}, oldSave);
				await Promise.all([
					current.page.reload(),
					original.page.reload(),
					upstream.page.reload(),
				]);
			}
			const expected = await sample(original, phase);
			const patch = await sample(upstream, phase);
			assert.deepEqual(patch.ids, expected.ids);
			assert.deepEqual(patch.projects, expected.projects);
			for (const [key, value] of Object.entries(patch.save)) {
				const record = JSON.parse(value);
				// RandomDude4 stored both spellings. The extra field was never used for purchases.
				if (key === 'saveGame') {
					assert.equal(record.clippperCost, 5);
					delete record.clippperCost;
				}
				assert.deepEqual(record, JSON.parse(expected.save[key]));
			}
			const actual = await sample(current, phase);
			if (phase === 'ending') {
				// One extra credit pushes an earlier swarm gift out of the eight line console.
				const lines = expected.text.split('\n');
				const gift = lines.findLastIndex((line) =>
					line.endsWith(
						'The swarm has generated a gift of 1 additional computational capacity',
					),
				);
				assert.ok(gift >= 0);
				lines.splice(gift, 1);
				const patch = lines.findIndex((line) => line.endsWith('by RandomDude'));
				lines.splice(
					patch + 1,
					0,
					'\u00a0.\u00a0Mobile and modernization patch by Taylor Dorsett',
				);
				expected.text = lines.join('\n');
			}
			assert.equal(actual.ids.length, 96);
			if (phase === 'reload' || phase === 'ending') {
				// The original forgets A100 on reload. Only the saved pick should differ.
				const game = JSON.parse(expected.save.saveGame);
				assert.equal(game.pick, '10');
				game.pick = '1';
				expected.save.saveGame = JSON.stringify(game);
			}
			// Original saves omitted Harvester Drone Production.
			const saved = JSON.parse(expected.save.saveGame);
			// This fixture starts after the credits title. Only the original clock adds five seconds.
			if (phase === 'ending') {
				saved.ticks -= 500;
				expected.text = expected.text.replace('[00:00:40]', '[00:00:35]');
			}
			saved.probeHarv = 0;
			expected.save.saveGame = JSON.stringify(saved);
			assert.deepEqual(actual, expected);
			for (const game of [original, current, upstream])
				assert.deepEqual(game.errors, []);
			if (phase === 'opening' || phase === 'research') {
				const before = await original.page.screenshot({
						animations: 'disabled',
					}),
					// The original has no floating settings control.
					after = await current.page.screenshot({
						animations: 'disabled',
						style: '#settingsButton {visibility:hidden!important}',
					});
				if (process.env.SHOTS)
					writeFileSync(process.env.SHOTS + '/' + phase + '.png', after);
				assert.ok(before.equals(after), 'browser screenshots differ');
			}
		});
	}
	await t.test(
		'manual slots do not duplicate projects or strategies',
		async () => {
			const result = await current.page.evaluate(async () => {
				const { save, load } = await import('./src/storage.js');
				const { business, research, tournament } =
					await import('./src/state.js');
				const before = business.clips;
				save(1);
				business.clips = 42;
				save(2);
				load(1);
				load(1);
				const ok =
					business.clips === before &&
					new Set(research.activeProjects).size ===
						research.activeProjects.length &&
					document.querySelector('#stratPicker').options.length ===
						tournament.strategies.length + 1;
				load(2);
				return ok && business.clips === 42;
			});
			assert.ok(result);
		},
	);
	await t.test(
		'missed production runs once and respects the background setting',
		async () => {
			const { page, errors } = await openGame(browser, false);
			const simulateAbsence = async (ms) => {
				const { business, run } = await import('./src/state.js');
				business.clips = 1;
				business.clipmakerLevel = 100;
				window.advance(100);
				const before = run.ticks;
				const start = Date.now();
				Date.now = () => start;
				const visibility = (hidden) => {
					Object.defineProperty(document, 'hidden', {
						value: hidden,
						configurable: true,
					});
					document.dispatchEvent(new Event('visibilitychange'));
				};
				visibility(true);
				window.advance(ms);
				if (run.ticks !== before) throw Error('hidden timers');
				Date.now = () => start + ms;
				visibility(false);
				visibility(false);
				return before;
			};
			const toggle = page.locator('#backgroundProgress');
			assert.equal(await toggle.isChecked(), false);
			// Trying the setting without any missed turns should leave a timed run intact.
			await page.locator('#settingsButton').click();
			await toggle.check();
			await page.evaluate(() => window.advance(100));
			const clock = page.locator('#readoutClock');
			assert.equal(await clock.textContent(), '[Untimed]');
			await toggle.uncheck();
			await page.evaluate(() => window.advance(100));
			assert.equal(await clock.textContent(), '[00:00:00]');
			await page.locator('#doneSettings').click();
			const initial = await page.evaluate(simulateAbsence, 5000);
			assert.equal(
				await page.evaluate(
					async () => (await import('./src/state.js')).run.ticks,
				),
				initial,
			);
			await page.evaluate(async () => {
				(await import('./src/state.js')).business.wire = 1000;
				document.querySelector('#backgroundProgress').click();
			});
			const before = await page.evaluate(simulateAbsence, 10000);
			await page.locator('#catchUp').waitFor({ state: 'detached' });
			const totals = () =>
				page.evaluate(async () => {
					const { business, run } = await import('./src/state.js');
					return [run.ticks, business.clips];
				});
			assert.deepEqual(await totals(), [before + 1000, 1001]);
			await page.evaluate(() => {
				window.advance(100);
				document.querySelector('#backgroundProgress').click();
			});
			assert.deepEqual(await totals(), [before + 1010, 1001]);
			const disabled = await page.evaluate(simulateAbsence, 5000);
			assert.equal((await totals())[0], disabled);
			assert.equal(
				await page.evaluate(async () => {
					const { exportGame, readGame } = await import('./src/transfer.js');
					return readGame(exportGame(['Test'])).records.saveGame.untimed;
				}),
				true,
			);
			await page.reload();
			await page.evaluate(() => window.advance(100));
			assert.equal(await toggle.isChecked(), false);
			assert.equal(
				await page.locator('#readoutClock').textContent(),
				'[Untimed]',
			);
			assert.deepEqual(errors, []);
			await page.close();
		},
	);
	await t.test(
		'suspended save catches up after a fresh page load',
		async () => {
			const { page, errors } = await openGame(browser, false);

			await page.evaluate(async () => {
				const { business } = await import('./src/state.js');
				business.clips = 1;
				document.querySelector('#backgroundProgress').click();
				business.clipmakerLevel = 10;
				window.advance(100);
				Date.now = () => 15000;
				window.dispatchEvent(new Event('pagehide'));
			});
			await page.reload();
			await page.locator('#catchUp').waitFor({ state: 'detached' });
			const ticks = () =>
				page.evaluate(async () => (await import('./src/state.js')).run.ticks);
			assert.equal(await ticks(), 510);
			await page.reload();
			assert.equal(await ticks(), 510);
			assert.deepEqual(errors, []);
			await page.close();
		},
	);
	await t.test('only the credits title stops the timer', async () => {
		const { page } = await openGame(browser, false);
		await page.evaluate(async () => {
			const { computer, run, business, research, fleet } =
				await import('./src/state.js');
			Object.assign(run, {
				humanFlag: 0,
				ticks: 1759800,
				dismantle: 7,
				endTimer6: 400,
				milestoneFlag: 15,
				finalClips: 100,
				welcomeIndex: 100,
			});
			business.clips = 3e55;
			business.wire = 0;
			research.project216.flag = 1;
			fleet.spaceFlag = 1;
			computer.processors = 0;
			computer.memory = 0;
		});
		const advance = (ms) => page.evaluate((ms) => window.advance(ms), ms);
		const timer = page.locator('#readoutClock');
		await advance(990);
		assert.equal(await timer.textContent(), '[04:53:18]');
		await advance(10);
		assert.equal(await timer.textContent(), '[04:53:19]');
		assert.equal(
			await page.locator('#readout1').textContent(),
			'Universal Paperclips',
		);
		await advance(5500);
		assert.equal(await timer.textContent(), '[04:53:19]');
		assert.match(
			await page.locator('#readout1').textContent(),
			/Everybody House Games/,
		);
		await page.reload();
		await advance(1500);
		assert.equal(await timer.textContent(), '[04:53:19]');
		await page.close();
	});
	await t.test('repeated output only changes the DOM once', async () => {
		const changes = await current.page.evaluate(async () => {
			const { bindOutput } = await import('./src/render.js');
			const button = document.createElement('button');
			const observer = new MutationObserver(() => {});
			observer.observe(button, { childList: true, attributes: true });
			const out = bindOutput(button);
			for (let i = 0; i < 100; i++) {
				out.textContent = '<test>';
				out.disabled = true;
				out.style.display = 'none';
			}
			const records = observer.takeRecords().length;
			observer.disconnect();
			return [records, button.childElementCount];
		});
		assert.deepEqual(changes, [3, 0]);
	});
	await t.test(
		'theme follows the title screen choice across reloads',
		async () => {
			const { page, errors } = await openGame(browser, false);
			for (const [theme, color] of [
				['paper', 'rgb(251, 247, 236)'],
				['contrast', 'rgb(0, 0, 0)'],
				['classic', 'rgb(21, 23, 28)'],
			]) {
				await page.goto(origin + 'index.html');
				await page
					.getByRole('button', { name: 'Settings', exact: true })
					.click();
				await page.getByLabel('Theme').selectOption(theme);
				await page.getByRole('button', { name: 'Done', exact: true }).click();
				await page.locator('a img').click();
				await page.waitForURL(origin + 'play.html');
				await page.reload();
				assert.equal(
					await page.evaluate(
						() => getComputedStyle(document.body).backgroundColor,
					),
					color,
				);
			}
			assert.deepEqual(errors, []);
		},
	);
	await t.test(
		'announcements group complete messages without clock chatter',
		async () => {
			const { page } = await openGame(browser, false);
			await page.evaluate(async () => {
				const { displayMessage } = await import('./src/messages.js');
				displayMessage('First event');
				displayMessage('Second event');
			});
			assert.equal(
				await page.getByRole('status').innerText(),
				'First event • Second event',
			);
			await page.evaluate(() => window.advance(100));
			assert.equal(
				await page.getByRole('status').innerText(),
				'First event • Second event',
			);
		},
	);
	await t.test(
		'refresh restores messages before autosave without replaying the welcome',
		async () => {
			const { page, errors } = await openGame(browser, false);
			await page.evaluate(async () => {
				window.advance(600);
				const { displayMessage } = await import('./src/messages.js');
				for (let i = 1; i <= 12; i++) displayMessage('Event ' + i);
				localStorage.setItem('paperclips:theme', 'mobile');
			});
			assert.equal(
				await page.evaluate(() => localStorage.getItem('saveGame')),
				null,
			);
			for (let i = 0; i < 2; i++) {
				await page.reload();
				await page.evaluate(() => window.advance(700));
				assert.equal(await page.locator('#readout1').textContent(), 'Event 12');
				assert.equal(await page.locator('#readout8').textContent(), 'Event 5');
				assert.equal(await page.getByRole('status').textContent(), '');
				await page.locator('#readout1').click();
				assert.deepEqual(
					await page.locator('#storyHistory li').allTextContents(),
					[
						...Array.from({ length: 12 }, (_, i) => 'Event ' + (12 - i)),
						'Welcome to Universal Paperclips',
					],
				);
			}
			assert.deepEqual(errors, []);
			await page.close();
		},
	);
	await t.test(
		'manual histories stay separate and reset clears only the current story',
		async () => {
			const { page, errors } = await openGame(browser, false);
			await page.evaluate(async () => {
				window.advance(500);
				const { displayMessage } = await import('./src/messages.js');
				const { save, load } = await import('./src/storage.js');
				displayMessage('First slot');
				save(1);
				displayMessage('Second slot');
				save(2);
				load(1);
				save();
			});
			await page.reload();
			assert.equal(await page.locator('#readout1').textContent(), 'First slot');
			await page.evaluate(async () => {
				const { load } = await import('./src/storage.js');
				load(2);
			});
			assert.equal(
				await page.locator('#readout1').textContent(),
				'Second slot',
			);
			await Promise.all([
				page.waitForEvent('load'),
				page.evaluate(async () => {
					const { calculate } = await import('./src/presentation.js');
					const { displayMessage } = await import('./src/messages.js');
					const { reset } = await import('./src/reset.js');
					calculate(() => {
						displayMessage('Entering New Universe.');
						reset();
					});
				}),
			]);
			await page.evaluate(() => window.advance(700));
			assert.equal(
				await page.locator('#readout1').textContent(),
				'Welcome to Universal Paperclips',
			);
			assert.equal(await page.locator('#readout2').textContent(), '');
			await page.evaluate(async () => {
				const { load } = await import('./src/storage.js');
				load(2);
			});
			assert.equal(
				await page.locator('#readout1').textContent(),
				'Second slot',
			);
			assert.deepEqual(errors, []);
			await page.close();
		},
	);
	await t.test(
		'reset game can be canceled and leaves prestige and preferences intact',
		async () => {
			for (const path of ['play.html', 'index.html']) {
				const { page } = await openGame(browser, false);
				await page.evaluate(() => {
					document.querySelector('#btnMakePaperclip').click();
					window.advance(5100);
					localStorage.setItem(
						'savePrestige',
						JSON.stringify({ prestigeU: 1, prestigeS: 0 }),
					);
					localStorage.setItem('saveGame1', 'other slot');
				});
				if (path === 'index.html') await page.goto(origin + path);
				await page.locator('#settingsButton').click();
				const button = page.getByRole('button', {
					name: 'Reset game',
					exact: true,
				});
				page.once('dialog', (dialog) => dialog.dismiss());
				await button.click();
				assert.equal(
					await page.evaluate(() => JSON.parse(localStorage.saveGame).clips),
					1,
				);
				page.once('dialog', (dialog) => dialog.accept());
				await Promise.all([page.waitForEvent('load'), button.click()]);
				assert.deepEqual(
					await page.evaluate(() => [
						localStorage.getItem('saveGame'),
						localStorage.getItem('paperclips:v1:'),
						localStorage.getItem('paperclips:messages:'),
						JSON.parse(localStorage.savePrestige).prestigeU,
						localStorage.saveGame1,
						localStorage.getItem('paperclips:theme'),
					]),
					[null, null, null, 1, 'other slot', 'classic'],
				);
				await page.close();
			}
		},
	);
	await t.test('a damaged story does not block game progress', async () => {
		const { page, errors } = await openGame(browser, false);
		await page.locator('#btnMakePaperclip').click();
		await page.evaluate(() => {
			window.advance(5100);
			localStorage.setItem('paperclips:messages:', '[false]');
		});
		await page.reload();
		await page.evaluate(() => window.advance(500));
		assert.equal(await page.locator('#clips').textContent(), '1');
		assert.equal(
			await page.locator('#readout1').textContent(),
			'Welcome to Universal Paperclips',
		);
		assert.deepEqual(errors, []);
		await page.close();
	});
	await t.test('launch with exactly the probe cost', async () => {
		const { page } = await openGame(browser, false);
		await page.evaluate(async () => {
			const { run, fleet, business } = await import('./src/state.js');
			run.humanFlag = 0;
			fleet.spaceFlag = 1;
			business.unusedClips = fleet.probeCost;
			window.advance(100);
		});
		assert.deepEqual(
			await page.evaluate(async () => {
				const { fleet, business } = await import('./src/state.js');
				const launch = document.querySelector('#btnMakeProbe');
				launch.click();
				launch.click();
				return [fleet.probeLaunchLevel, business.unusedClips];
			}),
			[1, 0],
		);
		await page.close();
	});
	await t.test(
		'Limerick can only be purchased once across reloads',
		async () => {
			const { page } = await openGame(browser, false);
			await page.evaluate(async () => {
				const { computer, research } = await import('./src/state.js');
				computer.creativity = 5000000;
				research.projectsFlag = 1;
				window.advance(500);
				(await import('./src/storage.js')).save();
			});
			const button = page.locator('#projectButton218');
			for (let i = 0; i < 2; i++) {
				await page.reload();
				await page.evaluate(() => window.advance(1500));
				assert.equal(await button.count(), 1);
				assert.equal(await page.locator('#projectButton219').count(), 1);
			}
			await button.click();
			await page.evaluate(async () => {
				const { research } = await import('./src/state.js');
				// Simulate an old save that left a duplicate card behind.
				research.activeProjects.push(research.project218);
				research.project218.uses = 1;
				(await import('./src/storage.js')).save();
			});
			await page.reload();
			await page.evaluate(() => window.advance(100));
			assert.equal(await button.count(), 0);
			assert.equal(
				await page.evaluate(
					async () => (await import('./src/state.js')).computer.creativity,
				),
				4000000,
			);
			await page.close();
		},
	);
	await t.test('keyboard access', async () => {
		const { page, errors } = await openGame(browser, false);
		await page.keyboard.press('Tab');
		assert.equal(
			await page.evaluate(() => document.activeElement.id),
			'readoutClock',
		);
		let reset = '';
		page.on('dialog', async (dialog) => {
			reset = dialog.message();
			await dialog.dismiss();
		});
		await page.keyboard.press('Enter');
		assert.equal(reset, 'Reset current Universe?');
		await page.keyboard.press('Tab');
		assert.equal(await page.locator('#clipCountCrunched').isVisible(), true);
		await page.keyboard.press('Tab');
		await page.keyboard.press('Space');
		assert.equal(
			await page.evaluate(
				async () => (await import('./src/state.js')).business.clips,
			),
			1,
		);
		assert.equal(
			await page
				.locator('select:not([aria-label]),input[type=range]:not([aria-label])')
				.count(),
			0,
		);
		assert.deepEqual(errors, []);
	});
	await t.test('swarm balance survives an immediate reload', async () => {
		const { page } = await openGame(browser, false);
		await page.evaluate(async () => {
			const { run, industry, computer } = await import('./src/state.js');
			run.humanFlag = 0;
			industry.swarmFlag = computer.compFlag = 1;
			industry.harvesterLevel = 500;
			industry.wireDroneLevel = 500;
			window.advance(500);
			const slider = document.querySelector('#slider');
			slider.value = '75';
			slider.dispatchEvent(new Event('change'));
		});
		await page.reload();
		assert.deepEqual(
			await page.evaluate(async () => {
				const { industry } = await import('./src/state.js');
				window.advance(500);
				return [
					document.querySelector('#slider').value,
					industry.swarmSliderPosition,
				];
			}),
			['75', '75'],
		);
		await page.close();
	});
	await t.test('project dot tracks what the player can buy', async () => {
		const { page } = await openGame(browser, false);
		await page.evaluate(async () => {
			document.documentElement.dataset.theme = 'mobile';
			const { research, computer, business } = await import('./src/state.js');
			research.projectsFlag = computer.compFlag = 1;
			business.clips = 2400;
			computer.memory = 10;
			window.advance(100);
		});
		const tab = page.locator('[aria-controls="projectsDiv"]');
		assert.equal(await tab.getAttribute('aria-description'), null);
		await page.evaluate(async () => {
			const { computer } = await import('./src/state.js');
			computer.standardOps = computer.operations = 3000;
			window.advance(100);
		});
		assert.equal(
			await tab.getAttribute('aria-description'),
			'Project available to buy',
		);
		await tab.click();
		await page
			.locator('#projectListTop .projectButton:enabled')
			.first()
			.click();
		await page.evaluate(() => window.advance(100));
		assert.equal(await tab.getAttribute('aria-description'), null);
		await page.close();
	});
	await t.test('touch controls', async () => {
		const { page, errors } = await openGame(
			browser,
			false,
			{ width: 375, height: 700 },
			true,
		);
		const make = page.locator('#btnMakePaperclip');
		await make.tap();
		await make.tap();
		assert.equal(
			await page.evaluate(
				async () => (await import('./src/state.js')).business.clips,
			),
			2,
		);
		assert.ok(
			await page
				.locator('button:visible')
				.evaluateAll((buttons) =>
					buttons.every((b) => b.offsetHeight >= 44 && b.offsetWidth >= 44),
				),
		);
		assert.deepEqual(errors, []);
	});
	await t.test(
		'restore project labels before drawing active cards',
		async () => {
			const { page } = await openGame(browser, false);
			await page.evaluate(async () => {
				const { research, combat, computer, run } =
					await import('./src/state.js');
				research.projectsFlag = 1;
				research.project215.flag = 1;
				combat.threnodyCost = 1250000;
				combat.threnodyTitle = 'Athens 3';
				computer.standardOps = computer.operations = 350000;
				computer.memory = 350;
				run.dismantle = 6;
				for (const p of [research.project216, research.project133]) {
					p.uses = 0;
					research.activeProjects.push(p);
				}
				if (!(await import('./src/storage.js')).save()) throw Error('save');
			});
			await page.reload();
			assert.match(
				await page.locator('#projectButton216').textContent(),
				/350,000 ops/,
			);
			assert.match(
				await page.locator('#projectButton133').textContent(),
				/Athens 3 .*1,250,000 creat, 500,000 yomi/,
			);
			await page.close();
		},
	);
	await t.test('mobile values share their button center', async () => {
		const game = await openGame(browser, false, { width: 390, height: 844 });
		const { page } = game;
		await page.evaluate(() =>
			localStorage.setItem('paperclips:theme', 'mobile'),
		);
		await page.reload();
		await sample(game, 'opening');
		await sample(game, 'research');
		for (const percent of [100, 125, 150]) {
			await page.evaluate((size) => {
				document.documentElement.style.fontSize = size + '%';
			}, percent);
			for (const [tab, pairs] of [
				[
					'leftColumn',
					[
						['btnBuyWire', 'wire'],
						['btnMakeClipper', 'clipmakerLevel2'],
						['btnExpandMarketing', 'marketingLvl'],
					],
				],
				[
					'compDiv',
					[
						['btnAddProc', 'processors'],
						['btnAddMem', 'memory'],
					],
				],
			]) {
				await page.locator('[aria-controls=' + tab + ']').click();
				for (const [btn, id] of pairs) {
					const diff = await page.evaluate(
						([a, b]) => {
							const rect = (id) =>
								document.getElementById(id).getBoundingClientRect();
							const x = rect(a),
								y = rect(b);
							if (!x.width || !y.width) throw Error('Missing ' + b);
							return Math.abs((x.top + x.bottom - y.top - y.bottom) / 2);
						},
						[btn, id],
					);
					assert.ok(diff <= 2, id + ' at ' + percent + '% off by ' + diff);
				}
			}
		}
		await page.close();
	});
	await t.test(
		'all themes preserve upgrades, balances and saves through the credits',
		async () => {
			const games = await Promise.all(
				['classic', 'paper', 'contrast', 'mobile'].map(async (theme) => {
					const game = await openGame(browser, false, {
						width: 390,
						height: 844,
					});
					await game.page.evaluate(
						(value) => localStorage.setItem('paperclips:theme', value),
						theme,
					);
					await game.page.reload();
					return game;
				}),
			);
			for (const phase of [
				'opening',
				'research',
				'tournament',
				'factory',
				'space',
				'battle',
				'reload',
				'ending',
			]) {
				if (phase === 'reload')
					await Promise.all(games.map((game) => game.page.reload()));
				const [control, ...other] = await Promise.all(
					games.map((game) => sample(game, phase)),
				);
				for (const outcome of other) {
					assert.deepEqual(outcome.save, control.save);
					assert.deepEqual(outcome.projects, control.projects);
					assert.deepEqual(outcome.strategies, control.strategies);
				}
			}
			for (const game of games) {
				assert.deepEqual(game.errors, []);
				await game.page.close();
			}
		},
	);
	await t.test(
		'resume paid rounds, restart automation and preserve OFF',
		async () => {
			const { page } = await openGame(browser, false);
			await checkTournament(page);
			await page.close();
		},
	);
	await t.test(
		'transfer preview can be canceled before replacing the save',
		async () => {
			const { page } = await openGame(browser, false);
			try {
				await page.locator('#btnMakePaperclip').click();
				await page.evaluate(() => window.advance(100));
				const gear = page.locator('#settingsButton');
				const button = (name) =>
					page.getByRole('button', { name, exact: true });
				await gear.click();
				const download = page.waitForEvent('download');
				await button('Export save').click();
				const path = await (await download).path();
				await button('Done').click();
				await page.locator('#btnMakePaperclip').click();
				await page.evaluate(() => window.advance(100));
				await gear.click();
				const file = page.locator('#saveTransfer input');
				await file.setInputFiles(path);
				await button('Cancel').click();
				assert.equal(await page.locator('#clips').textContent(), '2');
				await file.setInputFiles(path);
				await Promise.all([
					page.waitForEvent('load'),
					button('Replace current game').click(),
				]);
				await page.evaluate(() => window.advance(100));
				assert.equal(await page.locator('#clips').textContent(), '1');
				await gear.click();
				assert.ok(await button('Download previous save').isVisible());
			} finally {
				await page.close();
			}
		},
	);
	await t.test(
		'the game mounts its gear even without a separate theme script',
		async () => {
			const { page, errors } = await openGame(browser, false);
			await page.route('**/play.html', (route) =>
				route.fulfill({
					contentType: 'text/html',
					body: readFileSync('dist/play.html', 'utf8').replace(
						'<script type="module" src="src/settings.js"></script>',
						'',
					),
				}),
			);
			await page.evaluate(() =>
				localStorage.setItem('paperclips:theme', 'mobile'),
			);
			await page.reload();
			for (const theme of ['classic', 'mobile', 'paper', 'mobile']) {
				await page.locator('#settingsButton').click();
				await page.locator('#theme').selectOption(theme);
				await page.locator('#doneSettings').click();
				assert.doesNotMatch(
					await page.locator('body').innerText(),
					/null|undefined/,
				);
			}
			assert.equal(
				await page.locator('#consoleDiv #settingsButton').count(),
				1,
			);
			assert.deepEqual(errors, []);
			await page.close();
		},
	);
	await t.test(
		'Original matches RandomDude on a phone and desktop',
		async () => {
			const old = await openGame(browser, 'upstream');
			const game = await openGame(browser, false);
			const { page } = game;
			await page.locator('#settingsButton').click();
			await page.locator('#theme').selectOption('original');
			await page.locator('#doneSettings').click();
			for (const path of ['index.html', 'play.html']) {
				for (const width of [390, 1280]) {
					for (const sample of [old, game]) {
						const target = sample.page;
						await target.setViewportSize({ width, height: 800 });
						await target.goto(
							origin +
								(sample === old && path === 'play.html' ? 'index2.html' : path),
						);
						await target.mouse.move(0, 0);
						await target.evaluate(() => window.advance(500));
					}
					assert.ok(await page.locator('#settingsButton').isVisible());
					assert.equal(await page.locator('#theme').inputValue(), 'original');
					const shot = {
						animations: 'disabled',
						style: '#settingsButton{visibility:hidden!important}',
					};
					const difference = await changedPixels(
						page,
						await old.page.screenshot(shot),
						await page.screenshot(shot),
					);
					assert.ok(
						difference <= 100,
						path + ' ' + width + ' changed ' + difference + ' pixels',
					);
				}
			}
			await page.locator('#settingsButton').click();
			await page.locator('#theme').selectOption('mobile');
			await page.locator('#doneSettings').click();
			assert.ok(await page.locator('.mobileNav').isVisible());
			assert.deepEqual(game.errors, []);
			await old.page.close();
			await page.close();
		},
	);
	await t.test('phone layout', async () => {
		const viewport = { width: 390, height: 844 };
		const a = await openGame(browser, true, viewport),
			b = await openGame(browser, false, viewport);
		const originalSave = (await sample(a, 'opening')).save;
		originalSave.saveGame = JSON.stringify({
			...JSON.parse(originalSave.saveGame),
			probeHarv: 0,
		});
		assert.deepEqual((await sample(b, 'opening')).save, originalSave);
		const after = await b.page.screenshot({ animations: 'disabled' });
		if (process.env.SHOTS)
			writeFileSync(process.env.SHOTS + '/phone.png', after);
		for (const phase of ['research', 'factory', 'space', 'battle']) {
			await sample(b, phase);
			if (phase === 'research') {
				const proc = await b.page.locator('#btnAddProc').boundingBox();
				const mem = await b.page.locator('#btnAddMem').boundingBox();
				assert.ok(proc.y + proc.height <= mem.y);
			}
			for (const width of [320, 390, 768]) {
				await b.page.setViewportSize({ ...viewport, width });
				assert.ok(
					await b.page.evaluate(() => document.body.scrollWidth <= innerWidth),
					phase +
						' overflows at ' +
						width +
						(await b.page.evaluate(() =>
							Array.from(document.querySelectorAll('*'))
								.filter((e) => e.getBoundingClientRect().right > innerWidth)
								.map((e) => e.id || e.className),
						)),
				);
			}
		}
		assert.deepEqual(b.errors, []);
	});
	await t.test('saves with a different project count stay intact', async () => {
		const { page, errors } = await openGame(browser, false);
		const old = {
			saveGame: JSON.stringify({ clips: 800 }),
			saveProjectsFlags: JSON.stringify(Array(56).fill(0)),
			saveProjectsUses: JSON.stringify(Array(56).fill(1)),
			savePrestige: JSON.stringify({ prestigeU: 5, prestigeS: 6 }),
		};
		await page.evaluate((old) => Object.assign(localStorage, old), old);
		await page.goto(origin + 'index2.html');
		await page.waitForURL(origin + 'play.html');
		await page.goto(origin + 'game.html');
		await page.waitForURL(origin + 'play.html');
		await page.locator('#btnMakePaperclip').click();
		const data = await page.evaluate(() => {
			window.advance(5000);
			return { ...localStorage };
		});
		for (const [key, value] of Object.entries(old))
			assert.equal(data[key], value);
		assert.equal(JSON.parse(data['paperclips:saveGame']).clips, 1);
		await page.reload();
		assert.equal(
			await page.evaluate(
				async () => (await import('./src/state.js')).business.clips,
			),
			1,
		);
		assert.deepEqual(errors, []);
	});
});

async function checkTournament(page) {
	const advance = (ms) => page.evaluate((ms) => window.advance(ms), ms);
	const reload = async () => {
		await page.reload();
		await advance(100);
	};
	const state = () =>
		page.evaluate(async () => {
			const { tournament: t } = await import('./src/state.js');
			return {
				level: t.tournamentLevel,
				round: t.currentRound,
				yomi: t.yomi,
				scores: t.strategies.map((s) => s.currentScore),
				results: t.showingResults,
				active: t.tournamentInProgress,
			};
		});
	await page.evaluate(async () => {
		const { tournament: t, computer: c } = await import('./src/state.js');
		Object.assign(t, {
			strategyEngineFlag: 1,
			autoTournamentEnabled: 1,
			autoTournamentUnlocked: 1,
		});
		Object.assign(c, {
			compFlag: 1,
			memory: 100,
			operations: 90000,
			standardOps: 90000,
		});
		(await import('./src/strategy.js')).unlockStrategy(1);
		window.advance(100);
		document.querySelector('#btnNewTournament').click();
	});
	await reload();
	assert.equal(await page.locator('#btnRunTournament').isEnabled(), true);
	await page.evaluate(() => {
		const picker = document.querySelector('#stratPicker');
		picker.value = '1';
		picker.dispatchEvent(new Event('change'));
		document.querySelector('#btnRunTournament').click();
	});
	await advance(2450);
	const saveNow = () =>
		page.evaluate(async () => (await import('./src/storage.js')).save());
	assert.ok(await saveNow());
	const before = await state();
	assert.equal(before.round, 2);
	await page.reload();
	assert.deepEqual(await state(), before);
	await advance(2000);
	const done = await state();
	assert.ok(done.results && done.yomi > 0);
	assert.equal(done.level, before.level);
	assert.ok(await saveNow());
	await reload();
	assert.deepEqual(await state(), done);
	await advance(3000);
	assert.equal((await state()).level, done.level + 1);
	await page.evaluate(() =>
		document.querySelector('#btnToggleAutoTourney').click(),
	);
	await reload();
	assert.equal(await page.locator('#autoTourneyStatus').textContent(), 'OFF');
	await advance(8200);
	assert.equal((await state()).level, done.level + 1);
}
