export function formatWithCommas(amount: number, decimalPlaces?: number) {
	let hasDot = false;
	let base = amount.toString();
	if (base.indexOf('e+') !== -1) {
		const exponentParts = base.split('e+');
		let exponent = Number(exponentParts[1]);
		let trailingZeros = '';
		if (base.indexOf('.') !== -1) {
			const parts = exponentParts[0].split('.');
			exponent -= parts[1].length;
			base = parts.join('');
		}
		while (exponent--) {
			trailingZeros = trailingZeros + '0';
		}
		base = base + trailingZeros;
	}
	if (base.indexOf('.') !== -1) {
		hasDot = true;
	}
	if (decimalPlaces === 0) {
		if (base.length <= 3 && !hasDot) return base;
	}
	if (typeof decimalPlaces === 'undefined') {
		decimalPlaces = 0;
	}
	const integerPart = hasDot ? base.substr(0, base.indexOf('.')) : base;
	if (decimalPlaces === 0) {
		if (amount <= 999) return integerPart;
		else return integerPart.replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1,');
	}
	let fractionalPart = hasDot
		? base.substr(base.indexOf('.'), decimalPlaces + 1)
		: '.';
	while (fractionalPart.length < decimalPlaces + 1) {
		fractionalPart += '0';
	}
	if (amount <= 999) return integerPart + fractionalPart;
	else
		return (
			integerPart.replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1,') + fractionalPart
		);
}
