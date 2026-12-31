// Seed-Script: füllt die Datenbank mit Demo-Daten, damit Feed und Battles nicht leer sind.
//
// Aufruf:  npm run seed      (liest die Adresse der Datenbank aus der Datei .env)
//
// Das Script kann beliebig oft laufen: Es setzt NUR die Daten der Demo-User zurück.
// Echte Profile (z. B. von Testpersonen) bleiben unberührt. Die Daten selbst stehen in
// src/lib/server/demo/, weil die Live-App dieselbe Funktion verwendet.
import { MongoClient } from 'mongodb';
import { resetDemoData } from '../src/lib/server/demo/reset.js';

const uri = process.env.DB_URI;
if (!uri) {
	console.error('DB_URI fehlt. Lege eine .env-Datei an (siehe .env.example) und starte mit: npm run seed');
	process.exit(1);
}

const client = new MongoClient(uri);
const db = client.db('FitCheckDB');

try {
	const count = await resetDemoData(db);

	// Indizes: beschleunigen die häufigsten Abfragen und sichern Eindeutigkeit ab.
	await db.collection('users').createIndex({ nicknameLower: 1 }, { unique: true });
	await db.collection('items').createIndex({ ownerId: 1, createdAt: -1 });
	await db.collection('outfits').createIndex({ ownerId: 1, createdAt: -1 });
	await db.collection('ratings').createIndex({ outfitId: 1, userId: 1 }, { unique: true });

	console.log(
		`Fertig: ${count.users} User, ${count.items} Teile, ${count.outfits} Outfits, ` +
			`${count.ratings} Bewertungen, ${count.battles} Battles.`
	);
	console.log('Testzugang: Auf der Start-Seite den Nickname «Dozent» eingeben.');
} catch (error) {
	console.error('Seed fehlgeschlagen:', error.message);
	process.exitCode = 1;
} finally {
	await client.close();
}
