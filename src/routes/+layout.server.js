import { readFlash } from '#lib/server/session.js';

// Layout-Load: Diese Daten stehen ALLEN Seiten zur Verfügung (data.user, data.flash).
// locals.user wurde vorher in hooks.server.js aus dem Cookie gelesen.
export function load({ locals, cookies }) {
	return {
		user: locals.user,
		flash: readFlash(cookies) // einmalige Meldung nach einem Redirect (oder null)
	};
}
