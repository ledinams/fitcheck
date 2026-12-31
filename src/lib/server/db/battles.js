// DB-Funktionen für die Collection "battles" (Fit-Battles)
// Dokument: { _id, outfitAId, outfitBId, userAId, userBId,
//             votes: [{ userId, choice: 'A' | 'B' }], status: 'open' | 'closed',
//             winner: 'A' | 'B' | 'draw' | null, endsAt, closedAt, createdAt,
//             demo?: true (nur bei Demo-Battles) }
import { BATTLE_HOURS, BATTLE_MAX_VOTES } from '#lib/constants.js';
import { db, toObjectId, withStringId } from './client.js';

/** Zählt die Stimmen: { a: 3, b: 5 } */
export function countVotes(battle) {
	const a = battle.votes.filter((vote) => vote.choice === 'A').length;
	return { a, b: battle.votes.length - a };
}

/** Wer hat gewonnen? Bei Gleichstand (oder ohne Stimmen): 'draw'. */
function decideWinner(battle) {
	const { a, b } = countVotes(battle);
	if (a > b) return 'A';
	if (b > a) return 'B';
	return 'draw';
}

/** Beendet ein Battle und trägt den Gewinner ein. */
async function closeBattle(battle) {
	await db
		.collection('battles')
		.updateOne(
			{ _id: battle._id, status: 'open' },
			{ $set: { status: 'closed', winner: decideWinner(battle), closedAt: new Date() } }
		);
}

/** Neues Ende: 48 Stunden ab jetzt. */
function newEnd() {
	return new Date(Date.now() + BATTLE_HOURS * 60 * 60 * 1000);
}

/**
 * Beendet alle Battles, deren 48 Stunden abgelaufen sind.
 * Das passiert «lazy» immer dann, wenn Battles gelesen werden: Auf Netlify gibt es
 * keinen dauernd laufenden Server, der mit einem Timer pünktlich schliessen könnte.
 * Demo-Battles gehen stattdessen in die Verlängerung, damit es in der App immer etwas
 * zum Abstimmen gibt.
 */
async function closeExpiredBattles() {
	const expired = await db
		.collection('battles')
		.find({ status: 'open', endsAt: { $lte: new Date() } })
		.toArray();
	for (const battle of expired) {
		if (battle.demo) {
			await db.collection('battles').updateOne({ _id: battle._id }, { $set: { endsAt: newEnd() } });
		} else {
			await closeBattle(battle);
		}
	}
}

/** Alle Battles, neueste zuerst. */
export async function getBattles() {
	let battles = [];
	try {
		await closeExpiredBattles();
		battles = await db.collection('battles').find({}).sort({ createdAt: -1 }).limit(100).toArray();
		battles.forEach(withStringId);
	} catch (error) {
		console.log(error.message);
	}
	return battles;
}

/** Ein einzelnes Battle laden. */
export async function getBattle(id) {
	let battle = null;
	try {
		const _id = toObjectId(id);
		if (_id) {
			await closeExpiredBattles();
			battle = withStringId(await db.collection('battles').findOne({ _id }));
		}
	} catch (error) {
		console.log(error.message);
	}
	return battle;
}

/** Neues Battle starten: A fordert B heraus. Läuft 48 Stunden. Gibt die neue ID zurück. */
export async function createBattle({ outfitAId, outfitBId, userAId, userBId }) {
	try {
		const battle = {
			outfitAId,
			outfitBId,
			userAId,
			userBId,
			votes: [],
			status: 'open',
			winner: null,
			endsAt: newEnd(),
			createdAt: new Date()
		};
		const result = await db.collection('battles').insertOne(battle);
		return result.insertedId.toString();
	} catch (error) {
		console.log(error.message);
	}
	return null;
}

/**
 * Stimme abgeben. Alle Regeln stehen direkt in der Abfrage – die Stimme wird nur
 * gespeichert, wenn ALLE Bedingungen stimmen:
 * - das Battle ist noch offen
 * - der User ist keiner der beiden Beteiligten (nur Dritte dürfen abstimmen)
 * - der User hat noch nicht abgestimmt (pro User 1 Stimme)
 * Weil Prüfung und Speichern EIN Datenbank-Befehl sind, sind Doppelstimmen unmöglich.
 */
export async function voteBattle(id, userId, choice) {
	try {
		const _id = toObjectId(id);
		if (!_id) return false;

		const result = await db.collection('battles').updateOne(
			{
				_id,
				status: 'open',
				endsAt: { $gt: new Date() },
				userAId: { $ne: userId },
				userBId: { $ne: userId },
				'votes.userId': { $ne: userId }
			},
			{ $push: { votes: { userId, choice, createdAt: new Date() } } }
		);
		if (result.modifiedCount === 0) return false;

		// Nach der 10. Stimme ist das Battle sofort zu Ende.
		const battle = await db.collection('battles').findOne({ _id });
		if (battle.votes.length >= BATTLE_MAX_VOTES) {
			await closeBattle(battle);
		}
		return true;
	} catch (error) {
		console.log(error.message);
	}
	return false;
}

/** Steckt ein Outfit gerade in einem offenen Battle? (Dann darf es nicht privat werden.) */
export async function countOpenBattlesForOutfit(outfitId) {
	try {
		await closeExpiredBattles();
		return await db.collection('battles').countDocuments({
			status: 'open',
			$or: [{ outfitAId: outfitId }, { outfitBId: outfitId }]
		});
	} catch (error) {
		console.log(error.message);
	}
	return 0;
}

/** Gibt es zwischen diesen zwei Outfits schon ein offenes Battle? (verhindert Duplikate) */
export async function findOpenBattle(outfitAId, outfitBId) {
	let battle = null;
	try {
		battle = withStringId(
			await db.collection('battles').findOne({
				status: 'open',
				$or: [
					{ outfitAId, outfitBId },
					{ outfitAId: outfitBId, outfitBId: outfitAId }
				]
			})
		);
	} catch (error) {
		console.log(error.message);
	}
	return battle;
}
