import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { chromium } from 'playwright';
const axe = createRequire(import.meta.url).resolve('axe-core/axe.min.js');
test('accessible names and contrast across the mobile game', async (t) => {
	const browser = await chromium.launch({
		channel:
			process.env.CHROME_CHANNEL ||
			(process.platform === 'win32' ? 'chrome' : undefined),
	});
	t.after(() => browser.close());
	const page = await browser.newPage({
		viewport: { width: 390, height: 844 },
		reducedMotion: 'reduce',
	});
	await page.route('**/*', (route) => {
		const url = new URL(route.request().url());
		if (url.hostname !== 'mobile.test') return route.abort();
		return route.fulfill({ path: resolve('dist' + url.pathname) });
	});
	async function scan(label) {
		const violations = await page.evaluate(async () =>
			(
				await window.axe.run({
					runOnly: {
						type: 'tag',
						values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
					},
				})
			).violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
		);
		assert.deepEqual(violations, [], label + ' ' + JSON.stringify(violations));
	}
	await page.goto('http://mobile.test/index.html');
	assert.equal(
		await page.evaluate(() => document.documentElement.dataset.theme),
		'mobile',
	);
	await page.addScriptTag({ path: axe });
	await scan('title');
	await page.getByRole('link', { name: 'Player guide' }).click();
	await page.waitForURL('**/guide.html');
	await page.addScriptTag({ path: axe });
	await scan('player guide');
	assert.equal(await page.locator('.sources a').count(), 25);
	assert.match(await page.locator('#compare').textContent(), /12\.5%/);
	await page.getByRole('button', { name: 'Balance points' }).click();
	assert.equal(await page.locator('#speed').inputValue(), '6');
	await page.locator('#budget').fill('13');
	await page.getByRole('button', { name: 'Balance points' }).click();
	assert.equal(await page.locator('#speed').inputValue(), '7');
	await page.getByRole('link', { name: 'Title screen' }).click();
	await page.waitForURL('**/index.html');
	await page.getByText('Make Paperclips', { exact: true }).click();
	await page.waitForURL('**/play.html');
	await page.addScriptTag({ path: axe });
	await scan('opening');
	const purchase = page.locator('#btnBuyWire');
	const style = () =>
		purchase.evaluate((button) => {
			const css = getComputedStyle(button);
			return [css.borderTopStyle, css.backgroundColor, css.color];
		});
	const unavailable = await style();
	assert.equal(unavailable[0], 'dashed');
	await page.evaluate(async () => {
		const { business } = await import('./src/state.js');
		business.funds = 50;
	});
	await page.waitForFunction(
		() => !document.getElementById('btnBuyWire').disabled,
	);
	const available = await style();
	assert.equal(available[0], 'solid');
	assert.notEqual(available[1], unavailable[1]);
	assert.notEqual(available[2], unavailable[2]);
	await scan('wire available');
	await page.locator('#storyToggle').click();
	await scan('history');
	const gear = page.getByRole('button', { name: 'Settings', exact: true });
	await gear.click();
	await scan('settings');
	await page.getByLabel('Mute music').check();
	await page.getByLabel('Reduce motion').check();
	assert.equal(
		await page.evaluate(() => localStorage.getItem('paperclips:mute')),
		'true',
	);
	await page.keyboard.press('Escape');
	await page.locator('dialog').waitFor({ state: 'hidden' });
	assert.equal(await page.locator('#storyHistory').isVisible(), true);
	if (process.env.REVIEW) await page.screenshot({ path: '../shots/log.png' });
	await page.keyboard.press('Escape');
	assert.equal(
		await page.evaluate(() => document.activeElement.id),
		'storyToggle',
	);
	await page.locator('.skipNav').focus();
	// A delayed dialog close event must not steal focus from the next control.
	await page.evaluate(
		() =>
			new Promise((resolve) =>
				requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
			),
	);
	assert.ok(
		await page
			.locator('.skipNav')
			.evaluate((el) => el === document.activeElement),
	);
	await page.keyboard.press('Enter');
	assert.equal(
		await page.evaluate(() => document.activeElement.textContent),
		'Home',
	);
	await page.keyboard.press('Enter');
	assert.equal(
		await page.evaluate(() => document.activeElement.id),
		'containerColumns',
	);
	if (process.env.REVIEW) await page.screenshot({ path: '../shots/focus.png' });
	await page.setViewportSize({ width: 320, height: 568 });
	const spacing = await page.addStyleTag({
		content:
			'*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}',
	});
	if (process.env.REVIEW)
		await page.screenshot({ path: '../shots/spacing.png' });
	await assertFits();
	async function assertFits() {
		const result = await page.evaluate(() => {
			const area = document.getElementById('containerColumns');
			return {
				pinned:
					document.getElementById('consoleDiv').getBoundingClientRect().top ===
					0,
				overflow: area.scrollWidth - area.clientWidth,
				reachable: area.clientHeight >= 44,
			};
		});
		assert.deepEqual(result, { pinned: true, overflow: 0, reachable: true });
	}
	await page.emulateMedia({ forcedColors: 'active' });
	await page.keyboard.press('Tab');
	assert.ok(
		await page.evaluate(() => document.activeElement.matches(':focus-visible')),
	);
	if (process.env.REVIEW)
		await page.screenshot({ path: '../shots/forced.png' });
	await page.emulateMedia({ forcedColors: 'none' });
	await spacing.evaluate((el) => el.remove());
	await page.setViewportSize({ width: 390, height: 844 });
	for (const phase of ['research', 'industry', 'space']) {
		await page.evaluate(async (phase) => {
			const {
				business,
				computer,
				research,
				industry,
				run,
				fleet,
				market,
				tournament,
				combat,
			} = await import('./src/state.js');
			if (phase === 'research') {
				Object.assign(business, { funds: 100, clipmakerLevel: 1 });
				Object.assign(computer, {
					compFlag: 1,
					quantumUnlocked: 1,
					memory: 50,
					operations: 1000,
					standardOps: 1000,
				});
				research.projectsFlag =
					market.investmentEngineFlag =
					tournament.strategyEngineFlag =
					research.project20.flag =
						1;
			} else if (phase === 'industry') {
				run.humanFlag = 0;
				business.unusedClips = 1e24;
				Object.assign(industry, {
					factoryLevel: 2,
					harvesterLevel: 55000,
					wireDroneLevel: 55000,
					farmLevel: 10,
					swarmFlag: 1,
					harvesterFlag: 1,
					wireDroneFlag: 1,
					factoryFlag: 1,
					wireProductionFlag: 1,
				});
				research.project127.flag = 1;
			} else {
				Object.assign(fleet, {
					spaceFlag: 1,
					probeCount: 2e7,
					drifterCount: 3e6,
					probeTrust: 20,
					probeCombat: 3,
				});
				combat.battleFlag = research.project131.flag = 1;
			}
		}, phase);
		await page.waitForFunction(
			(phase) =>
				getComputedStyle(
					document.getElementById(
						phase === 'research'
							? 'btnMakeClipper'
							: phase === 'industry'
								? 'creationDiv'
								: 'spaceDiv',
					),
				).display !== 'none',
			phase,
		);
		for (const label of ['Home', 'Lab', 'Projects', 'Systems']) {
			const button = page.getByRole('button', { name: label, exact: true });
			await button.click({ timeout: 5000 });
			if (phase === 'research' && label === 'Lab') {
				const title = await page.locator('#qComputing b').boundingBox();
				const chip = await page.locator('#qChip9').boundingBox();
				const compute = await page.locator('#btnQcompute').boundingBox();
				assert.equal(compute.x, title.x);
				assert.ok(compute.y >= chip.y + chip.height);
			}
			if (phase === 'industry' && label === 'Home') {
				for (const id of ['btnHarvesterx1000', 'btnWireDronex1000']) {
					const button = page.locator('#' + id);
					assert.ok(await button.isVisible(), id);
					assert.ok(
						(await button.getAttribute('aria-label')).includes(
							(await button.innerText()).trim(),
						),
					);
				}
			}
			if (phase === 'space' && label === 'Systems') {
				const offsets = await page
					.locator('.probeRow:visible')
					.evaluateAll((rows) =>
						rows.map((row) => {
							const center = (el) => {
								const r = el.getBoundingClientRect();
								return (r.top + r.bottom) / 2;
							};
							const value = center(row.querySelector('span[id]'));
							return Math.max(
								...[...row.querySelectorAll('button')].map((button) =>
									Math.abs(value - center(button)),
								),
							);
						}),
					);
				assert.ok(
					offsets.length >= 7 && offsets.every((offset) => offset < 1),
					JSON.stringify(offsets),
				);
			}
			await scan(phase + ' ' + label);
			await page.setViewportSize({ width: 320, height: 568 });
			await assertFits();
			await page.evaluate(
				() => (document.documentElement.dataset.size = '200'),
			);
			await assertFits();
			await page.evaluate(
				() => (document.documentElement.dataset.size = '100'),
			);
			await page.setViewportSize({ width: 390, height: 844 });
			if (process.env.REVIEW)
				await page.screenshot({ path: '../shots/' + phase + label + '.png' });
			if (phase === 'research' && label === 'Systems') {
				await page.evaluate(async () => {
					const { tournament } = await import('./src/state.js');
					const { revealGrid } = await import('./src/tournaments.js');
					tournament.resultsFlag = 1;
					revealGrid();
					const { revealResults } = await import('./src/tournaments.js');
					revealResults();
				});
				const switcher = page.locator('.payoffToggle');
				await switcher.focus();
				if (process.env.REVIEW)
					await page.screenshot({ path: '../shots/switch.png' });
				await page.keyboard.press('Space');
				assert.equal(await switcher.textContent(), 'Show results');
				await page.keyboard.press('Enter');
				assert.equal(await switcher.textContent(), 'Show payoff grid');
			}
		}
	}
});
