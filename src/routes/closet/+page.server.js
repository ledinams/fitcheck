import db from '#lib/server/db.js';

// Load-Funktion: läuft auf dem Server, bevor die Seite angezeigt wird.
// Sie holt alle Teile des eingeloggten Users aus MongoDB.
export async function load({ locals, url }) {
	return {
		items: await db.getItems(locals.user.id),
		// /closet?filter=vergessen zeigt direkt die vergessenen Teile (Links von Home und Statistik)
		onlyForgotten: url.searchParams.get('filter') === 'vergessen'
	};
}
