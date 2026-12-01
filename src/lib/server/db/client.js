import { MongoClient, ObjectId } from 'mongodb';
import { DB_URI } from '$app/env/private';

// Verbindung zu MongoDB Atlas. Die Adresse kommt aus der Umgebungsvariable DB_URI
// (lokal aus der Datei .env, auf Netlify aus den Site-Einstellungen).
// serverSelectionTimeoutMS: Wenn die DB nicht erreichbar ist, soll die Seite
// nach 8 Sekunden einen Fehler zeigen statt 30 Sekunden zu hängen.
const client = new MongoClient(DB_URI, { serverSelectionTimeoutMS: 8000 });

// WICHTIG (Übung 7): KEIN "await client.connect()" auf oberster Ebene!
// Der Treiber verbindet sich automatisch bei der ersten Abfrage.
// So braucht "npm run build" (lokal und auf Netlify) keine DB-Verbindung.
export const db = client.db('FitCheckDB');

/**
 * Macht aus einem String eine ObjectId für Abfragen auf "_id".
 * Ungültige IDs (z. B. vertippte URL) ergeben null statt eines Absturzes.
 */
export function toObjectId(id) {
	return typeof id === 'string' && /^[0-9a-f]{24}$/i.test(id) ? new ObjectId(id) : null;
}

/**
 * ObjectId -> String. SvelteKit kann nur einfache Werte an den Browser schicken,
 * deshalb geben alle DB-Funktionen die _id als String zurück.
 */
export function withStringId(doc) {
	if (doc) doc._id = doc._id.toString();
	return doc;
}
