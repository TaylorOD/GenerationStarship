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
	await page.getByLabel('Theme').selectOption('mobile');
	await page.addScriptTag({ path: axe });
	await scan('title');
	await page.locator('a img').click();
	await page.waitForURL('**/index2.html');
	await page.addScriptTag({ path: axe });
	await scan('opening');
	await page.locator('#storyToggle').click();
	await scan('history');
	await page.keyboard.press('Escape');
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
		}
	}
});
