// Hält die Demo-Daten der Live-App frisch.
//
// Warum? Die Demo-Daten haben echte Datumswerte («vor 3 Tagen getragen»). Ohne Auffrischung
// wäre im Testzugang «Dozent» nach einem Monat jedes Teil «vergessen» und die Nutzung bei 0 %.
// Darum setzt die App sie zurück, sobald sie älter als 7 Tage sind. Auf Netlify gibt es keinen
// dauernd laufenden Server mit Timer, also passiert das beim ersten Besuch danach
// (gleiche Idee wie beim Beenden der Battles).
import { demoId, resetDemoData } from '#lib/server/demo/reset.js';
import { db } from './client.js';

const HOUR = 60 * 60 * 1000;
const MAX_AGE = 7 * 24 * HOUR;
const DOZENT = { nicknameLower: 'dozent' };

let nextCheck = 0; // höchstens eine Kontrolle pro Stunde, damit nicht jeder Request die DB fragt

/** Setzt die Demo-Daten zurück, falls sie zu alt sind. Wird in hooks.server.js aufgerufen. */
export async function keepDemoDataFresh() {
	if (Date.now() < nextCheck) return;
	nextCheck = Date.now() + HOUR;

	try {
		// Neue, leere Datenbank? Dann gibt es den Testzugang noch nicht, und er wird hier angelegt.
		// Feste ID: Auch bei zwei gleichzeitigen Besuchern kann es nur einen «Dozent» geben.
		await db.collection('users').updateOne(
			DOZENT,
			{ $setOnInsert: { _id: demoId('user/Dozent'), nickname: 'Dozent', createdAt: new Date() } },
			{ upsert: true }
		);

		// Prüfen und Reservieren in EINEM Befehl: Kommen zwei Besucher gleichzeitig, setzt nur einer zurück.
		// "$not $gte" trifft auch zu, wenn das Feld noch fehlt (neuer Testzugang oder Daten aus der ersten Version).
		const result = await db
			.collection('users')
			.updateOne(
				{ ...DOZENT, demoSeededAt: { $not: { $gte: new Date(Date.now() - MAX_AGE) } } },
				{ $set: { demoSeededAt: new Date() } }
			);
		if (result.modifiedCount === 0) return; // noch frisch, nichts zu tun
	} catch (error) {
		console.log(error.message);
		return;
	}

	try {
		await resetDemoData(db);
	} catch (error) {
		// Mittendrin abgebrochen? Reservierung aufheben, dann versucht es der nächste Request nochmals.
		console.log(error.message);
		nextCheck = 0;
		await db.collection('users').updateOne(DOZENT, { $unset: { demoSeededAt: '' } });
	}
}
