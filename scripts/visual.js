import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const folder = resolve('tests/screenshots', process.platform);
const failures = [];
const record = process.argv.includes('--record');
export async function changedPixels(page, before, after) {
	return await page.evaluate(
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
					if (image.width !== canvas.width || image.height !== canvas.height)
						throw Error('Screenshot dimensions changed');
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
}
export async function compare(page, name, actual) {
	const file = resolve(folder, name + '.png');
	if (record) {
		mkdirSync(folder, { recursive: true });
		writeFileSync(file, actual);
		return;
	}
	let reason = 'missing baseline';
	if (existsSync(file)) {
		const expected = readFileSync(file);
		if (expected.equals(actual)) return;
		try {
			const count = await changedPixels(page, expected, actual);
			// Allow minor changes to antialiasing on curved edges.
			if (count <= 100) return;
			reason = count + ' changed pixels';
		} catch (error) {
			reason = error.message;
		}
	}
	failures.push(name + ' ' + reason);
	mkdirSync('visual-results', { recursive: true });
	writeFileSync(resolve('visual-results', name + '.png'), actual);
}
export function verifyScreenshots() {
	if (failures.length) throw Error(failures.join('\n'));
}
export async function checkReadouts(page, label) {
	const invalid = (await page.locator('body').innerText()).match(
		/null|undefined|NaN|Infinity|\[object Object\]|\uFFFD/,
	);
	if (invalid) throw Error(label + ' displayed ' + invalid[0]);
}
export async function captureStages(page, theme, engine) {
	const shot = async (name) => {
		await checkReadouts(page, engine + ' ' + theme + ' ' + name);
		await page.mouse.move(0, 0);
		await page.evaluate(() => document.fonts.ready.then(() => true));
		await compare(
			page,
			engine + '-' + theme + '-' + name,
			await page.screenshot({ animations: 'disabled' }),
		);
	};
	await page.setViewportSize({ width: 1280, height: 800 });
	await page.evaluate(async () => {
		const { computer, market, research, business } =
			await import('./src/state.js');
		computer.compFlag = market.investmentEngineFlag = research.projectsFlag = 1;
		computer.standardOps = computer.operations = 900;
		business.funds = 100;
		business.clipmakerLevel = 1;
		window.advance(1000);
	});
	if (theme === 'mobile') {
		const [business, manufacturing] = await Promise.all(
			['#businessDiv', '#manufacturingDiv'].map((id) =>
				page.locator(id).boundingBox(),
			),
		);
		if (
			!business ||
			!manufacturing ||
			business.y !== manufacturing.y ||
			Math.abs(business.height - manufacturing.height) > 1 ||
			Math.abs(business.width - manufacturing.width) > 1
		)
			throw Error('Business and Manufacturing should align');
		const make = await page.locator('#btnMakePaperclip').boundingBox();
		if (
			!make ||
			Math.abs(make.x - business.x) > 1 ||
			Math.abs(make.x + make.width - manufacturing.x - manufacturing.width) > 1
		)
			throw Error('Make Paperclip should span both columns');
	}
	await shot('research');
	if (theme !== 'mobile') return;
	await page.setViewportSize({ width: 390, height: 844 });
	async function select(name) {
		await page.getByRole('button', { name, exact: true }).click();
	}
	await select('Projects');
	await shot('projects');
	await select('Home');
	await page.evaluate(async () => {
		const { industry, run, business, research } =
			await import('./src/state.js');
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
		window.advance(100);
	});
	await shot('industry');
	await page.evaluate(async () => {
		const { fleet, research, combat } = await import('./src/state.js');
		Object.assign(fleet, {
			spaceFlag: 1,
			probeCount: 2e7,
			drifterCount: 3e6,
			probeTrust: 20,
			probeCombat: 3,
		});
		combat.battleFlag = research.project131.flag = 1;
		window.advance(100);
	});
	await select('Systems');
	await page
		.locator('#probeDesignDiv')
		.evaluate((el) => el.scrollIntoView({ block: 'start' }));
	await shot('probes');
}
