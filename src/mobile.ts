import { navigation } from './navigation.js';
import { run, fleet, industry, business } from './state.js';
export function mountMobile() {
	const gift = document.getElementById('giftCountdown')!;
	new MutationObserver(() =>
		gift.parentElement!.classList.toggle(
			'noEstimate',
			!Number.isFinite(industry.giftCountdown),
		),
	).observe(gift, { childList: true });
	const root = document.documentElement;
	const board = document.getElementById('consoleDiv')!;
	const rate = document.createElement('span');
	rate.className = 'rate';
	const summary = document.getElementById('topDiv')!;
	summary.append(rate);
	const values = [
		'clipmakerRate',
		'unusedClipsDisplay',
		'probesTotalDisplay',
	].map((id) => document.getElementById(id)!);
	function updateRate() {
		// Keep small counts and the final handmade clips exact.
		summary.classList.toggle(
			'exact',
			business.clips < 1_000_000 || run.dismantle > 0,
		);
		const index = fleet.spaceFlag ? 2 : run.humanFlag ? 0 : 1;
		const text =
			values[index].textContent +
			' ' +
			[
				values[index].textContent === '1' ? 'clip / sec' : 'clips / sec',
				'unused',
				'probes',
			][index];
		if (rate.textContent !== text) rate.textContent = text;
	}
	const stats = new MutationObserver(updateRate);
	stats.observe(document.getElementById('clips')!, { childList: true });
	for (const value of values) stats.observe(value, { childList: true });
	updateRate();
	const feed = document.getElementById('readout1')!;
	navigation();
	const panels = document.getElementById('containerColumns')!;
	function refresh() {
		if (root.dataset.theme !== 'mobile') return;

		const phase = fleet.spaceFlag
			? 'Space'
			: run.humanFlag
				? 'Business'
				: 'Industry';
		updateRate();
		if (board.dataset.phase !== phase) board.dataset.phase = phase;
		if (board.scrollHeight > board.clientHeight)
			board.scrollTop = board.scrollHeight;
	}
	const make = document.getElementById('btnMakePaperclip')!;
	const home = make.parentElement!;
	function apply() {
		const mobile = root.dataset.theme === 'mobile';
		if (mobile) panels.after(make);
		else if (make.parentElement !== home) home.prepend(make);
		for (const region of [board, panels])
			if (mobile) region.tabIndex = 0;
			else region.removeAttribute('tabindex');
		refresh();
	}
	new MutationObserver(apply).observe(root, {
		attributes: true,
		attributeFilter: ['data-theme'],
	});
	new MutationObserver(refresh).observe(feed, { childList: true });
	new MutationObserver(refresh).observe(document.getElementById('spaceDiv')!, {
		attributes: true,
		attributeFilter: ['style'],
	});
	new MutationObserver(refresh).observe(
		document.getElementById('businessDiv')!,
		{ attributes: true, attributeFilter: ['style'] },
	);
	apply();
}
