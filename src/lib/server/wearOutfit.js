// «Heute getragen» an EINER Stelle: Die Outfit-Seite und der Builder («Speichern und heute tragen»)
// brauchen genau dieselbe Logik.
import { SLOTS } from '#lib/constants.js';
import { dayKey, daysSince } from '#lib/dates.js';
import db from '#lib/server/db.js';

/**
 * Trägt ein Outfit für heute ein: Tragezähler und «zuletzt getragen» aller Teile aktualisieren.
 *
 * @param {object} outfit   Outfit inklusive "items" (aus db.getOutfit)
 * @param {string} ownerId  ID des eingeloggten Users. Die aufrufende Seite hat schon geprüft,
 *                          dass ihm das Outfit gehört.
 * @returns {Promise<{ count: number, note: string } | { status: number, error: string }>}
 *          count = Anzahl aktualisierter Teile, note = ein Satz zum Teil mit der längsten Pause (oder '')
 */
export async function wearOutfit(outfit, ownerId) {
	// Regel: pro Tag und Outfit nur einmal (Vergleich über den Kalendertag in Schweizer Zeit)
	const today = dayKey();
	if (outfit.wornDates.some((date) => dayKey(date) === today)) {
		return { status: 400, error: 'Dieses Outfit hast du heute schon eingetragen.' };
	}

	const items = SLOTS.map((slot) => outfit.items[slot]).filter(Boolean);
	if (items.length === 0) {
		return { status: 400, error: 'Dieses Outfit hat keine Teile mehr. Bearbeite es zuerst.' };
	}

	// VOR dem Speichern merken: Welches Teil war am längsten nicht draussen? (für die Meldung)
	let comeback = null;
	let comebackDays = 0;
	for (const item of items) {
		const days = daysSince(item.lastWornAt);
		if (days !== null && days > comebackDays) {
			comeback = item;
			comebackDays = days;
		}
	}
	const firstTimer = items.find((item) => !item.lastWornAt);

	// Speichern: zuerst die Teile, dann das Datum im Outfit
	const now = new Date();
	const count = await db.markItemsWorn(
		ownerId,
		items.map((item) => item._id),
		now
	);
	const saved = await db.addWornDate(outfit._id, ownerId, now);
	if (count === 0 || !saved) {
		return { status: 500, error: 'Das konnte nicht gespeichert werden. Bitte versuch es nochmals.' };
	}

	// Feedback mit Persönlichkeit, z. B. ««Jeansjacke» war 47 Tage nicht mehr draussen.»
	let note = '';
	if (comeback && comebackDays >= 7) {
		note = `«${comeback.name}» war ${comebackDays} Tage nicht mehr draussen.`;
	} else if (firstTimer) {
		note = `«${firstTimer.name}» trägst du zum ersten Mal.`;
	}
	return { count, note };
}
