import { redirect } from '@sveltejs/kit';
import db from '#lib/server/db.js';
import { USER_COOKIE } from '#lib/server/session.js';

/**
 * handle() läuft auf dem Server bei JEDEM Request, bevor eine Seite geladen wird.
 * Hier lesen wir das Cookie und merken uns den User in event.locals.user.
 * Alle load()-Funktionen und Actions können danach einfach locals.user verwenden.
 */
export async function handle({ event, resolve }) {
	const path = event.url.pathname;
	event.locals.user = null;

	// Bilder (/api/...) brauchen keinen User – das spart eine DB-Abfrage pro Bild.
	if (path.startsWith('/api/')) {
		return resolve(event);
	}

	await db.keepDemoDataFresh(); // höchstens einmal pro Stunde eine kurze Abfrage

	const userId = event.cookies.get(USER_COOKIE);
	if (userId) {
		const user = await db.getUser(userId);
		if (user) {
			event.locals.user = { id: user._id, nickname: user.nickname };
		}
	}

	// Ohne Profil geht es immer zuerst auf die Startseite «Wie heisst du?».
	if (!event.locals.user && path !== '/start') {
		redirect(303, '/start');
	}

	return resolve(event);
}
