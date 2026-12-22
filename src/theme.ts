const key = 'paperclips:theme';
const picker = document.querySelector<HTMLSelectElement>('#theme');
const sizeKey = 'paperclips:textSize';
const size = document.querySelector<HTMLSelectElement>('#size');
function applyTheme() {
	const saved = localStorage.getItem(key);
	const theme =
		saved === 'classic' || saved === 'paper' || saved === 'contrast'
			? saved
			: 'mobile';
	document.documentElement.dataset.theme = theme;
	const value = localStorage.getItem(sizeKey);
	const scale = value && ['125', '150', '200'].includes(value) ? value : '100';
	if (size) size.value = scale;
	if (theme === 'mobile') document.documentElement.dataset.size = scale;
	else delete document.documentElement.dataset.size;
	if (picker) picker.value = theme;
}
applyTheme();
window.addEventListener('pageshow', applyTheme);
window.addEventListener('storage', (event) => {
	if (event.key === sizeKey || event.key === key || event.key === null)
		applyTheme();
});
picker?.addEventListener('change', () => {
	localStorage.setItem(key, picker.value);
	applyTheme();
});

size?.addEventListener('change', () => {
	localStorage.setItem(sizeKey, size.value);
	applyTheme();
});
