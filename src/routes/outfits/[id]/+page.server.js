import { error, fail, redirect } from '@sveltejs/kit';
import { dayKey } from '#lib/dates.js';
import db from '#lib/server/db.js';
import { setFlash } from '#lib/server/session.js';
import { wearOutfit } from '#lib/server/wearOutfit.js';

// Outfit laden – nur wenn es dem eingeloggten User gehört (sonst 404).
async function loadOwnOutfit(id, user) {
	const outfit = await db.getOutfit(id);
	if (!outfit || outfit.ownerId !== user.id) {
		error(404, 'Dieses Outfit wurde nicht gefunden.');
	}
	return outfit;
}

export async function load({ params, locals }) {
	const outfit = await loadOwnOutfit(params.id, locals.user);
	const ratings = await db.getRatingSummary([outfit._id], locals.user.id);

	return {
		outfit,
		rating: ratings[outfit._id], // { average, count } – nur bei öffentlichen Outfits interessant
		wornToday: outfit.wornDates.some((date) => dayKey(date) === dayKey())
	};
}

export const actions = {
	// «Heute getragen»: Tragezähler und «zuletzt getragen» aller Teile aktualisieren.
	wear: async ({ params, locals }) => {
		const outfit = await loadOwnOutfit(params.id, locals.user);
		const result = await wearOutfit(outfit, locals.user.id);
		if (result.error) {
			return fail(result.status, { error: result.error });
		}
		const pieces = `${result.count} ${result.count === 1 ? 'Teil' : 'Teile'}`;
		return { success: true, message: `Nice! ${pieces} aktualisiert. ${result.note}`.trim() };
	},

	// «Öffentlich teilen» an/aus: Öffentliche Outfits erscheinen im Feed.
	togglePublic: async ({ params, locals }) => {
		const outfit = await loadOwnOutfit(params.id, locals.user);
		const makePublic = !outfit.isPublic;

		// Ein Outfit in einem laufenden Battle muss sichtbar bleiben.
		if (!makePublic && (await db.countOpenBattlesForOutfit(outfit._id)) > 0) {
			return fail(400, {
				error: 'Dieses Outfit steckt in einem offenen Battle und bleibt bis zum Ende öffentlich.'
			});
		}

		const updated = await db.updateOutfit(outfit._id, locals.user.id, { isPublic: makePublic });
		if (!updated) {
			return fail(500, { error: 'Das konnte nicht gespeichert werden. Bitte versuch es nochmals.' });
		}

		return {
			success: true,
			message: makePublic
				? 'Dein Outfit ist jetzt im Feed sichtbar und kann bewertet werden.'
				: 'Dein Outfit ist wieder privat.'
		};
	},

	// Outfit löschen (nach Bestätigung im Dialog)
	delete: async ({ params, locals, cookies, url }) => {
		const outfit = await loadOwnOutfit(params.id, locals.user);

		const deleted = await db.deleteOutfit(outfit._id, locals.user.id);
		if (!deleted) {
			return fail(500, { error: 'Das Outfit konnte nicht gelöscht werden. Bitte versuch es nochmals.' });
		}

		setFlash(cookies, url, `«${outfit.name}» wurde gelöscht.`);
		redirect(303, '/outfits');
	}
};
