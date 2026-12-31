// Setzt die Demo-Daten auf den Anfang zurück. Zwei Stellen brauchen das:
// - das Seed-Script (npm run seed), z. B. für eine neue, leere Datenbank
// - die App selbst, wenn die Demo-Daten zu alt sind (siehe ../db/demo.js)
//
// Die Datei importiert nichts von SvelteKit und bekommt die Datenbank als Parameter.
// Nur so läuft sie auch im Seed-Script und in den Tests.
import { createHash } from 'node:crypto';
import { Binary, ObjectId } from 'mongodb';
import { BATTLE_HOURS, emptySlots } from '#lib/constants.js';
import { BATTLES, NICKNAMES, OUTFITS, RATINGS, WARDROBES } from './data.js';
import { GARMENTS } from './garments.js';

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

/**
 * Feste ID aus einem Text, z. B. 'item/Dozent/Schwarze Cap'. Weil die ID bei jedem Zurücksetzen
 * gleich bleibt, funktionieren Links und Bewertungen echter User danach immer noch.
 */
export function demoId(key) {
	return new ObjectId(createHash('sha256').update(key).digest('hex').slice(0, 24));
}

/**
 * Baut alle Demo-Dokumente (reine Funktion, schreibt nichts in die Datenbank).
 * @param {object} userIds  Kurzname -> User-ID, z. B. { Dozent: '65a...', Lena: '65b...' }
 * @param {Date} now        Zeitpunkt, auf den sich «vor x Tagen» bezieht
 */
export function buildDemoDocuments(userIds, now = new Date()) {
	const daysAgo = (days) => new Date(now.getTime() - days * DAY);
	const hoursAgo = (hours) => new Date(now.getTime() - hours * HOUR);
	const docs = { images: [], items: [], outfits: [], ratings: [], battles: [] };
	const outfitInfo = {}; // Name des Outfits -> { id, ownerId }

	for (const owner of Object.keys(WARDROBES)) {
		const ownerId = userIds[owner];

		for (const [name, category, shape, color, colorName, occasions, seasons, ownedDays, wornDaysAgo] of WARDROBES[owner]) {
			// Wurde ein Outfit getragen, dann auch jedes Teil darin. Set: jeder Tag zählt nur einmal.
			const outfitDays = OUTFITS[owner]
				.filter(([, pieces]) => pieces[category] === name)
				.flatMap(([, , , , , days]) => days);
			const allDays = [...new Set([...wornDaysAgo, ...outfitDays])].sort((a, b) => b - a);
			const wornDates = allDays.map(daysAgo); // älteste zuerst

			const imageId = demoId(`image/${owner}/${name}`);
			docs.images.push({
				_id: imageId,
				ownerId,
				contentType: 'image/svg+xml',
				data: new Binary(Buffer.from(GARMENTS[shape](color), 'utf-8')), // selbst gezeichnetes SVG
				createdAt: daysAgo(ownedDays)
			});
			docs.items.push({
				_id: demoId(`item/${owner}/${name}`),
				ownerId,
				name,
				category,
				color,
				colorName,
				occasions,
				seasons,
				imageId: imageId.toString(),
				transparent: true, // die SVGs haben einen durchsichtigen Hintergrund
				wearCount: wornDates.length,
				lastWornAt: wornDates.at(-1) ?? null,
				wornDates,
				createdAt: daysAgo(ownedDays),
				updatedAt: daysAgo(ownedDays)
			});
		}

		for (const [name, pieces, pose, isPublic, createdDaysAgo, wornDaysAgo] of OUTFITS[owner]) {
			const slots = emptySlots();
			for (const [slot, itemName] of Object.entries(pieces)) {
				slots[slot] = demoId(`item/${owner}/${itemName}`).toString();
			}
			const _id = demoId(`outfit/${owner}/${name}`);
			outfitInfo[name] = { id: _id.toString(), ownerId };
			docs.outfits.push({
				_id,
				ownerId,
				name,
				slots,
				pose,
				isPublic,
				wornDates: wornDaysAgo.map(daysAgo),
				createdAt: daysAgo(createdDaysAgo),
				updatedAt: daysAgo(createdDaysAgo)
			});
		}
	}

	for (const [outfitName, scores] of Object.entries(RATINGS)) {
		for (const [user, score] of Object.entries(scores)) {
			docs.ratings.push({
				_id: demoId(`rating/${outfitName}/${user}`),
				outfitId: outfitInfo[outfitName].id,
				userId: userIds[user],
				score,
				createdAt: daysAgo(1),
				updatedAt: daysAgo(1)
			});
		}
	}

	for (const [nameA, nameB, votes, startedHoursAgo, closed] of BATTLES) {
		const createdAt = hoursAgo(startedHoursAgo);
		const endsAt = new Date(createdAt.getTime() + BATTLE_HOURS * HOUR);
		const choices = Object.values(votes);
		const votesA = choices.filter((choice) => choice === 'A').length;
		docs.battles.push({
			_id: demoId(`battle/${nameA}/${nameB}`),
			demo: true, // läuft immer weiter (siehe closeExpiredBattles in ../db/battles.js)
			outfitAId: outfitInfo[nameA].id,
			outfitBId: outfitInfo[nameB].id,
			userAId: outfitInfo[nameA].ownerId,
			userBId: outfitInfo[nameB].ownerId,
			votes: Object.entries(votes).map(([user, choice]) => ({ userId: userIds[user], choice, createdAt })),
			status: closed ? 'closed' : 'open',
			winner: closed ? (votesA > choices.length / 2 ? 'A' : 'B') : null,
			endsAt,
			closedAt: closed ? endsAt : null,
			createdAt
		});
	}

	return docs;
}

/**
 * Löscht die alten Demo-Daten und legt sie frisch an. Echte Profile bleiben unberührt,
 * auch ihre Bewertungen und Battles mit Demo-Outfits.
 * @returns {Promise<object>} Anzahl Dokumente pro Collection (für die Ausgabe im Seed-Script)
 */
export async function resetDemoData(db, now = new Date()) {
	// 1. Demo-User. Gibt es einen schon, behält er seine ID: Sonst wäre das Cookie im Browser ungültig.
	const userIds = {};
	for (const [key, nickname] of Object.entries(NICKNAMES)) {
		const query = { nicknameLower: nickname.toLowerCase() };
		await db.collection('users').updateOne(
			query,
			{
				$set: { nickname, demoSeededAt: now },
				$setOnInsert: { createdAt: new Date(now.getTime() - 150 * DAY) }
			},
			{ upsert: true }
		);
		const user = await db.collection('users').findOne(query);
		userIds[key] = user._id.toString();
	}

	const docs = buildDemoDocuments(userIds, now);
	const demoUserIds = Object.values(userIds);
	const ownedByDemo = { ownerId: { $in: demoUserIds } };

	// 2. Outfits, die es nach dem Zurücksetzen nicht mehr gibt (z. B. im Testzugang neu gespeicherte):
	//    Bewertungen und Battles dazu müssen auch weg, sonst blieben «Leichen» zurück.
	const kept = docs.outfits.map((outfit) => outfit._id.toString());
	const oldOutfits = await db.collection('outfits').find(ownedByDemo).project({ _id: 1 }).toArray();
	const gone = oldOutfits.map((outfit) => outfit._id.toString()).filter((id) => !kept.includes(id));

	await db.collection('ratings').deleteMany({ $or: [{ userId: { $in: demoUserIds } }, { outfitId: { $in: gone } }] });
	await db.collection('battles').deleteMany({
		$or: [
			{ userAId: { $in: demoUserIds }, userBId: { $in: demoUserIds } },
			{ outfitAId: { $in: gone } },
			{ outfitBId: { $in: gone } }
		]
	});

	// 3. Alte Teile, Bilder und Outfits löschen und alles neu anlegen
	for (const name of ['images', 'items', 'outfits']) {
		await db.collection(name).deleteMany(ownedByDemo);
	}
	for (const [name, list] of Object.entries(docs)) {
		await db.collection(name).insertMany(list);
	}

	return {
		users: demoUserIds.length,
		items: docs.items.length,
		outfits: docs.outfits.length,
		ratings: docs.ratings.length,
		battles: docs.battles.length
	};
}
