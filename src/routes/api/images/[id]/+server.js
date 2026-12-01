import { error } from '@sveltejs/kit';
import db from '#lib/server/db.js';

/**
 * Bild-Endpoint: GET /api/images/[id]
 * Liefert ein Bild aus der Collection "images" direkt als Datei aus.
 *
 * Warum ein eigener Endpoint?
 * - Die Seiten-Antworten bleiben klein (Netlify-Functions haben Grössenlimits).
 * - Der Browser kann jedes Bild einzeln cachen.
 *
 * Hinweis: Bilder sind über ihre (nicht erratbare) ID abrufbar, auch von anderen
 * Usern – das ist nötig, damit Outfits im Feed und in Battles sichtbar sind.
 */
export async function GET({ params }) {
	const image = await db.getImage(params.id);

	if (!image) {
		error(404, 'Bild nicht gefunden');
	}

	return new Response(image.bytes, {
		headers: {
			'Content-Type': image.contentType,
			// Ein Bild ändert sich nie (ein neues Foto bekommt eine neue ID). Darum darf der
			// Browser es ein Jahr lang behalten, ohne nachzufragen ("immutable").
			'Cache-Control': 'public, max-age=31536000, immutable',
			// Sicherheit: Der Browser soll den Typ nicht erraten, und SVG-Bilder dürfen keine Skripte ausführen.
			'X-Content-Type-Options': 'nosniff',
			'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'"
		}
	});
}
