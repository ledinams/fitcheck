import { error, fail } from '@sveltejs/kit';
import { enrichBattles } from '#lib/server/battleView.js';
import db from '#lib/server/db.js';

// VS-Screen: ein Battle mit beiden Outfits laden.
export async function load({ params, locals }) {
	const battle = await db.getBattle(params.id);
	if (!battle) {
		error(404, 'Dieses Battle wurde nicht gefunden.');
	}

	const [view] = await enrichBattles([battle], locals.user.id);
	if (!view) {
		error(404, 'Dieses Battle gibt es nicht mehr.');
	}

	return { battle: view };
}

export const actions = {
	// Form Action: Stimme abgeben
	vote: async ({ params, request, locals }) => {
		const data = await request.formData();
		const choice = data.get('choice')?.toString();

		if (choice !== 'A' && choice !== 'B') {
			return fail(400, { error: 'Bitte wähle eines der beiden Outfits.' });
		}

		// voteBattle prüft alle Regeln direkt in der Datenbank-Abfrage:
		// Battle offen, User nicht beteiligt, noch nicht abgestimmt.
		const counted = await db.voteBattle(params.id, locals.user.id, choice);
		if (!counted) {
			return fail(400, {
				error:
					'Deine Stimme konnte nicht gezählt werden. Du hast schon abgestimmt, bist selbst beteiligt oder das Battle ist beendet.'
			});
		}

		return { success: true, message: 'Deine Stimme ist gezählt.' };
	}
};
