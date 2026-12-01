import { error, fail, redirect } from '@sveltejs/kit';
import db from '#lib/server/db.js';
import { setFlash } from '#lib/server/session.js';

// Lädt ein Teil und prüft, ob es dem eingeloggten User gehört.
// Fremde oder nicht vorhandene Teile ergeben einen 404-Fehler (+error.svelte).
async function loadOwnItem(id, user) {
	const item = await db.getItem(id);
	if (!item || item.ownerId !== user.id) {
		error(404, 'Dieses Teil wurde nicht gefunden.');
	}
	return item;
}

export async function load({ params, locals }) {
	const item = await loadOwnItem(params.id, locals.user);
	return {
		item,
		// in welchen Outfits steckt das Teil? (Liste mit Links auf der Detailseite)
		outfits: await db.getOutfitsWithItem(locals.user.id, item._id)
	};
}

export const actions = {
	// Teil löschen (nach Bestätigung im Dialog)
	delete: async ({ params, locals, cookies, url }) => {
		// Besitzer-Prüfung auf dem Server – unabhängig davon, was der Browser schickt
		const item = await loadOwnItem(params.id, locals.user);

		const deleted = await db.deleteItem(item._id, locals.user.id);
		if (!deleted) {
			return fail(500, { error: 'Das Teil konnte nicht gelöscht werden. Bitte versuch es nochmals.' });
		}

		setFlash(cookies, url, `«${item.name}» wurde gelöscht.`);
		redirect(303, '/closet');
	}
};
