import db from '#lib/server/db.js';

// Load-Funktion: läuft auf dem Server, bevor die Seite angezeigt wird.
// Sie holt alle Teile des eingeloggten Users aus MongoDB.
export async function load({ locals, url }) {
	return {
		items: await db.getItems(locals.user.id),
		// Start-Sortierung aus der URL, z. B. /closet?sort=forgotten (Link vom Dashboard)
		sort: url.searchParams.get('sort') ?? 'new'
	};
}
