import db from '#lib/server/db.js';

// Alle gespeicherten Outfits des eingeloggten Users (inkl. Teile für die Mini-Puppen)
export async function load({ locals }) {
	return {
		outfits: await db.getOutfits(locals.user.id)
	};
}
