// «Profil light»: Wer ich bin, steht in einem Cookie – ohne Passwort.
// Für den Prototyp reicht diese einfache Identität. Ein echtes Login mit Passwort
// wäre eine spätere Erweiterung (Phase 3).

export const USER_COOKIE = 'fitcheck_user'; // enthält die userId
const FLASH_COOKIE = 'fitcheck_flash'; // enthält eine einmalige Meldung

const ONE_YEAR = 60 * 60 * 24 * 365; // in Sekunden

/**
 * Einstellungen für das User-Cookie.
 * - httpOnly: JavaScript im Browser kann das Cookie nicht lesen (Schutz vor Diebstahl)
 * - sameSite 'lax': das Cookie wird nicht bei Formularen fremder Seiten mitgeschickt
 * - secure: nur über https – ausser lokal beim Entwickeln (http)
 * - maxAge: 1 Jahr gültig
 */
export function userCookieOptions(url) {
	return {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		secure: url.protocol === 'https:',
		maxAge: ONE_YEAR
	};
}

/**
 * Flash-Meldung: eine Erfolgsmeldung, die den Redirect «überlebt».
 * Beispiel: Outfit speichern -> Weiterleitung zur Detailseite -> dort erscheint der Toast.
 * Die Meldung wird kurz in einem Cookie abgelegt und beim nächsten Laden wieder gelöscht.
 */
export function setFlash(cookies, url, text, type = 'success') {
	cookies.set(FLASH_COOKIE, JSON.stringify({ text, type }), {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		secure: url.protocol === 'https:',
		maxAge: 60
	});
}

/** Liest die Flash-Meldung und löscht sie sofort (sie soll nur einmal erscheinen). */
export function readFlash(cookies) {
	const raw = cookies.get(FLASH_COOKIE);
	if (!raw) return null;
	cookies.delete(FLASH_COOKIE, { path: '/' });
	try {
		return JSON.parse(raw);
	} catch {
		return null;
	}
}
