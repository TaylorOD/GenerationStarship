import {
	captureStages,
	checkReadouts,
	compare,
	verifyScreenshots,
	changedPixels,
} from './visual.js';
import { checkStoryScroll } from '../tests/story-scroll.js';
import { testClock } from '../tests/test-clock.js';
import { chromium, firefox, webkit } from 'playwright';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { mkdirSync } from 'node:fs';
const output = process.env.SHOTS;
if (output) mkdirSync(output, { recursive: true });
const origin = 'http://game.test';
for (const engine of [chromium, firefox, webkit]) {
	const browser = await engine.launch(
		engine === chromium && process.platform === 'win32'
			? { channel: 'chrome' }
			: {},
	);
	try {
		let expected;
		for (const theme of ['classic', 'paper', 'contrast', 'mobile']) {
			const page = await browser.newPage({
				viewport: { width: 390, height: 844 },
				hasTouch: true,
				reducedMotion: 'reduce',
			});
			page.setDefaultTimeout(7000);
			const errors = [];
			page.on('pageerror', (e) => errors.push(e.message));
			await page.route('**/*', (route) => {
				const url = new URL(route.request().url());
				if (url.origin !== origin) return route.abort();
				return route.fulfill({ path: resolve('dist' + url.pathname) });
			});
			await page.addInitScript(testClock);
			await page.goto(origin + '/index.html');
			await page.getByRole('button', { name: 'Settings', exact: true }).click();
			await page.getByLabel('Theme').selectOption(theme);
			await page.getByRole('button', { name: 'Done', exact: true }).click();
			await page.locator('a img').click();
			await page.waitForURL('**/play.html');
			await page.evaluate(() => window.advance(500));
			const make = page.locator('#btnMakePaperclip');
			if (
				theme === 'mobile' &&
				(await page.evaluate(() => matchMedia('(any-pointer: coarse)').matches))
			) {
				const selectable = (locator) =>
					locator.evaluate((el) => {
						const style = getComputedStyle(el);
						return (style.userSelect || style.webkitUserSelect) !== 'none';
					});
				assert.equal(await selectable(make), false);
				assert.equal(await selectable(page.locator('.storyLines')), true);
			}
			assert.equal(
				await page.evaluate(() => document.documentElement.dataset.theme),
				theme,
			);
			const label = engine.name() + ' ' + theme;
			await checkReadouts(page, label + ' opening');
			const screenshot = () =>
				page.screenshot({
					animations: 'disabled',
					path: output
						? resolve(output, engine.name() + '-' + theme + '-before.png')
						: undefined,
				});
			await page.mouse.move(0, 0);
			const before = await screenshot();
			await compare(page, engine.name() + '-' + theme + '-opening', before);
			await page.setViewportSize({ width: 844, height: 390 });
			await page.setViewportSize({ width: 390, height: 844 });
			await page.evaluate(() => document.body.getBoundingClientRect().width);
			await page.mouse.move(0, 0);
			const after = await page.screenshot({
				animations: 'disabled',
				path: output
					? resolve(output, engine.name() + '-' + theme + '.png')
					: undefined,
			});
			// Rounded button corners can rasterize a few pixels differently on rotation.
			const changed = await changedPixels(page, before, after);
			assert.ok(
				changed <= 100,
				label + ' changed ' + changed + ' pixels after rotation',
			);
			for (let i = 0; i < 5; i++) await make.tap();
			const elapsed = await page.evaluate(() => {
				const start = performance.now();
				window.advance(4600);
				document.body.getBoundingClientRect();
				return performance.now() - start;
			});
			console.log(label, '460 ticks and layout', Math.round(elapsed), 'ms');
			assert.ok(elapsed < 2500, label + ' exceeded the 2500 ms budget');
			const save = await page.evaluate(() => JSON.parse(localStorage.saveGame));
			assert.equal(save.clips, 5);
			const fiveClips = await page.evaluate(() => ({ ...localStorage }));
			expected ??= save;
			assert.deepEqual(save, expected, label + ' changed the saved game');
			await page.reload();
			await page.evaluate(() => window.advance(100));
			assert.equal(await page.locator('#clips').textContent(), '5');
			if (theme === 'mobile') {
				await page.evaluate(async () => {
					const { computer, business, market, research } =
						await import('./src/state.js');
					computer.compFlag =
						market.investmentEngineFlag =
						research.projectsFlag =
							1;
					computer.standardOps = computer.operations = 900;
					business.funds = 100;
				});
				await page.evaluate(() => window.advance(1000));
				const board = page.locator('#consoleDiv');
				for (const [width, height] of [
					[320, 568],
					[568, 320],
					[844, 390],
					[768, 1024],
				]) {
					await page.evaluate((width) => {
						document.documentElement.dataset.size =
							width === 568 ? '200' : '100';
					}, width);
					await page.setViewportSize({ width, height });
					for (const name of ['Lab', 'Projects', 'Systems', 'Home']) {
						await page.getByRole('button', { name, exact: true }).click();
						await checkReadouts(page, label + ' ' + name);
						await page
							.locator('#containerColumns')
							.evaluate((el) => (el.scrollTop = el.scrollHeight));
						const gear = await page.locator('#settingsButton').boundingBox();
						const timer = await page.locator('#readoutClock').boundingBox();
						assert.ok(
							gear.width >= 44 &&
								gear.height >= 44 &&
								gear.x >= timer.x + timer.width - 1 &&
								gear.x + gear.width <= width &&
								gear.y === timer.y,
							label + ' timer and settings at ' + width,
						);
						assert.equal(
							(await board.boundingBox()).y,
							0,
							label + ' lost the console',
						);
						assert.ok(
							await page.evaluate(() => {
								const panel = document.querySelector('#containerColumns');
								window.scrollTo(0, document.body.scrollHeight);
								if (window.scrollY !== 0) return false;
								return (
									panel.clientHeight >= 88 &&
									panel.scrollWidth <= panel.clientWidth + 1
								);
							}),
							label + ' overflow ' + width + ' ' + name,
						);
					}
				}
				const toggle = page.locator('#storyToggle');
				const log = page.locator('#storyHistory');
				await page.evaluate(async () => {
					const { displayMessage } = await import('./src/messages.js');
					displayMessage('Previous message');
					displayMessage('Latest message');
				});
				await page.locator('#readout1').tap();
				assert.equal(await log.isVisible(), true);
				assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
				await page.locator('#readout2').tap();
				assert.equal(await log.isVisible(), false);
				assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
				await page.locator('.storyLines').press('Enter');
				assert.equal(await log.isVisible(), true);
				await toggle.click();
				assert.equal(await log.isVisible(), false);
				await toggle.click();
				await page.keyboard.press('Escape');
				assert.equal(await page.locator('#storyHistory').isVisible(), false);
			}
			await page.reload();
			if (theme === 'mobile') {
				await page.evaluate(() => window.advance(500));
				assert.equal(
					await page.locator('#readout1').textContent(),
					'Latest message',
				);
				assert.equal(
					await page.locator('#readout2').textContent(),
					'Previous message',
				);
			}
			// Start the screenshot scenario with the original five clip fixture.
			await page.evaluate((fixture) => {
				window.dispatchEvent(new Event('pagehide'));
				localStorage.clear();
				Object.assign(localStorage, fixture);
			}, fiveClips);
			await page.reload();
			await captureStages(page, theme, engine.name());
			// Leaving now saves the sample stage. Start fresh for log and investment tests.
			await Promise.all([
				page.waitForEvent('load'),
				page.evaluate(async () => (await import('./src/reset.js')).reset()),
			]);
			if (theme === 'mobile' && engine === chromium) {
				await page.evaluate(() => window.advance(1000));
				await checkStoryScroll(page);
			}
			// Changing risk must survive even an immediate refresh. Check the next quote too.
			await page.reload();
			await page.evaluate(async () => {
				const { market } = await import('./src/state.js');
				market.investmentEngineFlag = 1;
				window.advance(100);
			});
			for (const [choice, risk] of [
				['hi', 1],
				['med', 5],
				['low', 7],
			]) {
				if (theme === 'mobile')
					await page
						.getByRole('button', { name: 'Systems', exact: true })
						.click();
				if (theme === 'mobile')
					assert.equal(
						await page
							.locator('#investStrat')
							.evaluate((el) => getComputedStyle(el).colorScheme),
						'dark',
					);
				await page.locator('#investStrat').selectOption(choice);
				await page.reload();
				assert.equal(
					await page.locator('#investStrat').inputValue(),
					choice,
					label,
				);
				assert.equal(
					await page.evaluate(async () => {
						window.advance(500);
						const { market } = await import('./src/state.js');
						return market.riskiness;
					}),
					risk,
					label,
				);
			}
			await page.evaluate(async () => {
				const { tournament } = await import('./src/state.js');
				const { unlockStrategy } = await import('./src/strategy.js');
				tournament.strategyEngineFlag = 1;
				for (let i = 1; i <= 7; i++) unlockStrategy(i);
				window.advance(100);
			});
			for (const pick of ['7', '0', '10']) {
				if (theme === 'mobile')
					await page
						.getByRole('button', { name: 'Systems', exact: true })
						.click();
				await page.locator('#stratPicker').selectOption(pick);
				await page.reload();
				assert.equal(
					await page.locator('#stratPicker').inputValue(),
					pick,
					label,
				);
				assert.equal(
					await page.evaluate(async () => {
						window.advance(5100);
						const { tournament } = await import('./src/state.js');
						return tournament.pick;
					}),
					pick,
					label,
				);
			}
			assert.deepEqual(errors, []);
			console.log(label, 'passed');
			await page.close();
		}
	} finally {
		await browser.close();
	}
}

verifyScreenshots();
