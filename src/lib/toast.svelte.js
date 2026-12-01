// Globaler Toast-Store (kleine Meldungen am unteren Bildschirmrand).
// Die Datei endet auf ".svelte.js", damit hier Runes wie $state erlaubt sind.
// Jede Komponente kann showToast() aufrufen; Toast.svelte zeigt die Liste an.

let nextId = 1;

// $state macht das Array reaktiv: Sobald etwas hinzukommt oder verschwindet,
// aktualisiert sich die Anzeige von selbst.
export const toasts = $state([]);

/**
 * Zeigt eine Meldung an.
 * @param {string} text      Text der Meldung
 * @param {'success'|'error'|'info'} type  bestimmt Farbe und Icon
 * @param {number} duration  Anzeigedauer in Millisekunden
 */
export function showToast(text, type = 'success', duration = 4500) {
	const id = nextId++;
	toasts.push({ id, text, type });
	setTimeout(() => removeToast(id), duration);
}

/** Entfernt eine Meldung wieder (automatisch nach Ablauf oder per Klick auf ×). */
export function removeToast(id) {
	const index = toasts.findIndex((toast) => toast.id === id);
	if (index !== -1) toasts.splice(index, 1);
}
