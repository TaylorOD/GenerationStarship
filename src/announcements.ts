// The console prints the welcome a character at a time. Announce whole
// messages only, and leave the resource counters outside the live region.
const status = document.createElement('div');
status.setAttribute('role', 'status');
status.setAttribute('aria-live', 'polite');
status.setAttribute('aria-atomic', 'true');
Object.assign(status.style, {
	position: 'fixed',
	top: '0',
	left: '0',
	pointerEvents: 'none',
	width: '1px',
	height: '1px',
	overflow: 'hidden',
	clipPath: 'inset(50%)',
	whiteSpace: 'nowrap',
});
const waiting = new Set<string>();
export function announce(message: string) {
	if (!message.trim() || waiting.has(message)) return;
	waiting.add(message);
	if (waiting.size === 1)
		queueMicrotask(() => {
			status.textContent = [...waiting].join(' • ');
			waiting.clear();
		});
}
export function connectAnnouncements() {
	document.getElementById('readout1')!.removeAttribute('role');
	document.body.append(status);
	document.querySelector('.mobileNav')?.addEventListener('click', (event) => {
		const target = event.target;
		if (target instanceof Element) {
			const button = target.closest('button');
			if (button) announce(button.textContent + ' selected');
		}
	});
	for (const label of document.querySelectorAll('.toolTip2')) {
		const value = label.querySelector('[id]');
		const increase = label.previousElementSibling;
		const decrease = increase?.previousElementSibling;
		if (value && increase && decrease)
			for (const button of [increase, decrease])
				button.setAttribute('aria-describedby', value.id);
	}
	for (const id of [
		'btnMakePaperclip',
		'btnBuyWire',
		'btnAddProc',
		'btnAddMem',
	]) {
		const key = (
			{
				btnMakePaperclip: 'clips',
				btnBuyWire: 'wire',
				btnAddProc: 'processors',
				btnAddMem: 'memory',
			} as Record<string, string>
		)[id];
		document.getElementById(id)?.setAttribute('aria-describedby', key);
	}
}
