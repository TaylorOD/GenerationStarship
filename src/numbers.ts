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
	let numToWorkOn;
	if (userInput < 0) {
		console.log('Error, value less than 0');
		return userInput.toString();
	}

	if (typeof userInput == 'number' || typeof userInput == 'string') {
		numToWorkOn = '' + userInput;
	} else {
		throw new Error('Invalid Input');
	}

	if (numToWorkOn.indexOf('e+') !== -1) {
		const splittedExponentNum = numToWorkOn.split('e+');
		let exponent = Number(splittedExponentNum[1]);
		let str = '';
		if (numToWorkOn.indexOf('.') !== -1) {
			numToWorkOn = splittedExponentNum[0].split('.');
			exponent -= numToWorkOn[1].length;
			numToWorkOn = numToWorkOn.join('');
		} else {
			numToWorkOn = splittedExponentNum[0];
		}
		while (exponent--) {
			str = str + '0';
		}
		numToWorkOn = numToWorkOn + str;
	} else if (numToWorkOn.indexOf('.') !== -1) {
		const splittedDecimal = numToWorkOn.split('.');
		const leftNum = splittedDecimal[0];

		numToWorkOn = leftNum;
	}

	//Put limit check on the program, placevalue map should be increased to increase capacity
	if (numToWorkOn.length >= 303) {
		throw new Error('Number out of bounds');
	} else {
		return convertToString(numToWorkOn);
	}

	//Recursie logic to break number into strings of length 3 each and recursively pronounce each
	function convertToString(stringEquivalent: string) {
		if (Number(stringEquivalent) == 0) {
			return '0';
		}

		let result = '';
		let unitLookup = 0;
		const strLength = stringEquivalent.length;
		for (let k = strLength; k > 0; k = k - 3) {
			if (k - 3 <= 0) {
				const subStr = stringEquivalent.substring(k, k - 3);
				const pronounce = pronounceNum(Number(subStr));

				if (pronounce.toUpperCase() != 'zero') {
					const num = Number(
						subStr +
							'.' +
							stringEquivalent.substring(subStr.length, subStr.length + 2),
					);
					result =
						formatWithCommas(num, 1) + placeValue[unitLookup] + ' , ' + result;
				}
			}
			unitLookup++;
		}
		//to trim of the extra ", " from last
		return result.substring(0, result.length - 3);
	}

	//Determines the range of input and calls respective function
	function pronounceNum(val: number) {
		if (Math.trunc(val / 10) == 0) {
			return numLessThan10(val);
		} else if (Math.trunc(val / 100) == 0) {
			return numLessThan99(val);
		} else return numLessThan1000(val);
	}

	//Pronounces any number less than 1000
	function numLessThan1000(val: number) {
		val = Number(val);
		const hundredPlace = Math.trunc(val / 100);
		let result;
		if (val % 100 == 0) {
			result = oneToTen[hundredPlace] + ' hundred ';
		} else {
			result = oneToTen[hundredPlace] + ' hundred ' + numLessThan99(val % 100);
		}
		return result;
	}

	//Pronounces any number less than 99
	function numLessThan99(val: number) {
		val = Number(val);
		const tenthPlace = Math.trunc(val / 10);
		let result;
		if (tenthPlace !== 1) {
			val % 10
				? (result = multipleOfTen[tenthPlace] + ' ' + numLessThan10(val % 10))
				: (result = multipleOfTen[tenthPlace]);
			return result;
		} else {
			result = elevenToNineteen[val % 10];
			return result;
		}
	}

	//Pronounces any number less than 10
	function numLessThan10(val: number) {
		val = Number(val);
		return oneToTen[val];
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
