import { control, icon } from './components.js';
const pages = [
	['Home', 'leftColumn', 'M3 11 12 3l9 8v10h-6v-7H9v7H3z'],
	['Lab', 'compDiv', 'M9 3h6M10 3v7L4 20h16l-6-10V3M7 15h10'],
	['Projects', 'projectsDiv', 'M5 3h14v18H5zM9 8h6M9 12h6M9 16h3'],
	['Systems', 'rightColumn', 'M4 7h16M4 17h16M9 4v6M15 14v6'],
] as const;
export function navigation() {
	const area = document.getElementById('containerColumns')!;
	const skip = control('Skip to navigation', () =>
		bar.querySelector<HTMLButtonElement>('button[aria-pressed=true]')?.focus(),
	);
	skip.className = 'skipNav';
	const bar = document.createElement('nav');
	bar.className = 'mobileNav';
	bar.ariaLabel = 'Game sections';
	const scroll = new Map<string, number>();
	function select(id: string) {
		const previous = area.dataset.view;
		if (previous) scroll.set(previous, area.scrollTop);
		area.dataset.view = id;
		if (document.documentElement.dataset.theme === 'mobile')
			area.ariaLabel = pages.find(([, target]) => target === id)?.[0] ?? '';
		for (const button of bar.querySelectorAll('button'))
			button.setAttribute(
				'aria-pressed',
				String(button.getAttribute('aria-controls') === id),
			);
		area.scrollTop = scroll.get(id) ?? 0;
	}
	function update() {
		let fallback = false;
		for (const button of bar.querySelectorAll('button')) {
			const id = button.getAttribute('aria-controls')!;
			const section = document.getElementById(id)!;
			const locked =
				id === 'rightColumn'
					? Array.from(section.children).every(
							(child) =>
								!(child instanceof HTMLDivElement) ||
								child.style.display === 'none',
						)
					: section.style.display === 'none';
			button.disabled = locked;
			if (locked && id === area.dataset.view) fallback = true;
		}
		if (fallback) select('leftColumn');
		updateBadge();
	}
	const observer = new MutationObserver(update);
	for (const [label, id, path] of pages) {
		const button = control(label, () => {
			select(id);

			area.focus({ preventScroll: true });
		});
		button.prepend(icon(path));
		button.setAttribute('aria-controls', id);

		bar.append(button);
		const section = document.getElementById(id)!;
		for (const node of id === 'rightColumn' ? section.children : [section])
			observer.observe(node, { attributes: true, attributeFilter: ['style'] });
	}
	const projects = bar.querySelector<HTMLButtonElement>(
		'[aria-controls="projectsDiv"]',
	)!;
	const list = document.getElementById('projectListTop')!;
	function updateBadge() {
		const ready =
			!projects.disabled && !!list.querySelector('.projectButton:enabled');
		projects.classList.toggle('affordable', ready);
		if (ready)
			projects.setAttribute('aria-description', 'Project available to buy');
		else projects.removeAttribute('aria-description');
	}
	new MutationObserver(updateBadge).observe(list, {
		childList: true,
		subtree: true,
		attributes: true,
		attributeFilter: ['disabled'],
	});
	function syncBar() {
		if (document.documentElement.dataset.theme === 'mobile') {
			area.before(skip);
			area.after(bar);
		} else {
			skip.remove();
			bar.remove();
			area.removeAttribute('aria-label');
		}
	}
	new MutationObserver(syncBar).observe(document.documentElement, {
		attributes: true,
		attributeFilter: ['data-theme'],
	});
	syncBar();
	select('leftColumn');
	update();
}
