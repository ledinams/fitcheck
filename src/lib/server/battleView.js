// Bereitet Battles für die Anzeige auf (Liste, VS-Screen, Rangliste).
// In der Datenbank stehen nur IDs und Stimmen – die Seiten brauchen aber die
// Outfits samt Teilen, Prozentwerte und die Info, was der eingeloggte User tun darf.
import db from '#lib/server/db.js';

/** Nur die Felder eines Outfits, die im Battle angezeigt werden. */
function slimOutfit(outfit) {
	return {
		_id: outfit._id,
		name: outfit.name,
		pose: outfit.pose,
		items: outfit.items,
		ownerName: outfit.ownerName
	};
}

/**
 * @param {Array} battles  Battles aus der Datenbank
 * @param {string} userId  ID des eingeloggten Users
 * @returns {Promise<Array>} Battles mit Outfits, Stimmen-Zahlen und Berechtigungen
 */
export async function enrichBattles(battles, userId) {
	// Alle beteiligten Outfits mit EINER Abfrage laden
	const outfits = await db.getOutfitsByIds(battles.flatMap((battle) => [battle.outfitAId, battle.outfitBId]));
	const byId = {};
	outfits.forEach((outfit) => (byId[outfit._id] = outfit));

	return (
		battles
			// Sicherheitsnetz: Battles, deren Outfit nicht mehr existiert, werden übersprungen
			.filter((battle) => byId[battle.outfitAId] && byId[battle.outfitBId])
			.map((battle) => {
				const { a: votesA, b: votesB } = db.countVotes(battle);
				const total = votesA + votesB;
				const percentA = total > 0 ? Math.round((votesA / total) * 100) : 50;

				const isParticipant = battle.userAId === userId || battle.userBId === userId;
				const myVote = battle.votes.find((vote) => vote.userId === userId)?.choice ?? null;
				const isOpen = battle.status === 'open';

				// Wichtig: Die Liste der Stimmen (wer wie gestimmt hat) geht NICHT an den Browser –
				// nur die Zahlen.
				return {
					_id: battle._id,
					status: battle.status,
					winner: battle.winner, // 'A' | 'B' | 'draw' | null
					endsAt: battle.endsAt,
					createdAt: battle.createdAt,
					closedAt: battle.closedAt ?? null,
					outfitA: slimOutfit(byId[battle.outfitAId]),
					outfitB: slimOutfit(byId[battle.outfitBId]),
					votesA,
					votesB,
					total,
					percentA,
					percentB: 100 - percentA,
					isParticipant,
					myVote,
					// Abstimmen dürfen nur Dritte, und nur einmal
					canVote: isOpen && !isParticipant && !myVote,
					// Zwischenstand erst zeigen, wenn man nicht mehr abstimmen kann –
					// sonst würde er die eigene Wahl beeinflussen.
					showResult: !isOpen || isParticipant || Boolean(myVote)
				};
			})
	);
}
