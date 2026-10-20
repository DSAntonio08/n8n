import { parseFilterProperties } from '../GenericFunctions';

const filterOn = (values: string) => parseFilterProperties([{ field: 'col', values }]);

describe('Grist parseFilterProperties', () => {
	describe('values that are plain numbers', () => {
		it('sends zero and negative integers as numbers', () => {
			expect(filterOn('0')).toEqual({ col: [0] });
			expect(filterOn('-1')).toEqual({ col: [-1] });
		});

		it('sends positive integers as numbers', () => {
			expect(filterOn('42')).toEqual({ col: [42] });
		});

		it('sends decimals as numbers', () => {
			expect(filterOn('1.5')).toEqual({ col: [1.5] });
		});
	});

	describe('values that only look like numbers', () => {
		it('keeps leading zeros as a string', () => {
			expect(filterOn('007')).toEqual({ col: ['007'] });
		});

		it('keeps hexadecimal notation as a string', () => {
			expect(filterOn('0x1F')).toEqual({ col: ['0x1F'] });
		});

		it('keeps exponent notation as a string', () => {
			expect(filterOn('1e3')).toEqual({ col: ['1e3'] });
		});

		it('keeps an integer outside the safe range as a string', () => {
			expect(filterOn('12345678901234567890')).toEqual({ col: ['12345678901234567890'] });
		});
	});

	describe('empty values', () => {
		it('keeps an empty value as an empty string', () => {
			expect(filterOn('')).toEqual({ col: [''] });
		});

		it('keeps a whitespace-only value as a string', () => {
			expect(filterOn(' ')).toEqual({ col: [' '] });
		});
	});

	it('keeps text as a string', () => {
		expect(filterOn('hello')).toEqual({ col: ['hello'] });
	});

	it('groups several filters on the same column into one array', () => {
		expect(
			parseFilterProperties([
				{ field: 'col', values: '7' },
				{ field: 'col', values: '007' },
				{ field: 'other', values: 'x' },
			]),
		).toEqual({ col: [7, '007'], other: ['x'] });
	});
});
