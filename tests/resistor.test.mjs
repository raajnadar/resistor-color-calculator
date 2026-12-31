import assert from 'node:assert/strict'
import { test } from 'node:test'
import { runnerImport } from 'vite'

const {
	module: { default: calculate }
} = await runnerImport('./src/functions/Calculator.tsx')
const {
	module: { default: convert }
} = await runnerImport('./src/functions/Converter.tsx')

const colors = {
	first: 'Red',
	second: 'Yellow',
	third: 'White',
	multiplier: 'Orange',
	tolerance: 'Brown',
	temperature: 'Red'
}

test('four bands use two digits and allow an absent tolerance band', () => {
	const result = calculate({ ...colors, tolerance: 'Transparent' }, 4)
	assert.equal(result.resistance, 24000)
	assert.equal(result.tolerance, 20)
	assert.equal(result.temperature, undefined)
})

test('five and six bands use the same three digits, multiplier and tolerance', () => {
	const five = calculate(colors, 5)
	const six = calculate(colors, 6)
	assert.equal(five.resistance, 249000)
	assert.equal(five.tolerance, 1)
	assert.equal(five.temperature, undefined)
	assert.deepEqual(six, { ...five, temperature: 50 })
})

test('each mode uses the same tolerance values', () => {
	for (const [tolerance, expected] of [
		['Orange', 0.05],
		['Yellow', 0.02],
		['Grey', 0.01]
	]) {
		for (const count of [4, 5, 6]) {
			assert.equal(
				calculate({ ...colors, tolerance }, count).tolerance,
				expected
			)
		}
	}
})

test('fractional multipliers keep the displayed digits', () => {
	const low = { ...colors, first: 'Brown', second: 'Red', third: 'Orange' }
	for (const [multiplier, expected] of [
		['Gold', '12.3'],
		['Silver', '1.23'],
		['Pink', '0.123']
	]) {
		assert.equal(
			convert(calculate({ ...low, multiplier }, 5).resistance),
			expected
		)
	}
})

test('three significant digits can reach 999 GΩ', () => {
	const high = {
		...colors,
		first: 'White',
		second: 'White',
		multiplier: 'White'
	}
	assert.equal(convert(calculate(high, 6).resistance), '999 G')
})
