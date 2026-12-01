// Gemeinsame Hilfsfunktionen für die Actions «Teil hinzufügen» und «Teil bearbeiten».
// So steht die Validierung nur an EINER Stelle.
import { IMAGE_TYPES, MAX_IMAGE_BYTES, OCCASIONS, SEASONS, SLOTS } from '#lib/constants.js';

/**
 * Liest die Textfelder eines Teils aus den Formulardaten und prüft sie.
 * @returns {{ values: object, error: string | null }}
 *          values = bereinigte Eingaben, error = Fehlermeldung oder null
 */
export function readItemFields(data) {
	const color = data.get('color')?.toString() ?? '';

	const values = {
		name: (data.get('name')?.toString().trim() ?? '').slice(0, 60),
		category: data.get('category')?.toString() ?? '',
		color: /^#[0-9a-f]{6}$/i.test(color) ? color : '#888888',
		colorName: (data.get('colorName')?.toString().trim() ?? '').slice(0, 30),
		// getAll: bei Mehrfachauswahl (Checkboxen) kommen mehrere Werte mit dem gleichen Namen.
		// Es werden nur Werte übernommen, die es wirklich gibt.
		occasions: data
			.getAll('occasions')
			.map(String)
			.filter((value) => OCCASIONS.includes(value)),
		seasons: data
			.getAll('seasons')
			.map(String)
			.filter((value) => SEASONS.includes(value))
	};

	let error = null;
	if (!values.name) {
		error = 'Gib deinem Teil einen Namen.';
	} else if (!SLOTS.includes(values.category)) {
		error = 'Wähle eine Kategorie aus.';
	}

	return { values, error };
}

/**
 * Liest das hochgeladene Foto aus den Formulardaten und prüft es.
 * @returns {Promise<{ image: object | null, error: string | null }>}
 *          image = { bytes, contentType, transparent } oder null, wenn kein Foto dabei ist
 */
export async function readImage(data) {
	const file = data.get('image');

	// Kein Foto mitgeschickt (beim Bearbeiten erlaubt)
	if (!(file instanceof File) || file.size === 0) {
		return { image: null, error: null };
	}
	if (!IMAGE_TYPES.includes(file.type)) {
		return { image: null, error: 'Bitte lade ein Foto als JPG oder PNG hoch.' };
	}
	if (file.size > MAX_IMAGE_BYTES) {
		return { image: null, error: 'Das Foto ist zu gross. Bitte wähle es nochmals aus – es wird dann verkleinert.' };
	}

	return {
		image: {
			bytes: Buffer.from(await file.arrayBuffer()), // Datei -> rohe Bytes
			contentType: file.type,
			// Nur PNG kann transparent sein. Die Puppe zeigt nicht-transparente Bilder als «Sticker».
			transparent: file.type === 'image/png' && data.get('transparent') === '1'
		},
		error: null
	};
}
