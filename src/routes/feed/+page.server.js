import { fail } from '@sveltejs/kit';
import { timeAgoLabel } from '#lib/dates.js';
import db from '#lib/server/db.js';

// Feed: alle öffentlichen Outfits aller User, jeweils mit Durchschnittsbewertung
// und der eigenen Bewertung des eingeloggten Users.
export async function load({ locals }) {
	const userId = locals.user.id;
	const outfits = await db.getPublicOutfits();
	const ratings = await db.getRatingSummary(
		outfits.map((outfit) => outfit._id),
		userId
	);

	return {
		// Nur die Felder an den Browser schicken, die der Feed wirklich braucht
		feed: outfits.map((outfit) => ({
			_id: outfit._id,
			name: outfit.name,
			pose: outfit.pose,
			items: outfit.items,
			ownerName: outfit.ownerName,
			sharedLabel: timeAgoLabel(outfit.createdAt), // z. B. «vor 2 Std.»
			isMine: outfit.ownerId === userId, // eigene Outfits darf man nicht bewerten
			rating: ratings[outfit._id] // { average, count, mine }
		}))
	};
}

export const actions = {
	// Form Action: Outfit mit 1 bis 5 Flammen bewerten (oder die eigene Bewertung ändern)
	rate: async ({ request, locals }) => {
		const data = await request.formData();
		const outfitId = data.get('outfitId')?.toString() ?? '';
		const score = Number(data.get('score'));

		// --- Validierung ---
		if (!Number.isInteger(score) || score < 1 || score > 5) {
			return fail(400, { error: 'Bitte vergib 1 bis 5 Flammen.' });
		}

		const outfit = await db.getOutfit(outfitId);
		if (!outfit || !outfit.isPublic) {
			return fail(404, { error: 'Dieses Outfit ist nicht mehr im Feed.' });
		}
		// Regel: Eigene Outfits sind nicht bewertbar (auf dem Server geprüft, nicht nur im UI)
		if (outfit.ownerId === locals.user.id) {
			return fail(400, { error: 'Dein eigenes Outfit kannst du nicht bewerten.' });
		}

		const saved = await db.rateOutfit(outfitId, locals.user.id, score);
		if (!saved) {
			return fail(500, { error: 'Deine Bewertung konnte nicht gespeichert werden. Bitte versuch es nochmals.' });
		}

		return { success: true, message: `Bewertung gespeichert: ${score} von 5 Flammen für «${outfit.name}».` };
	}
};
