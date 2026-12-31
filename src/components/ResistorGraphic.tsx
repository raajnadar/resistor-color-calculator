import Box from '@mui/material/Box'
import { useTheme } from '@mui/material/styles'

import { swatchFor } from '../list/Swatches'

type Props = {
	bands: { name: string; hint: string; value: string }[]
	onBandClick: (name: string) => void
}

// Geometry of the drawn resistor, in viewBox units.
const VIEW_W = 420
const VIEW_H = 140
const BODY_X = 90
const BODY_W = 240
const BODY_Y = 34
const BODY_H = 72
// Position the significant digits together and leave a gap before tolerance.
const BAND_OFFSETS: Record<number, number[]> = {
	4: [22, 56, 90, 200],
	5: [22, 56, 90, 124, 190],
	6: [22, 54, 86, 118, 163, 198]
}

export default function ResistorGraphic(props: Props) {
	const { bands, onBandClick } = props
	const theme = useTheme()
	const dark = theme.palette.mode === 'dark'

	const leadColor = dark ? '#9fa6b2' : '#8a919e'
	const bodyLight = dark ? '#d9c9a8' : '#e8dcc0'
	const bodyDark = dark ? '#b09a72' : '#cbbb93'

	return (
		<Box
			sx={{
				width: '100%',
				display: 'flex',
				justifyContent: 'center',
				// Let the artwork breathe on wide screens without becoming huge
				'& svg': { width: '100%', maxWidth: 520, height: 'auto' }
			}}>
			<svg
				viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
				role="img"
				aria-label={`${bands.length}-band resistor: ${bands.map((band) => `${band.hint} ${band.value}`).join(', ')}`}>
				<defs>
					<linearGradient id="bodyFill" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0%" stopColor={bodyLight} />
						<stop offset="45%" stopColor={bodyLight} />
						<stop offset="100%" stopColor={bodyDark} />
					</linearGradient>
					<linearGradient id="leadFill" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0%" stopColor={leadColor} stopOpacity="0.55" />
						<stop offset="50%" stopColor={leadColor} />
						<stop offset="100%" stopColor={leadColor} stopOpacity="0.55" />
					</linearGradient>
					{/* Shading that makes the body and its bands read as a cylinder */}
					<linearGradient id="bandShade" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0%" stopColor="#000" stopOpacity="0.22" />
						<stop offset="40%" stopColor="#fff" stopOpacity="0.16" />
						<stop offset="100%" stopColor="#000" stopOpacity="0.3" />
					</linearGradient>
					{/* Clip every band to the body so they follow its rounded ends */}
					<clipPath id="bodyClip">
						<rect
							x={BODY_X}
							y={BODY_Y}
							width={BODY_W}
							height={BODY_H}
							rx={26}
						/>
					</clipPath>
				</defs>

				{/* Leads */}
				<rect
					x={0}
					y={VIEW_H / 2 - 4}
					width={BODY_X + 6}
					height={8}
					rx={4}
					fill="url(#leadFill)"
				/>
				<rect
					x={BODY_X + BODY_W - 6}
					y={VIEW_H / 2 - 4}
					width={VIEW_W - (BODY_X + BODY_W) + 6}
					height={8}
					rx={4}
					fill="url(#leadFill)"
				/>

				{/* Body */}
				<rect
					x={BODY_X}
					y={BODY_Y}
					width={BODY_W}
					height={BODY_H}
					rx={26}
					fill="url(#bodyFill)"
				/>

				<g clipPath="url(#bodyClip)">
					{bands.map((band, index) => {
						const value = band.value
						const x = BODY_X + BAND_OFFSETS[bands.length][index]
						const width =
							band.name === 'tolerance' && bands.length > 4 ? 28 : 22
						const { hex, sheen } = swatchFor(value)
						const isTransparent = hex === 'transparent'

						return (
							<g
								key={band.name}
								onClick={() => onBandClick(band.name)}
								style={{ cursor: 'pointer' }}>
								{/* Transparent tolerance means "no band" — show nothing but stay clickable */}
								{!isTransparent && (
									<>
										<rect
											x={x}
											y={BODY_Y}
											width={width}
											height={BODY_H}
											fill={hex}
										/>
										{sheen && (
											<rect
												x={x}
												y={BODY_Y}
												width={width}
												height={BODY_H}
												fill={sheen}
												opacity={0.45}
											/>
										)}
									</>
								)}
								<rect
									x={x}
									y={BODY_Y}
									width={width}
									height={BODY_H}
									fill="transparent"
								/>
							</g>
						)
					})}
				</g>

				{/* Cylinder shading laid over the whole body, bands included */}
				<rect
					x={BODY_X}
					y={BODY_Y}
					width={BODY_W}
					height={BODY_H}
					rx={26}
					fill="url(#bandShade)"
					pointerEvents="none"
				/>
			</svg>
		</Box>
	)
}
