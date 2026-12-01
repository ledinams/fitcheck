import { isForgotten, usageRate } from '#lib/outfitLogic.js';
import db from '#lib/server/db.js';

// Dashboard: Kennzahlen zum eigenen Schrank berechnen.
// Die Zahlen werden auf dem Server ausgerechnet – der Browser bekommt nur das Ergebnis.
export async function load({ locals }) {
	const ownerId = locals.user.id;
	const items = await db.getItems(ownerId);

	// Vergessene Teile: am längsten nicht getragen zuerst (nie getragen = ganz vorne)
	const forgotten = items
		.filter((item) => isForgotten(item))
		.sort((a, b) => (a.lastWornAt?.getTime() ?? 0) - (b.lastWornAt?.getTime() ?? 0));

	return {
		stats: {
			itemCount: items.length,
			outfitCount: await db.countOutfits(ownerId),
			forgottenCount: forgotten.length,
			usageRate: usageRate(items) // Anteil Teile, die in den letzten 30 Tagen getragen wurden
		},
		forgotten: forgotten.slice(0, 5) // die ersten fünf als Vorschau
	};
}
