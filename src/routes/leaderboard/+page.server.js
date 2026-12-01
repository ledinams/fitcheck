import db from '#lib/server/db.js';

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

// Rangliste «Härtester Fit der Woche»:
// 1. Kriterium: Battle-Siege der letzten 7 Tage
// 2. Kriterium (bei Gleichstand): Durchschnittsbewertung, dann Anzahl Bewertungen
export async function load({ locals }) {
	const outfits = await db.getPublicOutfits();
	const ratings = await db.getRatingSummary(
		outfits.map((outfit) => outfit._id),
		locals.user.id
	);

	// Siege zählen: nur beendete Battles der letzten Woche mit klarem Gewinner
	const weekAgo = Date.now() - WEEK_MS;
	const wins = {};
	for (const battle of await db.getBattles()) {
		const closedAt = battle.closedAt ? new Date(battle.closedAt).getTime() : 0;
		if (battle.status !== 'closed' || closedAt < weekAgo) continue;
		if (battle.winner === 'A') wins[battle.outfitAId] = (wins[battle.outfitAId] ?? 0) + 1;
		if (battle.winner === 'B') wins[battle.outfitBId] = (wins[battle.outfitBId] ?? 0) + 1;
	}

	const ranking = outfits
		.map((outfit) => ({
			_id: outfit._id,
			name: outfit.name,
			pose: outfit.pose,
			items: outfit.items,
			ownerName: outfit.ownerName,
			isMine: outfit.ownerId === locals.user.id,
			wins: wins[outfit._id] ?? 0,
			rating: ratings[outfit._id]
		}))
		// Nur Outfits, die schon etwas «geleistet» haben (Sieg oder Bewertung)
		.filter((entry) => entry.wins > 0 || entry.rating.count > 0)
		.sort(
			(a, b) =>
				b.wins - a.wins || b.rating.average - a.rating.average || b.rating.count - a.rating.count
		)
		.slice(0, 10);

	return { ranking };
}
