// DB-Funktionen für die Collection "images"
// Dokument: { _id, ownerId, contentType, data (Binary), createdAt }
//
// Warum eine eigene Collection? Die Bilder sind gross. Wenn sie direkt im Teil
// (items) stehen würden, müsste jede Seite alle Bilddaten mitladen. So speichert
// das Teil nur die imageId, und der Browser holt das Bild separat über
// /api/images/[id]. Die Seiten-Antworten bleiben klein (Netlify-Functions
// haben Grössenlimits) und der Browser kann die Bilder cachen.
import { Binary } from 'mongodb';
import { db, toObjectId } from './client.js';

/** Bild speichern. "bytes" ist ein Buffer mit den Bilddaten. Gibt die neue ID zurück. */
export async function createImage(ownerId, contentType, bytes) {
	try {
		const image = {
			ownerId,
			contentType,
			data: new Binary(bytes), // Binary = MongoDB-Datentyp für rohe Bytes
			createdAt: new Date()
		};
		const result = await db.collection('images').insertOne(image);
		return result.insertedId.toString();
	} catch (error) {
		console.log(error.message);
	}
	return null;
}

/** Bild laden. Gibt { contentType, bytes } zurück oder null, wenn es das Bild nicht gibt. */
export async function getImage(id) {
	let image = null;
	try {
		const _id = toObjectId(id);
		if (_id) {
			const doc = await db.collection('images').findOne({ _id });
			if (doc) {
				image = { contentType: doc.contentType, bytes: doc.data.buffer };
			}
		}
	} catch (error) {
		console.log(error.message);
	}
	return image;
}

/** Bild löschen, aber nur, wenn es dem User gehört (ownerId in der Abfrage). */
export async function deleteImage(id, ownerId) {
	try {
		const _id = toObjectId(id);
		if (_id) {
			await db.collection('images').deleteOne({ _id, ownerId });
			return true;
		}
	} catch (error) {
		console.log(error.message);
	}
	return false;
}
