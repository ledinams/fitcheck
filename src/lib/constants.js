// Zentrale Konstanten der App.
// Alles, was an mehreren Stellen gebraucht wird (Kategorien, Anlässe, Grenzwerte),
// steht hier – so gibt es nur EINE Quelle und keine Tippfehler in den Seiten.

// Kategorien = Slots der Puppe. Die Reihenfolge ist die Reihenfolge von oben nach unten.
// "optional: true" heisst: Dieser Slot darf in einem Outfit leer bleiben.
export const CATEGORIES = [
	{ id: 'kopf', label: 'Kopf', optional: true },
	{ id: 'oberteil', label: 'Oberteil', optional: false },
	{ id: 'jacke', label: 'Jacke', optional: true },
	{ id: 'hose', label: 'Hose', optional: false },
	{ id: 'schuhe', label: 'Schuhe', optional: false },
	{ id: 'accessoire', label: 'Accessoire', optional: true }
];

// Nur die IDs, z. B. für Schleifen: ['kopf', 'oberteil', ...]
export const SLOTS = CATEGORIES.map((category) => category.id);

export const OCCASIONS = ['Uni', 'Arbeit', 'Party', 'Sport', 'Date', 'Chillen'];
export const SEASONS = ['Frühling', 'Sommer', 'Herbst', 'Winter'];

// Posen der Puppe (Gag-Feature)
// "short" ist die kurze Beschriftung für die Knöpfe im Builder.
export const POSES = [
	{ id: 'standard', label: 'Standard', short: 'Standard' },
	{ id: 'hip', label: 'Hand an der Hüfte', short: 'Hüfte' },
	{ id: 'walk', label: 'Walk', short: 'Walk' }
];

// Ab so vielen Tagen ohne Tragen gilt ein Teil als «vergessen» (Gespenst-Badge).
export const FORGOTTEN_DAYS = 30;

// Obergrenze für das Gewicht im Randomizer (siehe outfitLogic.js).
export const MAX_WEIGHT_DAYS = 60;

// Ein Battle endet nach 10 Stimmen oder nach 48 Stunden.
export const BATTLE_MAX_VOTES = 10;
export const BATTLE_HOURS = 48;

// Bild-Upload: erlaubte Formate und maximale Grösse (das Bild wird vorher im Browser verkleinert).
export const IMAGE_TYPES = ['image/jpeg', 'image/png'];
export const MAX_IMAGE_BYTES = 1_000_000;

/** Liefert die ganze Kategorie (ID, Label ...) zu einer ID. */
export function getCategory(id) {
	return CATEGORIES.find((category) => category.id === id);
}

/** Leeres Outfit: jeder Slot ist null. */
export function emptySlots() {
	return { kopf: null, oberteil: null, jacke: null, hose: null, schuhe: null, accessoire: null };
}
