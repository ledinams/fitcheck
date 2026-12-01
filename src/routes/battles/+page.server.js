import { enrichBattles } from '#lib/server/battleView.js';
import db from '#lib/server/db.js';

// Battle-Übersicht: alle Battles laden und in die drei Tabs sortieren.
export async function load({ locals }) {
	const battles = await enrichBattles(await db.getBattles(), locals.user.id);

	const open = battles.filter((battle) => battle.status === 'open' && !battle.isParticipant);
	// Battles, bei denen man noch abstimmen kann, stehen zuoberst
	open.sort((a, b) => Number(b.canVote) - Number(a.canVote));

	return {
		open, // «Offen – stimm ab»: laufende Battles anderer User
		mine: battles.filter((battle) => battle.isParticipant), // «Meine Battles»
		closed: battles.filter((battle) => battle.status === 'closed') // «Beendet»
	};
}
