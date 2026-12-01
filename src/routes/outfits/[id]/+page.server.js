import { error, fail, redirect } from '@sveltejs/kit';
import { SLOTS } from '#lib/constants.js';
import { dayKey, daysSince } from '#lib/dates.js';
import db from '#lib/server/db.js';
import { setFlash } from '#lib/server/session.js';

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
	// «✅ Heute getragen»: Tragezähler und «zuletzt getragen» aller Teile aktualisieren.
	wear: async ({ params, locals }) => {
		const ownerId = locals.user.id;
		const outfit = await loadOwnOutfit(params.id, locals.user);

		// Regel: pro Tag und Outfit nur einmal (Vergleich über den Kalendertag in Schweizer Zeit)
		const today = dayKey();
		if (outfit.wornDates.some((date) => dayKey(date) === today)) {
			return fail(400, { error: 'Dieses Outfit hast du heute schon eingetragen.' });
		}

		const items = SLOTS.map((slot) => outfit.items[slot]).filter(Boolean);
		if (items.length === 0) {
			return fail(400, { error: 'Dieses Outfit hat keine Teile mehr. Bearbeite es zuerst.' });
		}

		// VOR dem Speichern merken: Welches Teil war am längsten nicht draussen? (für die Meldung)
		let comeback = null;
		let comebackDays = 0;
		for (const item of items) {
			const days = daysSince(item.lastWornAt);
			if (days !== null && days > comebackDays) {
				comeback = item;
				comebackDays = days;
			}
		}
		const firstTimer = items.find((item) => !item.lastWornAt);

		// Speichern: zuerst die Teile, dann das Datum im Outfit
		const now = new Date();
		const count = await db.markItemsWorn(
			ownerId,
			items.map((item) => item._id),
			now
		);
		const saved = await db.addWornDate(outfit._id, ownerId, now);
		if (count === 0 || !saved) {
			return fail(500, { error: 'Das konnte nicht gespeichert werden. Bitte versuch es nochmals.' });
		}

		// Feedback mit Persönlichkeit – z. B. «Nice! 4 Teile aktualisiert. «Jeansjacke» war 47 Tage nicht mehr draussen 🔥»
		let message = `Nice! ${count} ${count === 1 ? 'Teil' : 'Teile'} aktualisiert.`;
		if (comeback && comebackDays >= 7) {
			message += ` «${comeback.name}» war ${comebackDays} Tage nicht mehr draussen 🔥`;
		} else if (firstTimer) {
			message += ` «${firstTimer.name}» trägst du zum ersten Mal ✨`;
		}
		return { success: true, message };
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
				? 'Dein Outfit ist jetzt im Feed sichtbar und kann bewertet werden. 🔥'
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
