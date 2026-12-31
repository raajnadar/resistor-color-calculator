export default function ColorIndex(color: string): number {
	let value: number = 0

	switch (color) {
		case 'Black':
			value = 0
			break
		case 'Brown':
			value = 1
			break
		case 'Red':
			value = 2
			break
		case 'Orange':
			value = 3
			break
		case 'Yellow':
			value = 4
			break
		case 'Green':
			value = 5
			break
		case 'Blue':
			value = 6
			break
		case 'Violet':
			value = 7
			break
		case 'Grey':
			value = 8
			break
		case 'White':
			value = 9
			break
		default:
			break
	}

	return value
}
