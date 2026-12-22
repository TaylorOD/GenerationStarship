import assert from 'node:assert/strict';
async function swipe(page, locator, down) {
	const session = await page.context().newCDPSession(page);
	const { x, y, width, height } = await locator.boundingBox();
	const point = (step) => ({
		x: Math.round(x + width / 2),
		y: Math.round(
			y + height * (down ? 0.16 + step * 0.065 : 0.84 - step * 0.065),
		),
	});
	const send = (type, touchPoints) =>
		session.send('Input.dispatchTouchEvent', { type, touchPoints });
	try {
		await send('touchStart', [point(0)]);
		for (let step = 1; step <= 10; step++) {
			await send('touchMove', [point(step)]);
			await page.waitForTimeout(23);
		}
		await page.waitForTimeout(100);
		await send('touchEnd', []);
	} finally {
		await session.detach();
	}
}
export async function checkStoryScroll(page) {
	const lines = page.locator('.storyLines'),
		log = page.locator('#storyHistory');
	await page.evaluate(async () => {
		const { displayMessage } = await import('./src/messages.js');
		for (let i = 1; i <= 550; i++) displayMessage('Message ' + i);
	});
	await page.reload();
	await page.evaluate(() => window.advance(500));
	assert.equal(await page.locator('#readout1').textContent(), 'Message 550');
	const oldest = lines.locator('.storyArchive > div').first();
	const welcome = 'Welcome to Universal Paperclips';
	assert.equal(await oldest.textContent(), welcome);
	const messages = (await lines.locator('.storyArchive > div').count()) + 3;
	assert.ok(messages >= 551);
	let incoming = 0;
	const offset = (locator) => locator.evaluate((el) => el.scrollTop);
	for (const [width, height] of [
		[390, 844],
		[844, 390],
		[320, 256],
	]) {
		await page.setViewportSize({ width, height });
		await lines.evaluate((el) => (el.scrollTop = el.scrollHeight));
		await page.waitForFunction(
			() => document.querySelector('.storyLines').scrollTop > 100,
		);
		const before = await offset(lines);
		await swipe(page, lines, true);
		assert.ok(await log.isHidden());
		assert.ok((await offset(lines)) < before - 8, 'swipe in console ' + width);
		const anchor = lines.getByText('Message 540', { exact: true });
		const reading = (await anchor.boundingBox()).y;
		await page.evaluate(async () => {
			const { displayMessage } = await import('./src/messages.js');
			displayMessage('Incoming message');
		});
		await page.waitForTimeout(80);
		assert.ok(
			Math.abs((await anchor.boundingBox()).y - reading) < 2,
			'preserve position ' + width,
		);

		incoming++;
		assert.equal(await oldest.textContent(), welcome);
		await lines.tap();
		assert.ok(await log.isVisible());
		await swipe(page, log, false);
		assert.ok((await offset(log)) > 15, 'swipe in history ' + width);

		await log.getByRole('button', { name: /Oldest/ }).tap();
		assert.ok(
			await log.evaluate(
				(el) => el.scrollHeight - el.clientHeight - el.scrollTop < 1,
			),
		);
		await log.getByRole('button', { name: /Newest/ }).tap();
		assert.equal(await offset(log), 0);
		assert.equal(await log.getByText('Message 1', { exact: true }).count(), 1);
		assert.equal(await log.locator('li').count(), messages + incoming);
		assert.equal(await log.locator('li').last().textContent(), welcome);
		assert.equal(
			await page
				.locator('#consoleDiv')
				.evaluate((el) => el.getBoundingClientRect().top),
			0,
		);
		await page.locator('#storyToggle').tap();
		assert.ok(await log.isHidden());
	}
}
