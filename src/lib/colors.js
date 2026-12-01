// Farb-Helfer: Aus einem Farbcode (z. B. '#1a1a1a') wird ein deutscher Farbname («Schwarz»).
// So muss man beim Erfassen den Namen der Farbe nicht selbst tippen.

const NAMED_COLORS = [
	{ name: 'Schwarz', rgb: [20, 20, 22] },
	{ name: 'Weiss', rgb: [245, 245, 245] },
	{ name: 'Grau', rgb: [128, 128, 132] },
	{ name: 'Beige', rgb: [222, 203, 170] },
	{ name: 'Braun', rgb: [110, 72, 45] },
	{ name: 'Rot', rgb: [205, 40, 45] },
	{ name: 'Orange', rgb: [240, 135, 30] },
	{ name: 'Gelb', rgb: [245, 215, 50] },
	{ name: 'Grün', rgb: [50, 150, 80] },
	{ name: 'Oliv', rgb: [95, 105, 60] },
	{ name: 'Türkis', rgb: [45, 170, 175] },
	{ name: 'Blau', rgb: [45, 95, 200] },
	{ name: 'Navy', rgb: [25, 35, 75] },
	{ name: 'Hellblau', rgb: [150, 195, 235] },
	{ name: 'Violett', rgb: [125, 70, 170] },
	{ name: 'Pink', rgb: [235, 90, 150] },
	{ name: 'Rosa', rgb: [245, 185, 200] }
];

/** '#ff8800' -> [255, 136, 0] */
export function hexToRgb(hex) {
	const value = hex.replace('#', '');
	return [0, 2, 4].map((start) => parseInt(value.slice(start, start + 2), 16));
}

/** (255, 136, 0) -> '#ff8800' */
export function rgbToHex(r, g, b) {
	return '#' + [r, g, b].map((value) => Math.round(value).toString(16).padStart(2, '0')).join('');
}

/** Sucht den benannten Farbton, der am nächsten bei der gewählten Farbe liegt. */
export function nearestColorName(hex) {
	const [r, g, b] = hexToRgb(hex);
	let best = NAMED_COLORS[0];
	let bestDistance = Infinity;

	for (const color of NAMED_COLORS) {
		// Abstand zweier Farben = Abstand zweier Punkte im RGB-Würfel (Satz des Pythagoras).
		const distance = (r - color.rgb[0]) ** 2 + (g - color.rgb[1]) ** 2 + (b - color.rgb[2]) ** 2;
		if (distance < bestDistance) {
			bestDistance = distance;
			best = color;
		}
	}
	return best.name;
}
