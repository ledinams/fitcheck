// DB-Funktionen für die Collection "items" (die Teile im Kleiderschrank)
// Dokument: { _id, ownerId, name, category, color, colorName, occasions[], seasons[],
//             imageId, transparent, wearCount, lastWornAt, wornDates[], createdAt, updatedAt }
import { SLOTS } from '#lib/constants.js';
import { db, toObjectId, withStringId } from './client.js';

/** Alle Teile eines Users, neueste zuerst. */
export async function getItems(ownerId) {
	let items = [];
	try {
		items = await db.collection('items').find({ ownerId }).sort({ createdAt: -1 }).toArray();
		items.forEach(withStringId); // ObjectId -> String
	} catch (error) {
		console.log(error.message);
	}
	return items;
}

/** Ein einzelnes Teil laden (ohne Besitzer-Prüfung – die macht die aufrufende Seite). */
export async function getItem(id) {
	let item = null;
	try {
		const _id = toObjectId(id);
		if (_id) {
			item = withStringId(await db.collection('items').findOne({ _id }));
		}
	} catch (error) {
		console.log(error.message);
	}
	return item;
}

/** Mehrere Teile auf einmal laden (z. B. alle Teile eines Outfits). */
export async function getItemsByIds(ids) {
	let items = [];
	try {
		const objectIds = ids.map(toObjectId).filter(Boolean);
		if (objectIds.length > 0) {
			items = await db
				.collection('items')
				.find({ _id: { $in: objectIds } })
				.toArray();
			items.forEach(withStringId);
		}
	} catch (error) {
		console.log(error.message);
	}
	return items;
}

/** Neues Teil anlegen. Zähler und Daten setzt die Funktion selbst. Gibt die neue ID zurück. */
export async function createItem(item) {
	try {
		const now = new Date();
		const doc = {
			...item,
			wearCount: 0, // wie oft getragen
			lastWornAt: null, // noch nie getragen
			wornDates: [], // Tragehistorie
			createdAt: now,
			updatedAt: now
		};
		const result = await db.collection('items').insertOne(doc);
		return result.insertedId.toString();
	} catch (error) {
		console.log(error.message);
	}
	return null;
}

/**
 * Teil bearbeiten. Die ownerId steht in der Abfrage: Gehört das Teil jemand anderem,
 * wird nichts gefunden und nichts geändert (zweite Sicherheitsstufe neben der Prüfung in der Action).
 */
export async function updateItem(id, ownerId, changes) {
	try {
		const _id = toObjectId(id);
		if (_id) {
			const result = await db
				.collection('items')
				.updateOne({ _id, ownerId }, { $set: { ...changes, updatedAt: new Date() } });
			return result.matchedCount === 1;
		}
	} catch (error) {
		console.log(error.message);
	}
	return false;
}

/**
 * Teil löschen – inklusive Aufräumen:
 * 1. das Teil selbst, 2. das zugehörige Bild, 3. das Teil aus allen Outfits entfernen (Slot = null).
 */
export async function deleteItem(id, ownerId) {
	try {
		const _id = toObjectId(id);
		if (!_id) return false;

		const item = await db.collection('items').findOne({ _id, ownerId });
		if (!item) return false;

		await db.collection('items').deleteOne({ _id, ownerId });

		const imageObjectId = toObjectId(item.imageId);
		if (imageObjectId) {
			await db.collection('images').deleteOne({ _id: imageObjectId, ownerId });
		}

		for (const slot of SLOTS) {
			await removeItemFromSlot(id, ownerId, slot);
		}
		return true;
	} catch (error) {
		console.log(error.message);
	}
	return false;
}

/** Entfernt ein Teil aus einem Slot aller Outfits des Users (Slot wird null). */
export async function removeItemFromSlot(itemId, ownerId, slot) {
	try {
		const field = 'slots.' + slot; // z. B. "slots.jacke"
		await db
			.collection('outfits')
			.updateMany({ ownerId, [field]: itemId }, { $set: { [field]: null } });
		return true;
	} catch (error) {
		console.log(error.message);
	}
	return false;
}

/**
 * «Heute getragen» für mehrere Teile: Zähler +1, Datum merken.
 * $inc erhöht eine Zahl, $set überschreibt ein Feld, $push hängt an ein Array an.
 */
export async function markItemsWorn(ownerId, itemIds, date) {
	try {
		const objectIds = itemIds.map(toObjectId).filter(Boolean);
		const result = await db.collection('items').updateMany(
			{ _id: { $in: objectIds }, ownerId },
			{
				$inc: { wearCount: 1 },
				$set: { lastWornAt: date },
				$push: { wornDates: date }
			}
		);
		return result.modifiedCount;
	} catch (error) {
		console.log(error.message);
	}
	return 0;
}
