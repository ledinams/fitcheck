import { fail, redirect } from '@sveltejs/kit';
import { SLOTS } from '#lib/constants.js';
import db from '#lib/server/db.js';
import { readImage, readItemFields } from '#lib/server/itemForm.js';
import { setFlash } from '#lib/server/session.js';

// Optional kann die Kategorie schon in der URL stehen: /closet/new?category=jacke
// (so kommt man vom Builder, wenn in einem Slot noch kein Teil vorhanden ist).
export function load({ url }) {
	const category = url.searchParams.get('category');
	return { category: SLOTS.includes(category) ? category : '' };
}

export const actions = {
	// Form Action: neues Teil mit Foto speichern
	create: async ({ request, locals, cookies, url }) => {
		const data = await request.formData();

		// 1. Eingaben lesen und prüfen. Bei einem Fehler gehen die Eingaben (values) zurück
		//    ans Formular, damit nichts nochmals getippt werden muss.
		const { values, error } = readItemFields(data);
		if (error) return fail(400, { error, values });

		const { image, error: imageError } = await readImage(data);
		if (imageError) return fail(400, { error: imageError, values });
		if (!image) return fail(400, { error: 'Bitte füge ein Foto hinzu.', values });

		// 2. Zuerst das Bild speichern (eigene Collection "images") ...
		const ownerId = locals.user.id;
		const imageId = await db.createImage(ownerId, image.contentType, image.bytes);
		if (!imageId) {
			return fail(500, { error: 'Das Foto konnte nicht gespeichert werden. Bitte versuch es nochmals.', values });
		}

		// 3. ... dann das Teil, das nur die imageId kennt.
		const id = await db.createItem({ ownerId, ...values, imageId, transparent: image.transparent });
		if (!id) {
			await db.deleteImage(imageId, ownerId); // aufräumen: Bild ohne Teil wäre Datenmüll
			return fail(500, { error: 'Das Teil konnte nicht gespeichert werden. Bitte versuch es nochmals.', values });
		}

		// 4a. «Speichern & nächstes Teil»: auf der Seite bleiben, Toast zeigen (message)
		if (data.get('then') === 'more') {
			return { success: true, message: `«${values.name}» ist gespeichert. Weiter mit dem nächsten Teil.` };
		}

		// 4b. Normal speichern: zurück in den Schrank, Meldung als Flash-Toast
		setFlash(cookies, url, `«${values.name}» hängt jetzt in deinem Schrank.`);
		redirect(303, '/closet');
	}
};
