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
			await page.getByLabel('Theme').selectOption(theme);
			await page.locator('a img').click();
			await page.waitForURL('**/index2.html');
			await page.evaluate(() => window.advance(500));
			const make = page.locator('#btnMakePaperclip');
			assert.equal(
				await page.evaluate(() => document.documentElement.dataset.theme),
				theme,
			);
			const label = engine.name() + ' ' + theme;
			const screenshot = () =>
				page.screenshot({
					animations: 'disabled',
					path: output
						? resolve(output, engine.name() + '-' + theme + '-before.png')
						: undefined,
				});
			await page.mouse.move(0, 0);
			const before = await screenshot();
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
			const changed = await page.evaluate(
				async (images) => {
					const canvas = document.createElement('canvas');
					canvas.width = innerWidth;
					canvas.height = innerHeight;
					const ctx = canvas.getContext('2d');
					const [first, last] = await Promise.all(
						images.map(async (data) => {
							const image = new Image();
							image.src = 'data:image/png;base64,' + data;
							await image.decode();
							ctx.drawImage(image, 0, 0);
							return ctx.getImageData(0, 0, innerWidth, innerHeight).data;
						}),
					);
					let diff = 0;
					for (let i = 0; i < first.length; i += 4)
						if (
							first[i] !== last[i] ||
							first[i + 1] !== last[i + 1] ||
							first[i + 2] !== last[i + 2]
						)
							diff++;
					return diff;
				},
				[before, after].map((img) => img.toString('base64')),
			);
			assert.ok(
				changed <= 100,
				label + ' changed ' + changed + ' pixels after rotation',
			);
			for (let i = 0; i < 5; i++) await make.tap();
			await page.evaluate(() => window.advance(4600));
			const save = await page.evaluate(() => JSON.parse(localStorage.saveGame));
			assert.equal(save.clips, 5);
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
						await page
							.locator('#containerColumns')
							.evaluate((el) => (el.scrollTop = el.scrollHeight));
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
				await page.locator('#storyToggle').click();
				await page.keyboard.press('Escape');
				assert.equal(await page.locator('#storyHistory').isVisible(), false);
			}
			assert.deepEqual(errors, []);
			console.log(label, 'passed');
			await page.close();
		}
	} finally {
		await browser.close();
	}
}
