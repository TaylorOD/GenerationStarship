export function batchPrice(
	level: number,
	count: number,
	exponent: number,
	scale: number,
) {
	let total = 0;
	for (let i = 1; i <= count; i++)
		total += Math.pow(level + i, exponent) * scale;
	return total;
}
