// Namensvorschläge für neue Teile, z. B. «Hose schwarz». Reine Funktion ohne Datenbank und
// Browser (wie outfitLogic.js), darum einfach zu testen. Gebraucht beim Erfassen mehrerer Teile.
import { getCategory } from './constants.js';

/**
 * Schlägt einen Namen aus Kategorie und Farbe vor.
 * Gibt es den Namen schon, kommt eine Nummer dazu: «Hose schwarz 2».
 * @param {string} categoryId   z. B. 'hose'
 * @param {string} colorName    z. B. 'Schwarz'
 * @param {string[]} takenNames Namen, die schon vergeben sind
 */
export function suggestName(categoryId, colorName, takenNames = []) {
	// «Kopf grau» klingt seltsam, darum heisst diese Kategorie im Namen «Kopfbedeckung»
	const word = categoryId === 'kopf' ? 'Kopfbedeckung' : getCategory(categoryId)?.label;
	if (!word) return ''; // ohne Kategorie kein Vorschlag

	const base = `${word} ${colorName.toLowerCase()}`.trim();
	let name = base;
	for (let number = 2; takenNames.includes(name); number++) {
		name = `${base} ${number}`;
	}
	return name;
}
