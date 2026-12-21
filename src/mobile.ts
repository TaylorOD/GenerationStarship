import { run, fleet, industry } from './state.js';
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
	const feed = document.getElementById('readout1')!;
	const panels = document.getElementById('containerColumns')!;
	function refresh() {
		if (root.dataset.theme !== 'mobile') return;
		const phase = fleet.spaceFlag
			? 'Space'
			: run.humanFlag
				? 'Business'
				: 'Industry';
		if (board.dataset.phase !== phase) board.dataset.phase = phase;
		if (board.scrollHeight > board.clientHeight)
			board.scrollTop = board.scrollHeight;
	}
	function apply() {
		const mobile = root.dataset.theme === 'mobile';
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
