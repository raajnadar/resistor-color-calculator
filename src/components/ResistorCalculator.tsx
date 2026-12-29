import { useState } from 'react'

import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Divider from '@mui/material/Divider'
import Grid from '@mui/material/Grid'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Typography from '@mui/material/Typography'

import BandPicker from './BandPicker'
import ResistorGraphic from './ResistorGraphic'

import calculateResistance, {
	type BandColors,
	type BandCount,
	multipliers,
	precisionTolerances,
	temperatureCoefficients
} from '../functions/Calculator'
import { ConverterParts } from '../functions/Converter'
import ColorsList from '../list/Colors'
import ToleranceList from '../list/Tolerance'

type Band = {
	name: keyof BandColors
	hint: string
	options: string[]
}

function bandsFor(count: BandCount): Band[] {
	const bands: Band[] = [
		{ name: 'first', hint: '1st digit', options: ColorsList },
		{ name: 'second', hint: '2nd digit', options: ColorsList }
	]

	if (count !== 4) {
		bands.push({ name: 'third', hint: '3rd digit', options: ColorsList })
	}
	bands.push(
		{ name: 'multiplier', hint: 'Multiplier', options: multipliers },
		{
			name: 'tolerance',
			hint: 'Tolerance',
			options: count === 4 ? ToleranceList : Object.keys(precisionTolerances)
		}
	)
	if (count === 6) {
		bands.push({
			name: 'temperature',
			hint: 'Temperature coefficient',
			options: Object.keys(temperatureCoefficients)
		})
	}
	return bands
}

export default function ResistorCalculator() {
	const [count, setCount] = useState<BandCount>(4)
	const [selection, setSelection] = useState<BandColors>({
		first: 'Brown',
		second: 'Black',
		third: 'Black',
		multiplier: 'Red',
		tolerance: 'Gold',
		temperature: 'Brown'
	})

	// Only four-band mode can omit the tolerance band.
	const color =
		count !== 4 && selection.tolerance === 'Transparent'
			? { ...selection, tolerance: 'Gold' }
			: selection
	const bands = bandsFor(count).map((band) => ({
		...band,
		value: color[band.name]
	}))
	const { resistance, tolerance, temperature } = calculateResistance(
		color,
		count
	)
	const { value, prefix } = ConverterParts(resistance)

	return (
		<Grid size={12}>
			<Card>
				<CardContent>
					<Box sx={{ display: 'flex', justifyContent: 'center' }}>
						<ToggleButtonGroup
							exclusive
							size="small"
							color="primary"
							aria-label="Number of bands"
							value={count}
							onChange={(_, next: BandCount | null) => {
								if (next !== null) setCount(next)
							}}>
							{[4, 5, 6].map((n) => (
								<ToggleButton
									key={n}
									value={n}
									sx={{ px: { xs: 1.25, sm: 2.5 } }}>
									{n} bands
								</ToggleButton>
							))}
						</ToggleButtonGroup>
					</Box>
					<ResistorGraphic
						bands={bands}
						onBandClick={(name) => {
							// Clicking a band scrolls its picker into view on small screens
							document
								.getElementById(`picker-${name}`)
								?.scrollIntoView({ behavior: 'smooth', block: 'center' })
						}}
					/>

					{/* Result readout */}
					<Box
						id="result"
						aria-live="polite"
						aria-atomic="true"
						sx={{
							mt: 1,
							mb: 3.5,
							textAlign: 'center'
						}}>
						<Box
							sx={{
								display: 'flex',
								alignItems: 'baseline',
								justifyContent: 'center',
								gap: 1,
								flexWrap: 'wrap'
							}}>
							<Typography
								id="value"
								component="span"
								sx={{
									fontSize: { xs: '2.75rem', sm: '3.75rem' },
									fontWeight: 700,
									lineHeight: 1.05,
									letterSpacing: '-0.04em',
									fontVariantNumeric: 'tabular-nums'
								}}>
								{value}
							</Typography>
							{/* Prefix and unit stay glued together — "1 kΩ", never "1 k Ω" */}
							<Typography
								component="span"
								sx={{
									fontSize: { xs: '1.5rem', sm: '2rem' },
									fontWeight: 600,
									color: 'text.secondary'
								}}>
								{prefix}Ω
							</Typography>
							<Typography
								id="tolerance"
								component="span"
								sx={{
									ml: 1,
									px: 1.25,
									py: 0.5,
									borderRadius: 999,
									fontSize: { xs: '0.875rem', sm: '1rem' },
									fontWeight: 650,
									color: 'secondary.main',
									backgroundColor: (theme) =>
										theme.palette.mode === 'dark'
											? 'rgba(77,214,193,0.12)'
											: 'rgba(15,155,135,0.1)'
								}}>
								±{tolerance}%
							</Typography>
							{temperature !== undefined && (
								<Typography
									component="span"
									title="Temperature coefficient"
									sx={{ fontWeight: 600, color: 'text.secondary' }}>
									±{temperature} ppm/K
								</Typography>
							)}
						</Box>
						<Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>
							{bands.map((band) => band.value).join(' · ')}
						</Typography>
					</Box>

					<Divider sx={{ mb: 3 }} />

					<Grid container spacing={3} sx={{ justifyContent: 'center' }}>
						{bands.map((band, index) => (
							<Grid
								key={band.name}
								id={`picker-${band.name}`}
								size={{ xs: 12, sm: 6, md: count === 4 ? 3 : 4 }}>
								<BandPicker
									label={`Band ${index + 1}`}
									hint={band.hint}
									options={band.options}
									value={band.value}
									onSelect={(value) =>
										setSelection((current) => ({
											...current,
											[band.name]: value
										}))
									}
								/>
							</Grid>
						))}
					</Grid>
				</CardContent>
			</Card>
		</Grid>
	)
}
