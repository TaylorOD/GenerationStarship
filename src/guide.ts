const budget = document.querySelector<HTMLInputElement>('#budget')!;
const speed = document.querySelector<HTMLInputElement>('#speed')!;
const split = document.querySelector<HTMLOutputElement>('#split')!;
const compare = document.querySelector('#compare')!;
function updateSplit() {
	const points = budget.valueAsNumber;
	if (!budget.validity.valid || !Number.isInteger(points)) {
		split.value = 'Enter a whole number from 2 to 999.';
		compare.textContent = '';
		speed.disabled = true;
		return;
	}
	speed.disabled = false;
	speed.max = String(points - 1);
	const s = speed.valueAsNumber;
	const rate = s * (points - s);
	const left = Math.ceil(points / 2);
	const best = left * (points - left);
	const gain = (100 * (best - rate)) / rate;
	split.value = `${s} Speed × ${points - s} Exploration = ${rate}`;
	compare.textContent =
		rate === best
			? 'This split gives the most discovery for these points.'
			: `${left} and ${points - left} gives ${best}, or ${gain < 0.1 ? 'under 0.1' : Number(gain.toFixed(1))}% more discovery per probe.`;
}
budget.addEventListener('input', updateSplit);
speed.addEventListener('input', updateSplit);
document.querySelector('#balance')!.addEventListener('click', () => {
	if (speed.disabled) {
		budget.focus();
		return;
	}
	speed.value = String(Math.ceil(budget.valueAsNumber / 2));
	updateSplit();
});
updateSplit();
export {};
