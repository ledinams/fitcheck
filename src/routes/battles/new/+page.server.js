import { fail, redirect } from '@sveltejs/kit';
import db from '#lib/server/db.js';
import { setFlash } from '#lib/server/session.js';

/** Nur die Felder, die die Auswahl-Karten brauchen. */
function slim(outfit) {
	return { _id: outfit._id, name: outfit.name, pose: outfit.pose, items: outfit.items, ownerName: outfit.ownerName };
}

// Lädt die eigenen öffentlichen Outfits und mögliche Gegner (öffentliche Outfits anderer User).
export async function load({ locals, url }) {
	const userId = locals.user.id;
	const publicOutfits = await db.getPublicOutfits();

	return {
		mine: publicOutfits.filter((outfit) => outfit.ownerId === userId).map(slim),
		opponents: publicOutfits.filter((outfit) => outfit.ownerId !== userId).map(slim),
		// Vorauswahl, wenn man von der Outfit-Seite kommt: /battles/new?outfit=[id]
		preselected: url.searchParams.get('outfit') ?? ''
	};
}

export const actions = {
	// Form Action: Battle starten
	create: async ({ request, locals, cookies, url }) => {
		const userId = locals.user.id;
		const data = await request.formData();
		const outfitAId = data.get('outfitA')?.toString() ?? '';
		let outfitBId = data.get('outfitB')?.toString() ?? '';
		const values = { outfitA: outfitAId, outfitB: outfitBId }; // Auswahl bleibt bei einem Fehler erhalten

		// --- Eigenes Outfit prüfen: muss mir gehören und öffentlich sein ---
		const outfitA = await db.getOutfit(outfitAId);
		if (!outfitA || outfitA.ownerId !== userId || !outfitA.isPublic) {
			return fail(400, { error: 'Wähle eines deiner öffentlichen Outfits aus.', values });
		}

		// --- Gegner: gewählt oder «Zufälliger Gegner» ---
		const candidates = (await db.getPublicOutfits()).filter((outfit) => outfit.ownerId !== userId);
		if (data.get('random') === '1') {
			if (candidates.length === 0) {
				return fail(400, { error: 'Es gibt noch keine Outfits von anderen im Feed.', values });
			}
			outfitBId = candidates[Math.floor(Math.random() * candidates.length)]._id;
		}

		// Der Gegner muss ein öffentliches Outfit eines ANDEREN Users sein.
		const outfitB = candidates.find((outfit) => outfit._id === outfitBId);
		if (!outfitB) {
			return fail(400, { error: 'Wähle ein Gegner-Outfit aus – oder tippe auf «Zufälliger Gegner».', values });
		}

		// Kein zweites Battle zwischen denselben zwei Outfits, solange eines läuft.
		const existing = await db.findOpenBattle(outfitA._id, outfitB._id);
		if (existing) {
			setFlash(cookies, url, 'Dieses Battle läuft schon – hier ist der aktuelle Stand.', 'info');
			redirect(303, '/battles/' + existing._id);
		}

		const id = await db.createBattle({
			outfitAId: outfitA._id,
			outfitBId: outfitB._id,
			userAId: userId,
			userBId: outfitB.ownerId
		});
		if (!id) {
			return fail(500, { error: 'Das Battle konnte nicht gestartet werden. Bitte versuch es nochmals.', values });
		}

		setFlash(cookies, url, `Battle gestartet: «${outfitA.name}» vs. «${outfitB.name}» ⚡ Jetzt stimmt die Community ab.`);
		redirect(303, '/battles/' + id);
	}
};
