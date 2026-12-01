import { recentlyWorn, usageRate } from '#lib/outfitLogic.js';
import { countByCategory, shelfWarmers, topWorn, usageHistory } from '#lib/stats.js';
import db from '#lib/server/db.js';

/** Nur die Felder eines Teils, die die Statistik anzeigt. */
function slim(item) {
	return {
		_id: item._id,
		name: item.name,
		imageId: item.imageId,
		transparent: item.transparent,
		wearCount: item.wearCount,
		lastWornAt: item.lastWornAt
	};
}

// Statistik: Alle Zahlen werden hier auf dem Server aus den Teilen berechnet
// (die Rechen-Funktionen stehen in src/lib/stats.js).
export async function load({ locals }) {
	const items = await db.getItems(locals.user.id);
	const warmers = shelfWarmers(items);
	const history = usageHistory(items);

	return {
		itemCount: items.length,
		totalWears: items.reduce((sum, item) => sum + item.wearCount, 0),
		neverWornCount: items.filter((item) => !item.lastWornAt).length,
		usageRate: usageRate(items),
		wornCount: recentlyWorn(items).length, // so viele Teile wurden in den letzten 30 Tagen getragen
		// Veränderung gegenüber dem ersten Messpunkt (vor rund 8 Wochen), in Prozentpunkten
		usageChange: history.length > 1 ? history.at(-1).rate - history[0].rate : null,
		history,
		top: topWorn(items).map(slim),
		warmerCount: warmers.length,
		warmers: warmers.slice(0, 6).map((item) => ({ ...slim(item), idleDays: item.idleDays })),
		categories: countByCategory(items)
	};
}
