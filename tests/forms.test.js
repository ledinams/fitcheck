// Tests für die Prüfung der Formulardaten (src/lib/server/itemForm.js) und die Farbnamen (src/lib/colors.js)
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { hexToRgb, nearestColorName, rgbToHex } from '../src/lib/colors.js';
import { readImage, readItemFields } from '../src/lib/server/itemForm.js';

/** Baut Formulardaten aus einem Objekt. Listen werden mehrfach angehängt (wie bei Checkboxen). */
function form(fields) {
	const data = new FormData();
	for (const [name, value] of Object.entries(fields)) {
		for (const single of [value].flat()) data.append(name, single);
	}
	return data;
}

const VALID = { name: 'Hose Blau', category: 'hose', color: '#42629a', colorName: 'Blau' };

describe('Textfelder eines Teils', () => {
	it('gültige Angaben ergeben keinen Fehler', () => {
		const { values, error } = readItemFields(form({ ...VALID, occasions: ['Uni', 'Date'] }));
		assert.equal(error, null);
		assert.equal(values.name, 'Hose Blau');
		assert.deepEqual(values.occasions, ['Uni', 'Date']);
	});

	it('ein Name aus Leerzeichen wird abgelehnt', () => {
		assert.equal(readItemFields(form({ ...VALID, name: '   ' })).error, 'Gib deinem Teil einen Namen.');
	});

	it('eine erfundene Kategorie wird abgelehnt', () => {
		assert.equal(readItemFields(form({ ...VALID, category: 'raumanzug' })).error, 'Wähle eine Kategorie aus.');
	});

	it('unbekannte Anlässe und ungültige Farben werden verworfen', () => {
		const { values } = readItemFields(form({ ...VALID, color: 'rot', occasions: ['Uni', 'Mondlandung'] }));
		assert.equal(values.color, '#888888');
		assert.deepEqual(values.occasions, ['Uni']);
	});

	it('zu lange Namen werden gekürzt', () => {
		assert.equal(readItemFields(form({ ...VALID, name: 'x'.repeat(200) })).values.name.length, 60);
	});
});

describe('Foto', () => {
	const file = (bytes, type) => new File([new Uint8Array(bytes)], 'teil', { type });

	it('ohne Foto gibt es weder Bild noch Fehler (beim Bearbeiten erlaubt)', async () => {
		assert.deepEqual(await readImage(form({})), { image: null, error: null });
	});

	it('ein PNG kann als freigestellt markiert sein, ein JPEG nie', async () => {
		const png = await readImage(form({ image: file(10, 'image/png'), transparent: '1' }));
		const jpg = await readImage(form({ image: file(10, 'image/jpeg'), transparent: '1' }));
		assert.equal(png.image.transparent, true);
		assert.equal(jpg.image.transparent, false);
	});

	it('andere Dateitypen werden abgelehnt', async () => {
		assert.match((await readImage(form({ image: file(10, 'application/pdf') }))).error, /JPG oder PNG/);
	});

	it('zu grosse Dateien werden abgelehnt', async () => {
		assert.match((await readImage(form({ image: file(1_000_001, 'image/jpeg') }))).error, /zu gross/);
	});
});

describe('Farben', () => {
	it('findet den nächsten Farbnamen', () => {
		assert.equal(nearestColorName('#1a1a1c'), 'Schwarz');
		assert.equal(nearestColorName('#ffffff'), 'Weiss');
		assert.equal(nearestColorName('#cc2a2e'), 'Rot');
	});

	it('rechnet zwischen Hex-Code und RGB hin und her', () => {
		assert.deepEqual(hexToRgb('#ff8800'), [255, 136, 0]);
		assert.equal(rgbToHex(255, 136, 0), '#ff8800');
	});
});
