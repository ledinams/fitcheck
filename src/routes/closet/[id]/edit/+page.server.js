import { error, fail, redirect } from '@sveltejs/kit';
import db from '#lib/server/db.js';
import { readImage, readItemFields } from '#lib/server/itemForm.js';
import { setFlash } from '#lib/server/session.js';

// Teil laden – nur wenn es dem eingeloggten User gehört (sonst 404).
async function loadOwnItem(id, user) {
	const item = await db.getItem(id);
	if (!item || item.ownerId !== user.id) {
		error(404, 'Dieses Teil wurde nicht gefunden.');
	}
	return item;
}

export async function load({ params, locals }) {
	return { item: await loadOwnItem(params.id, locals.user) };
}

export const actions = {
	// Form Action: Änderungen speichern (inkl. optional neuem Foto)
	update: async ({ params, request, locals, cookies, url }) => {
		const ownerId = locals.user.id;
		const item = await loadOwnItem(params.id, locals.user); // Besitzer-Prüfung
		const data = await request.formData();

		const { values, error: fieldError } = readItemFields(data);
		if (fieldError) return fail(400, { error: fieldError, values });

		const { image, error: imageError } = await readImage(data);
		if (imageError) return fail(400, { error: imageError, values });

		const changes = { ...values };

		// Neues Foto? Dann neues Bild speichern und die imageId austauschen.
		if (image) {
			const imageId = await db.createImage(ownerId, image.contentType, image.bytes);
			if (!imageId) {
				return fail(500, { error: 'Das neue Foto konnte nicht gespeichert werden.', values });
			}
			changes.imageId = imageId;
			changes.transparent = image.transparent;
		}

		const updated = await db.updateItem(item._id, ownerId, changes);
		if (!updated) {
			if (image) await db.deleteImage(changes.imageId, ownerId); // neues Bild wieder entfernen
			return fail(500, { error: 'Die Änderungen konnten nicht gespeichert werden.', values });
		}

		// Aufräumen: Das alte Bild wird nicht mehr gebraucht.
		if (image) await db.deleteImage(item.imageId, ownerId);

		// Kategorie geändert (z. B. Oberteil -> Jacke)? Dann passt das Teil nicht mehr in den
		// alten Slot der gespeicherten Outfits und wird dort entfernt.
		if (values.category !== item.category) {
			await db.removeItemFromSlot(item._id, ownerId, item.category);
		}

		setFlash(cookies, url, `«${values.name}» wurde aktualisiert.`);
		redirect(303, '/closet/' + item._id);
	}
};
