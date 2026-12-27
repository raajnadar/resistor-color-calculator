import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'

export default function AboutProject() {
	return (
		<Grid size={12}>
			<Card>
				<CardContent>
					<Typography variant="h5" component="h2" gutterBottom>
						About this project
					</Typography>
					<Typography
						variant="body1"
						sx={{ color: 'text.secondary', mb: 1.5 }}>
						Choose the number of bands and read the colors from left to right.
						Four bands give two digits, a multiplier and a tolerance. Five bands
						add a third digit before the multiplier.
					</Typography>
					<Typography variant="body1" sx={{ color: 'text.secondary' }}>
						The sixth band gives the temperature coefficient in parts per
						million per kelvin. Click a band on the drawing to jump to its
						color picker.
					</Typography>
				</CardContent>
			</Card>
		</Grid>
	)
}
