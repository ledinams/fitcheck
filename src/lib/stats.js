// Auswertungen für die Statistik-Seite – reine Funktionen (wie outfitLogic.js):
// Teile hinein, Zahlen heraus. Keine Datenbank, kein Browser.
import { CATEGORIES, FORGOTTEN_DAYS } from './constants.js';
import { daysSince } from './dates.js';
import { isForgotten } from './outfitLogic.js';

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

/** Die meistgetragenen Teile (nur Teile, die mindestens einmal getragen wurden). */
export function topWorn(items, limit = 5) {
	return items
		.filter((item) => item.wearCount > 0)
		.sort((a, b) => b.wearCount - a.wearCount)
		.slice(0, limit);
}

/**
 * «Schrankhüter»: Teile, die seit über 30 Tagen nicht getragen wurden (oder noch nie
 * und seit über 30 Tagen im Schrank hängen). Jedes Teil bekommt "idleDays" = Tage ohne Tragen.
 * Sortiert nach der längsten Pause.
 */
export function shelfWarmers(items, now = new Date()) {
	return items
		.filter((item) => isForgotten(item, now))
		.map((item) => ({ ...item, idleDays: daysSince(item.lastWornAt ?? item.createdAt, now) }))
		.sort((a, b) => b.idleDays - a.idleDays);
}

/**
 * Nutzungsquote an einem bestimmten Stichtag:
 * Wie viel Prozent der Teile, die es damals schon gab, wurden in den 30 Tagen davor getragen?
 * Gibt null zurück, wenn es an dem Tag noch kein Teil gab.
 */
export function usageRateAt(items, date) {
	const owned = items.filter((item) => new Date(item.createdAt) <= date);
	if (owned.length === 0) return null;

	const worn = owned.filter((item) =>
		(item.wornDates ?? []).some(
			(wornDate) => new Date(wornDate) <= date && daysSince(wornDate, date) <= FORGOTTEN_DAYS
		)
	);
	return Math.round((worn.length / owned.length) * 100);
}

/**
 * Nutzungsquote im Zeitverlauf: ein Messpunkt pro Woche (älteste zuerst).
 * Wochen, in denen es noch gar kein Teil gab, werden weggelassen.
 */
export function usageHistory(items, weeks = 8, now = new Date()) {
	const points = [];
	for (let weeksAgo = weeks - 1; weeksAgo >= 0; weeksAgo--) {
		const date = new Date(now.getTime() - weeksAgo * WEEK_MS);
		const rate = usageRateAt(items, date);
		if (rate !== null) points.push({ date, rate });
	}
	return points;
}

/** Anzahl Teile pro Kategorie, grösste zuerst. */
export function countByCategory(items) {
	return CATEGORIES.map((category) => ({
		id: category.id,
		label: category.label,
		emoji: category.emoji,
		count: items.filter((item) => item.category === category.id).length
	})).sort((a, b) => b.count - a.count);
}
