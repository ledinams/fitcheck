// DB-Funktionen für die Collection "outfits"
// Dokument: { _id, ownerId, name, slots: { kopf, oberteil, jacke, hose, schuhe, accessoire },
//             pose, isPublic, wornDates[], createdAt, updatedAt }
// In "slots" steht pro Slot die ID eines Teils (als String) oder null.
import { SLOTS } from '#lib/constants.js';
import { db, toObjectId, withStringId } from './client.js';
import { getItemsByIds } from './items.js';
import { getNicknames } from './users.js';

/**
 * Ergänzt jedes Outfit um "items": pro Slot die wichtigsten Daten des Teils (oder null).
 * Die Puppe braucht z. B. die imageId, im Outfit selbst steht aber nur die ID des Teils.
 * Alle Teile werden mit EINER Abfrage geladen (statt einer Abfrage pro Slot).
 */
export async function resolveOutfits(outfits) {
	const ids = new Set();
	for (const outfit of outfits) {
		for (const slot of SLOTS) {
			if (outfit.slots?.[slot]) ids.add(outfit.slots[slot]);
		}
	}

	const items = await getItemsByIds([...ids]);
	const byId = {};
	items.forEach((item) => (byId[item._id] = item));

	for (const outfit of outfits) {
		outfit.items = {};
		for (const slot of SLOTS) {
			const item = byId[outfit.slots?.[slot]];
			outfit.items[slot] = item
				? {
						_id: item._id,
						name: item.name,
						category: item.category,
						colorName: item.colorName,
						imageId: item.imageId,
						transparent: item.transparent,
						wearCount: item.wearCount,
						lastWornAt: item.lastWornAt,
						createdAt: item.createdAt // nötig für isForgotten() bei nie getragenen Teilen
					}
				: null;
		}
	}
	return outfits;
}

/** Alle Outfits eines Users (neueste zuerst), inklusive der Teile für die Puppe. */
export async function getOutfits(ownerId) {
	let outfits = [];
	try {
		outfits = await db.collection('outfits').find({ ownerId }).sort({ createdAt: -1 }).toArray();
		outfits.forEach(withStringId);
		await resolveOutfits(outfits);
	} catch (error) {
		console.log(error.message);
	}
	return outfits;
}

/** Ein einzelnes Outfit inklusive Teile laden. */
export async function getOutfit(id) {
	let outfit = null;
	try {
		const _id = toObjectId(id);
		if (_id) {
			outfit = withStringId(await db.collection('outfits').findOne({ _id }));
			if (outfit) await resolveOutfits([outfit]);
		}
	} catch (error) {
		console.log(error.message);
	}
	return outfit;
}

/** Mehrere Outfits über ihre IDs laden (für Battles), inklusive Teile und Nickname. */
export async function getOutfitsByIds(ids) {
	let outfits = [];
	try {
		const objectIds = [...new Set(ids)].map(toObjectId).filter(Boolean);
		if (objectIds.length > 0) {
			outfits = await db
				.collection('outfits')
				.find({ _id: { $in: objectIds } })
				.toArray();
			outfits.forEach(withStringId);
			await resolveOutfits(outfits);
			await addOwnerNames(outfits);
		}
	} catch (error) {
		console.log(error.message);
	}
	return outfits;
}

/** Alle öffentlichen Outfits aller User (für den Feed), neueste zuerst. */
export async function getPublicOutfits() {
	let outfits = [];
	try {
		outfits = await db
			.collection('outfits')
			.find({ isPublic: true })
			.sort({ createdAt: -1 })
			.limit(60)
			.toArray();
		outfits.forEach(withStringId);
		await resolveOutfits(outfits);
		await addOwnerNames(outfits);
	} catch (error) {
		console.log(error.message);
	}
	return outfits;
}

/** Schreibt in jedes Outfit den Nickname des Besitzers (ownerName). */
async function addOwnerNames(outfits) {
	const names = await getNicknames(outfits.map((outfit) => outfit.ownerId));
	outfits.forEach((outfit) => (outfit.ownerName = names[outfit.ownerId] ?? 'Unbekannt'));
}

/** Anzahl Outfits eines Users (für das Dashboard und den Namensvorschlag). */
export async function countOutfits(ownerId) {
	try {
		return await db.collection('outfits').countDocuments({ ownerId });
	} catch (error) {
		console.log(error.message);
	}
	return 0;
}

/** Outfits eines Users, die ein bestimmtes Teil enthalten (für die Teil-Detailseite). */
export async function getOutfitsWithItem(ownerId, itemId) {
	let outfits = [];
	try {
		// $or: Das Teil kann in irgendeinem der sechs Slots stecken.
		const query = { ownerId, $or: SLOTS.map((slot) => ({ ['slots.' + slot]: itemId })) };
		outfits = await db
			.collection('outfits')
			.find(query)
			.project({ name: 1 }) // nur _id und name laden
			.toArray();
		outfits.forEach(withStringId);
	} catch (error) {
		console.log(error.message);
	}
	return outfits;
}

/** Neues Outfit anlegen. Gibt die neue ID zurück. */
export async function createOutfit(outfit) {
	try {
		const now = new Date();
		const doc = {
			...outfit,
			isPublic: false, // neue Outfits sind zuerst privat
			wornDates: [],
			createdAt: now,
			updatedAt: now
		};
		const result = await db.collection('outfits').insertOne(doc);
		return result.insertedId.toString();
	} catch (error) {
		console.log(error.message);
	}
	return null;
}

/** Outfit bearbeiten, aber nur, wenn es dem User gehört (ownerId in der Abfrage). */
export async function updateOutfit(id, ownerId, changes) {
	try {
		const _id = toObjectId(id);
		if (_id) {
			const result = await db
				.collection('outfits')
				.updateOne({ _id, ownerId }, { $set: { ...changes, updatedAt: new Date() } });
			return result.matchedCount === 1;
		}
	} catch (error) {
		console.log(error.message);
	}
	return false;
}

/** Trägt ein «Heute getragen»-Datum im Outfit ein. */
export async function addWornDate(id, ownerId, date) {
	try {
		const _id = toObjectId(id);
		if (_id) {
			const result = await db
				.collection('outfits')
				.updateOne({ _id, ownerId }, { $push: { wornDates: date } });
			return result.matchedCount === 1;
		}
	} catch (error) {
		console.log(error.message);
	}
	return false;
}

/** Outfit löschen, inklusive seiner Bewertungen und Battles (sonst blieben «Leichen» zurück). */
export async function deleteOutfit(id, ownerId) {
	try {
		const _id = toObjectId(id);
		if (!_id) return false;

		const result = await db.collection('outfits').deleteOne({ _id, ownerId });
		if (result.deletedCount === 0) return false;

		await db.collection('ratings').deleteMany({ outfitId: id });
		await db.collection('battles').deleteMany({ $or: [{ outfitAId: id }, { outfitBId: id }] });
		return true;
	} catch (error) {
		console.log(error.message);
	}
	return false;
}
