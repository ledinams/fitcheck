// Bild-Verarbeitung im BROWSER (vor dem Upload).
//
// Warum im Browser? Handy-Fotos sind oft 3 bis 8 MB gross. Wir verkleinern sie mit
// einem <canvas>, bevor sie zum Server gehen. Das spart Datenvolumen, Speicher in
// der Datenbank und hält die Requests klein (Netlify-Functions haben Grössenlimits).
//
// Ablauf von compressImage():
// 1. Bild laden
// 2. Analysieren: Ist es transparent (freigestellt)? Wo liegt das Motiv? Welche Farbe hat es?
// 3. Zuschneiden (nur bei transparenten Bildern: leeren Rand entfernen)
// 4. Verkleinern auf max. 800 px und als JPEG oder PNG speichern (Ziel: unter 250 KB)

const MAX_SIDE = 800; // längste Seite in Pixeln
const TARGET_BYTES = 250 * 1024; // Zielgrösse: 250 KB
const ANALYSIS_SIDE = 300; // für die Analyse reicht ein kleines Abbild (schneller)

/** Lädt eine Bild-Datei in ein <img>-Element. */
function loadImage(file) {
	return new Promise((resolve, reject) => {
		const url = URL.createObjectURL(file);
		const image = new Image();
		image.onload = () => {
			URL.revokeObjectURL(url);
			resolve(image);
		};
		image.onerror = () => {
			URL.revokeObjectURL(url);
			reject(new Error('Bild konnte nicht geladen werden'));
		};
		image.src = url;
	});
}

/** canvas.toBlob() als Promise (damit man "await" verwenden kann). */
function canvasToBlob(canvas, type, quality) {
	return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

/**
 * Untersucht das Bild Pixel für Pixel.
 * Jeder Pixel besteht aus 4 Zahlen: Rot, Grün, Blau, Alpha (Alpha 0 = durchsichtig).
 * @returns {{ transparent: boolean, box: object, color: number[] }}
 *          box = Rechteck um alle sichtbaren Pixel (Anteile von 0 bis 1), color = Durchschnittsfarbe
 */
function analyseImage(image) {
	const scale = Math.min(1, ANALYSIS_SIDE / Math.max(image.naturalWidth, image.naturalHeight));
	const width = Math.max(1, Math.round(image.naturalWidth * scale));
	const height = Math.max(1, Math.round(image.naturalHeight * scale));

	const canvas = document.createElement('canvas');
	canvas.width = width;
	canvas.height = height;
	const context = canvas.getContext('2d', { willReadFrequently: true });
	context.drawImage(image, 0, 0, width, height);
	const pixels = context.getImageData(0, 0, width, height).data;

	let seeThrough = 0; // Anzahl (fast) durchsichtiger Pixel
	let minX = width;
	let minY = height;
	let maxX = -1;
	let maxY = -1;
	let red = 0;
	let green = 0;
	let blue = 0;
	let counted = 0;

	for (let y = 0; y < height; y++) {
		for (let x = 0; x < width; x++) {
			const i = (y * width + x) * 4;
			const alpha = pixels[i + 3];

			if (alpha < 128) {
				seeThrough++;
				continue;
			}
			// sichtbarer Pixel: Rechteck erweitern
			if (x < minX) minX = x;
			if (x > maxX) maxX = x;
			if (y < minY) minY = y;
			if (y > maxY) maxY = y;

			// Farbe mitzählen. Bei normalen Fotos nur die Bildmitte (dort ist meist das Kleidungsstück).
			const inCenter = x > width * 0.3 && x < width * 0.7 && y > height * 0.3 && y < height * 0.7;
			if (alpha > 200 && inCenter) {
				red += pixels[i];
				green += pixels[i + 1];
				blue += pixels[i + 2];
				counted++;
			}
		}
	}

	// «Transparent» heisst: mehr als 2 % der Fläche sind durchsichtig.
	const transparent = seeThrough / (width * height) > 0.02 && maxX >= 0;

	return {
		transparent,
		box: {
			x: minX / width,
			y: minY / height,
			width: (maxX - minX + 1) / width,
			height: (maxY - minY + 1) / height
		},
		color: counted > 0 ? [red / counted, green / counted, blue / counted] : [136, 136, 136]
	};
}

/**
 * Verkleinert ein Bild und entscheidet das Format.
 * - transparent -> PNG (freigestellte Bilder sollen transparent bleiben!)
 * - sonst       -> JPEG (viel kleiner bei Fotos)
 *
 * @param {File} file  das gewählte Foto
 * @returns {Promise<{ blob: Blob, transparent: boolean, color: number[] }>}
 */
export async function compressImage(file) {
	const image = await loadImage(file);
	const { transparent, box, color } = analyseImage(image);

	// Ausschnitt in Original-Pixeln: bei transparenten Bildern nur das Motiv
	// (plus 2 % Rand), sonst das ganze Bild.
	let crop = { x: 0, y: 0, width: image.naturalWidth, height: image.naturalHeight };
	if (transparent) {
		const pad = 0.02;
		const x = Math.max(0, box.x - pad);
		const y = Math.max(0, box.y - pad);
		crop = {
			x: x * image.naturalWidth,
			y: y * image.naturalHeight,
			width: Math.min(1 - x, box.width + 2 * pad) * image.naturalWidth,
			height: Math.min(1 - y, box.height + 2 * pad) * image.naturalHeight
		};
	}

	const type = transparent ? 'image/png' : 'image/jpeg';
	let scale = Math.min(1, MAX_SIDE / Math.max(crop.width, crop.height));
	let quality = 0.85;

	// Zeichnet den Ausschnitt in der gewünschten Grösse auf ein neues Canvas.
	function draw() {
		const canvas = document.createElement('canvas');
		canvas.width = Math.max(1, Math.round(crop.width * scale));
		canvas.height = Math.max(1, Math.round(crop.height * scale));
		const context = canvas.getContext('2d');
		if (!transparent) {
			// JPEG kennt keine Transparenz, darum ein weisser Hintergrund (sonst wäre er schwarz)
			context.fillStyle = '#ffffff';
			context.fillRect(0, 0, canvas.width, canvas.height);
		}
		context.drawImage(image, crop.x, crop.y, crop.width, crop.height, 0, 0, canvas.width, canvas.height);
		return canvas;
	}

	let blob = await canvasToBlob(draw(), type, quality);

	// Noch zu gross? Dann schrittweise sparen (höchstens 6 Versuche):
	// JPEG -> Qualität senken, PNG -> Bild kleiner zeichnen (PNG hat keine Qualitätsstufen).
	for (let attempt = 0; attempt < 6 && blob.size > TARGET_BYTES; attempt++) {
		if (transparent) {
			scale *= 0.8;
		} else {
			quality -= 0.1;
		}
		blob = await canvasToBlob(draw(), type, quality);
	}

	return { blob, transparent, color };
}
