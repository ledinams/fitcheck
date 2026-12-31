import db from '#lib/server/db.js';

// Nur die Namen der vorhandenen Teile: So schlägt die Seite keinen Namen doppelt vor.
// Gespeichert wird über die Form Action von «Ein Teil» (siehe ../+page.server.js).
export async function load({ locals }) {
	const items = await db.getItems(locals.user.id);
	return { names: items.map((item) => item.name) };
}
