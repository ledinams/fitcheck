// DB-Funktionen für die Collection "users"
// Dokument: { _id, nickname, nicknameLower, createdAt, demoSeededAt? (nur bei Demo-Usern) }
import { db, toObjectId, withStringId } from './client.js';

/** Einen User über seine ID laden (wird in hooks.server.js bei jedem Request gebraucht). */
export async function getUser(id) {
	let user = null;
	try {
		const _id = toObjectId(id);
		if (_id) {
			user = withStringId(await db.collection('users').findOne({ _id }));
		}
	} catch (error) {
		console.log(error.message);
	}
	return user;
}

/**
 * Einen User über den Nickname suchen. Gross-/Kleinschreibung ist egal:
 * «Lena» und «lena» sind dasselbe Profil (darum das Feld nicknameLower).
 */
export async function getUserByNickname(nickname) {
	let user = null;
	try {
		const query = { nicknameLower: nickname.toLowerCase() };
		user = withStringId(await db.collection('users').findOne(query));
	} catch (error) {
		console.log(error.message);
	}
	return user;
}

/** Neuen User anlegen. Gibt die neue ID zurück (oder null bei einem Fehler). */
export async function createUser(nickname) {
	try {
		const user = {
			nickname,
			nicknameLower: nickname.toLowerCase(),
			createdAt: new Date()
		};
		const result = await db.collection('users').insertOne(user);
		return result.insertedId.toString();
	} catch (error) {
		console.log(error.message);
	}
	return null;
}

/**
 * Nicknames zu mehreren User-IDs laden (für Feed, Battles und Rangliste).
 * Ergebnis: ein Objekt zum Nachschlagen, z. B. { '65a...': 'Lena', '65b...': 'Noah' }
 */
export async function getNicknames(userIds) {
	const names = {};
	try {
		const ids = [...new Set(userIds)].map(toObjectId).filter(Boolean);
		const users = await db
			.collection('users')
			.find({ _id: { $in: ids } })
			.toArray();
		users.forEach((user) => (names[user._id.toString()] = user.nickname));
	} catch (error) {
		console.log(error.message);
	}
	return names;
}
