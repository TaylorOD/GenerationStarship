import { formatWithCommas } from './currency.js';

// Preserve the original strict thresholds, including rounding at large powers of ten.
const units: [number, number, string][] = [
	[1e51, 1e51, 'sexdecillion'],
	[1e48, 1e48, 'quindecillion'],
	[1e45, 1e45, 'quattuordecillion'],
	[1e42, 1e42, 'tredecillion'],
	[1e39, 1e39, 'duodecillion'],
	[1e36, 1e36, 'undecillion'],
	[1e33, 1e33, 'decillion'],
	[1e30, 1e30, 'nonillion'],
	[1e27, 1e27, 'octillion'],
	[1e24, 1e24, 'septillion'],
	[1e21, 1e21, 'sextillion'],
	[1000000000000000000, 1e18, 'quintillion'],
	[999999999999999, 1e15, 'quadrillion'],
	[999999999999, 1e12, 'trillion'],
	[999999999, 1e9, 'billion'],
	[999999, 1e6, 'million'],
	[999, 1e3, 'thousand'],
];
export function formatCompactNumber(number: number, decimals?: number) {
	for (const [cutoff, scale, suffix] of units) {
		if (number > cutoff)
			return (number / scale).toFixed(decimals ?? 2) + ' ' + suffix;
	}
	return number.toFixed(0) + ' ';
}

export function formatLargeNumber(userInput: number) {
	let digits;
	if (userInput < 0) {
		console.log('Error, value less than 0');
		return userInput.toString();
	}

	if (typeof userInput == 'number' || typeof userInput == 'string') {
		digits = '' + userInput;
	} else {
		throw new Error('Invalid Input');
	}

	if (digits.indexOf('e+') !== -1) {
		const exponentParts = digits.split('e+');
		let exponent = Number(exponentParts[1]);
		let trailingZeros = '';
		if (digits.indexOf('.') !== -1) {
			digits = exponentParts[0].split('.');
			exponent -= digits[1].length;
			digits = digits.join('');
		} else {
			digits = exponentParts[0];
		}
		while (exponent--) {
			trailingZeros = trailingZeros + '0';
		}
		digits = digits + trailingZeros;
	} else if (digits.indexOf('.') !== -1) {
		const decimalParts = digits.split('.');
		const integerPart = decimalParts[0];

		digits = integerPart;
	}

	//Put limit check on the program, placevalue map should be increased to increase capacity
	if (digits.length >= 303) {
		throw new Error('Number out of bounds');
	} else {
		return convertToString(digits);
	}

	//Recursie logic to break number into strings of length 3 each and recursively pronounce each
	function convertToString(integerDigits: string) {
		if (Number(integerDigits) == 0) {
			return '0';
		}

		let result = '';
		let unitLookup = 0;
		const digitCount = integerDigits.length;
		for (let groupEnd = digitCount; groupEnd > 0; groupEnd = groupEnd - 3) {
			if (groupEnd - 3 <= 0) {
				const leadingDigits = integerDigits.substring(groupEnd, groupEnd - 3);
				const pronounce = spellNumber(Number(leadingDigits));

				if (pronounce.toUpperCase() != 'zero') {
					const scaledValue = Number(
						leadingDigits +
							'.' +
							integerDigits.substring(
								leadingDigits.length,
								leadingDigits.length + 2,
							),
					);
					result =
						formatWithCommas(scaledValue, 1) +
						placeValue[unitLookup] +
						' , ' +
						result;
				}
			}
			unitLookup++;
		}
		//to trim of the extra ", " from last
		return result.substring(0, result.length - 3);
	}

	//Determines the range of input and calls respective function
	function spellNumber(value: number) {
		if (Math.trunc(value / 10) == 0) {
			return numLessThan10(value);
		} else if (Math.trunc(value / 100) == 0) {
			return numLessThan99(value);
		} else return numLessThan1000(value);
	}

	//Pronounces any number less than 1000
	function numLessThan1000(value: number) {
		value = Number(value);
		const hundredPlace = Math.trunc(value / 100);
		let result;
		if (value % 100 == 0) {
			result = oneToTen[hundredPlace] + ' hundred ';
		} else {
			result =
				oneToTen[hundredPlace] + ' hundred ' + numLessThan99(value % 100);
		}
		return result;
	}

	//Pronounces any number less than 99
	function numLessThan99(value: number) {
		value = Number(value);
		const tenthPlace = Math.trunc(value / 10);
		let result;
		if (tenthPlace !== 1) {
			value % 10
				? (result = multipleOfTen[tenthPlace] + ' ' + numLessThan10(value % 10))
				: (result = multipleOfTen[tenthPlace]);
			return result;
		} else {
			result = elevenToNineteen[value % 10];
			return result;
		}
	}

	//Pronounces any number less than 10
	function numLessThan10(value: number) {
		value = Number(value);
		return oneToTen[value];
	}
}

const oneToTen = [
	'zero',
	'one',
	'two',
	'three',
	'four',
	'five',
	'six',
	'seven',
	'eight',
	'nine',
];
const elevenToNineteen = [
	'ten',
	'eleven',
	'twelve',
	'thirteen',
	'fourteen',
	'fifteen',
	'sixteen',
	'seventeen',
	'eighteen',
	'nineteen',
];
const multipleOfTen = [
	'',
	'',
	'twenty',
	'thirty',
	'forty',
	'fifty',
	'sixty',
	'seventy',
	'eighty',
	'ninety',
];
const placeValue = [
	'',
	' thousand ',
	' million ',
	' billion ',
	' trillion ',
	' quadrillion ',
	' quintillion ',
	' sextillion ',
	' septillion ',
	' octillion ',
	' nonillion ',
	' decillion ',
	' undecillion ',
	' duodecillion ',
	' tredecillion ',
	' quattuordecillion ',
	' quindecillion ',
	' sexdecillion ',
	' septendecillion ',
	' octodecillion ',
	' novemdecillion  ',
	' vigintillion ',
	' unvigintillion ',
	' duovigintillion ',
	' trevigintillion ',
	' quattuorvigintillion ',
	' quinvigintillion ',
	' sexvigintillion ',
	' septenvigintillion ',
	' octovigintillion ',
	' novemvigintillion ',
	' trigintillion ',
	' untrigintillion ',
	' duotrigintillion ',
	' tretrigintillion ',
	' quattuortrigintillion ',
	' quintrigintillion ',
	' sextrigintillion ',
	' septentrigintillion ',
	' octotrigintillion ',
	' novemtrigintillion ',
	' quadragintillion ',
	' unquadragintillion ',
	' duoquadragintillion ',
	' trequadragintillion ',
	' quattuorquadragintillion ',
	' quinquadragintillion ',
	' sexquadragintillion ',
	' septenquadragintillion ',
	' octoquadragintillion ',
	' novemquadragintillion ',
	' quinquagintillion ',
	' unquinquagintillion ',
	' duoquinquagintillion ',
	' trequinquagintillion ',
	' quattuorquinquagintillion ',
	' quinquinquagintillion ',
	' sexquinquagintillion ',
	' septenquinquagintillion ',
	' octoquinquagintillion ',
	' novemquinquagintillion ',
	' sexagintillion ',
	' unsexagintillion ',
	' duosexagintillion ',
	' tresexagintillion ',
	' quattuorsexagintillion ',
	' quinsexagintillion ',
	' sexsexagintillion ',
	' septsexagintillion ',
	' octosexagintillion ',
	' octosexagintillion ',
	' septuagintillion ',
	' unseptuagintillion ',
	' duoseptuagintillion ',
	' treseptuagintillion ',
	' quinseptuagintillion',
	' sexseptuagintillion',
	' septseptuagintillion',
	' octoseptuagintillion',
	' novemseptuagintillion',
	' octogintillion',
	' unoctogintillion',
	' duooctogintillion',
	' treoctogintillion',
	' quattuoroctogintillion',
	' quinoctogintillion',
	' sexoctogintillion',
	' septoctogintillion',
	' octooctogintillion',
	' novemoctogintillion',
	' nonagintillion',
	' unnonagintillion',
	' duononagintillion',
	' trenonagintillion ',
	' quattuornonagintillion ',
	' quinnonagintillion ',
	' sexnonagintillion ',
	' septnonagintillion ',
	' octononagintillion ',
	' novemnonagintillion ',
	' centillion',
];
