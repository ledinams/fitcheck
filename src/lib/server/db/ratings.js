// DB-Funktionen für die Collection "ratings" (Bewertungen im Feed)
// Dokument: { _id, outfitId, userId, score (1 bis 5), createdAt, updatedAt }
import { db } from './client.js';

/**
 * Bewertung speichern. Pro User und Outfit gibt es nur EINE Bewertung:
 * "upsert" = update, falls es schon eine gibt, sonst insert. So kann man
 * seine Bewertung später ändern, ohne dass Duplikate entstehen.
 */
export async function rateOutfit(outfitId, userId, score) {
	try {
		const now = new Date();
		await db
			.collection('ratings')
			.updateOne(
				{ outfitId, userId },
				{ $set: { score, updatedAt: now }, $setOnInsert: { createdAt: now } },
				{ upsert: true }
			);
		return true;
	} catch (error) {
		console.log(error.message);
	}
	return false;
}

/**
 * Bewertungen für mehrere Outfits zusammenfassen.
 * Ergebnis zum Nachschlagen: { outfitId: { average, count, mine } }
 * - average: Durchschnitt (0, wenn noch niemand bewertet hat)
 * - count:   Anzahl Bewertungen
 * - mine:    eigene Bewertung des eingeloggten Users (0 = noch keine)
 */
export async function getRatingSummary(outfitIds, userId) {
	const summary = {};
	outfitIds.forEach((id) => (summary[id] = { average: 0, count: 0, mine: 0 }));

	try {
		const ratings = await db
			.collection('ratings')
			.find({ outfitId: { $in: outfitIds } })
			.toArray();

		const sums = {};
		for (const rating of ratings) {
			const entry = summary[rating.outfitId];
			sums[rating.outfitId] = (sums[rating.outfitId] ?? 0) + rating.score;
			entry.count += 1;
			if (rating.userId === userId) entry.mine = rating.score;
		}
		for (const id of outfitIds) {
			if (summary[id].count > 0) summary[id].average = sums[id] / summary[id].count;
		}
	} catch (error) {
		console.log(error.message);
	}
	return summary;
}
