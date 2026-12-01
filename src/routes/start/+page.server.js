import { fail, redirect } from '@sveltejs/kit';
import db from '#lib/server/db.js';
import { USER_COOKIE, setFlash, userCookieOptions } from '#lib/server/session.js';

// Wer schon ein Profil hat, braucht die Start-Seite nicht.
export function load({ locals }) {
	if (locals.user) redirect(303, '/');
}

export const actions = {
	// «Wie heisst du?» – Profil light ohne Passwort.
	// Gibt es den Nickname schon, wird dieses Profil geöffnet. Sonst wird ein neues angelegt.
	login: async ({ request, cookies, url }) => {
		const data = await request.formData();
		const nickname = data.get('nickname')?.toString().trim() ?? '';
		const values = { nickname }; // damit das Formular die Eingabe bei einem Fehler behält

		// Validierung (immer auf dem Server – dem Browser darf man nie vertrauen)
		if (nickname.length < 2 || nickname.length > 20) {
			return fail(400, { error: 'Dein Nickname braucht 2 bis 20 Zeichen.', values });
		}
		if (!/^[\p{L}\p{N} _.-]+$/u.test(nickname)) {
			return fail(400, {
				error: 'Bitte nur Buchstaben, Zahlen, Leerzeichen, Punkt, Binde- und Unterstrich verwenden.',
				values
			});
		}

		let user = await db.getUserByNickname(nickname);
		let isNew = false;

		if (!user) {
			const id = await db.createUser(nickname);
			if (!id) {
				return fail(500, {
					error: 'Dein Profil konnte nicht gespeichert werden. Bitte versuch es nochmals.',
					values
				});
			}
			user = { _id: id, nickname };
			isNew = true;
		}

		// Die userId kommt in ein httpOnly-Cookie (1 Jahr gültig). hooks.server.js liest es bei jedem Request.
		cookies.set(USER_COOKIE, user._id, userCookieOptions(url));

		setFlash(
			cookies,
			url,
			isNew ? `Willkommen bei FitCheck, ${user.nickname}! 👋` : `Schön, dass du wieder da bist, ${user.nickname}!`
		);
		redirect(303, '/');
	},

	// «Profil wechseln»: Cookie löschen und zurück zur Start-Seite.
	logout: async ({ cookies }) => {
		cookies.delete(USER_COOKIE, { path: '/' });
		redirect(303, '/start');
	}
};
