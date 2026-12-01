import { formatDay } from '#lib/dates.js';
import { isForgotten, usageRate } from '#lib/outfitLogic.js';
import db from '#lib/server/db.js';

// Dashboard: Kennzahlen zum eigenen Schrank berechnen.
// Die Zahlen werden auf dem Server ausgerechnet – der Browser bekommt nur das Ergebnis.
export async function load({ locals }) {
	const ownerId = locals.user.id;
	const items = await db.getItems(ownerId);
	const outfits = await db.getOutfits(ownerId); // neueste zuerst

	// Vergessene Teile: am längsten nicht getragen zuerst (nie getragen = ganz vorne)
	const forgotten = items
		.filter((item) => isForgotten(item))
		.sort((a, b) => (a.lastWornAt?.getTime() ?? 0) - (b.lastWornAt?.getTime() ?? 0));

	// Die Puppe auf der Startseite trägt das zuletzt gespeicherte Outfit (falls es eines gibt).
	const latest = outfits[0];

	return {
		today: formatDay(), // z. B. «Sonntag, 22. November»
		stats: {
			itemCount: items.length,
			outfitCount: outfits.length,
			forgottenCount: forgotten.length,
			usageRate: usageRate(items) // Anteil Teile, die in den letzten 30 Tagen getragen wurden
		},
		forgotten: forgotten.slice(0, 4), // die ersten vier als Vorschau
		latestOutfit: latest ? { pose: latest.pose, items: latest.items } : null
	};
}
