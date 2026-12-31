import { error, fail, redirect } from '@sveltejs/kit';
import { POSES, SLOTS, emptySlots } from '#lib/constants.js';
import db from '#lib/server/db.js';
import { setFlash } from '#lib/server/session.js';
import { wearOutfit } from '#lib/server/wearOutfit.js';

// Lädt alle Teile für die Karussells.
// - /builder?outfit=[id]  lädt zusätzlich ein bestehendes Outfit (Bearbeiten)
// - /builder?shuffle=1    würfelt sofort
// - /builder?item=[id]    startet mit diesem Teil und würfelt den Rest dazu
export async function load({ locals, url }) {
	const ownerId = locals.user.id;

	let outfit = null;
	const outfitId = url.searchParams.get('outfit');
	if (outfitId) {
		const found = await db.getOutfit(outfitId);
		if (!found || found.ownerId !== ownerId) {
			error(404, 'Dieses Outfit wurde nicht gefunden.');
		}
		// Nur die Felder weitergeben, die der Builder braucht
		outfit = { _id: found._id, name: found.name, slots: found.slots, pose: found.pose };
	}

	const items = await db.getItems(ownerId);

	// Das Start-Teil wird nur übernommen, wenn es in der eigenen Liste vorkommt –
	// eine fremde oder erfundene ID in der URL wird einfach ignoriert.
	const startItem = items.find((item) => item._id === url.searchParams.get('item'));

	return {
		items,
		outfit,
		outfitCount: await db.countOutfits(ownerId),
		startItemId: startItem ? startItem._id : null,
		autoShuffle: url.searchParams.has('shuffle') || Boolean(startItem)
	};
}

export const actions = {
	// Form Action: Outfit speichern (neu anlegen oder bestehendes ändern).
	// Der Button «Speichern und heute tragen» schickt zusätzlich then=wear mit.
	save: async ({ request, locals, cookies, url }) => {
		const ownerId = locals.user.id;
		const data = await request.formData();

		const name = (data.get('name')?.toString().trim() ?? '').slice(0, 40);
		const poseValue = data.get('pose')?.toString();
		const pose = POSES.some((p) => p.id === poseValue) ? poseValue : 'standard';

		// Auswahl pro Slot einlesen ('' wird zu null = Slot leer)
		const slots = emptySlots();
		for (const slot of SLOTS) {
			slots[slot] = data.get(slot)?.toString() || null;
		}
		const itemIds = SLOTS.map((slot) => slots[slot]).filter(Boolean);

		// --- Validierung ---
		if (!name) {
			return fail(400, { error: 'Gib deinem Outfit einen Namen.' });
		}
		if (itemIds.length === 0) {
			return fail(400, { error: 'Wähle mindestens ein Teil aus – oder tippe auf «Würfeln».' });
		}

		// Sicherheit: Jedes Teil muss dem User gehören und in den richtigen Slot passen.
		// (Die IDs kommen aus versteckten Formularfeldern – die könnte man manipulieren.)
		const items = await db.getItemsByIds(itemIds);
		for (const slot of SLOTS) {
			if (!slots[slot]) continue;
			const item = items.find((candidate) => candidate._id === slots[slot]);
			if (!item || item.ownerId !== ownerId || item.category !== slot) {
				return fail(400, {
					error: 'Ein gewähltes Teil gibt es nicht mehr. Bitte lade die Seite neu und wähle nochmals.'
				});
			}
		}

		// --- Bestehendes Outfit ändern ---
		const outfitId = url.searchParams.get('outfit');
		if (outfitId) {
			const existing = await db.getOutfit(outfitId);
			if (!existing || existing.ownerId !== ownerId) {
				error(404, 'Dieses Outfit wurde nicht gefunden.');
			}
			const updated = await db.updateOutfit(outfitId, ownerId, { name, slots, pose });
			if (!updated) {
				return fail(500, { error: 'Die Änderungen konnten nicht gespeichert werden. Bitte versuch es nochmals.' });
			}
			setFlash(cookies, url, `«${name}» wurde aktualisiert.`);
			redirect(303, '/outfits/' + outfitId);
		}

		// --- Neues Outfit anlegen ---
		const id = await db.createOutfit({ ownerId, name, slots, pose });
		if (!id) {
			return fail(500, { error: 'Das Outfit konnte nicht gespeichert werden. Bitte versuch es nochmals.' });
		}

		// «Speichern und heute tragen»: das neue Outfit gleich für heute eintragen.
		let worn = null;
		if (data.get('then') === 'wear') {
			const outfit = await db.getOutfit(id);
			if (outfit) worn = await wearOutfit(outfit, ownerId);
		}

		// Die Meldung sagt immer dazu, ob das Outfit als getragen zählt (im Test war das unklar).
		if (worn && !worn.error) {
			setFlash(cookies, url, `«${name}» ist gespeichert und für heute eingetragen. ${worn.note}`.trim());
		} else {
			setFlash(cookies, url, `«${name}» ist gespeichert, aber noch nicht als getragen eingetragen.`);
		}
		redirect(303, '/outfits/' + id);
	}
};
