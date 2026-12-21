const key = 'paperclips:theme';
const picker = document.querySelector<HTMLSelectElement>('#theme');
function applyTheme() {
	const saved = localStorage.getItem(key);
	const theme =
		saved === 'mobile' || saved === 'paper' || saved === 'contrast'
			? saved
			: 'classic';
	document.documentElement.dataset.theme = theme;
	if (picker) picker.value = theme;
}
applyTheme();
window.addEventListener('pageshow', applyTheme);
window.addEventListener('storage', (event) => {
	if (event.key === key || event.key === null) applyTheme();
});
picker?.addEventListener('change', () => {
	localStorage.setItem(key, picker.value);
	applyTheme();
});
