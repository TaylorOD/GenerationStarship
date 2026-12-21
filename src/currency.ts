export function formatWithCommas(num: number, decimal?: number) {
	let hasDot = false;
	let base = num.toString();
	if (base.indexOf('e+') !== -1) {
		const splittedExponentNum = base.split('e+');
		let exponent = Number(splittedExponentNum[1]);
		let str = '';
		if (base.indexOf('.') !== -1) {
			const parts = splittedExponentNum[0].split('.');
			exponent -= parts[1].length;
			base = parts.join('');
		}
		while (exponent--) {
			str = str + '0';
		}
		base = base + str;
	}
	if (base.indexOf('.') !== -1) {
		hasDot = true;
	}
	if (decimal === 0) {
		if (base.length <= 3 && !hasDot) return base;
	}
	if (typeof decimal === 'undefined') {
		decimal = 0;
	}
	const leftNum = hasDot ? base.substr(0, base.indexOf('.')) : base;
	if (decimal === 0) {
		if (num <= 999) return leftNum;
		else return leftNum.replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1,');
	}
	let dec = hasDot ? base.substr(base.indexOf('.'), decimal + 1) : '.';
	while (dec.length < decimal + 1) {
		dec += '0';
	}
	if (num <= 999) return leftNum + dec;
	else return leftNum.replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1,') + dec;
}
