import ColorIndex from './ColorIndex'
import Colors from '../list/Colors'

export type BandCount = 4 | 5 | 6

export type BandColors = {
	first: string
	second: string
	third: string
	multiplier: string
	tolerance: string
	temperature: string
}

// IEC 60062:2016, Table 1. The fourth band on a five- or six-band
// resistor is the multiplier. The wider fifth band specifies tolerance.
const fractionalPowers: Record<string, number> = {
	Gold: -1,
	Silver: -2,
	Pink: -3
}
export const multipliers = [...Colors, ...Object.keys(fractionalPowers)]

export const precisionTolerances: Record<string, number> = {
	Brown: 1,
	Red: 2,
	Orange: 0.05,
	Yellow: 0.02,
	Green: 0.5,
	Blue: 0.25,
	Violet: 0.1,
	Gray: 0.01,
	Gold: 5,
	Silver: 10
}

// Temperature coefficient in parts per million per kelvin.
export const temperatureCoefficients: Record<string, number> = {
	Black: 250,
	Brown: 100,
	Red: 50,
	Orange: 15,
	Yellow: 25,
	Green: 20,
	Blue: 10,
	Violet: 5,
	Grey: 1
}

export default function calculateResistance(
	color: BandColors,
	count: BandCount
) {
	let digits = ColorIndex(color.first) * 10 + ColorIndex(color.second)
	if (count !== 4) {
		digits = digits * 10 + ColorIndex(color.third)
	}

	const power =
		fractionalPowers[color.multiplier] ?? ColorIndex(color.multiplier)
	// Parse one decimal number to avoid displaying 123 × 0.1 as 12.300000000000001.
	const resistance = Number(`${digits}e${power}`)
	const tolerance =
		count === 4
			? ColorIndex(color.tolerance, 'tolerance')
			: precisionTolerances[color.tolerance]
	const temperature =
		count === 6 ? temperatureCoefficients[color.temperature] : undefined

	return { resistance, tolerance, temperature }
}
