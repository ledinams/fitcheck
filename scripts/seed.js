// Seed-Script: füllt die Datenbank mit Demo-Daten (Demo-User, Teile, Outfits,
// Bewertungen und Battles) – damit Feed und Battles im Usability-Test nicht leer sind.
//
// Aufruf:  node --env-file=.env scripts/seed.js      (oder: npm run seed)
//
// Das Script kann beliebig oft laufen: Es löscht zuerst NUR die Daten der Demo-User
// und legt sie neu an. Echte Profile (z. B. von Testpersonen) bleiben unberührt.
import { Binary, MongoClient } from 'mongodb';
import { GARMENTS } from './demoGarments.js';

const uri = process.env.DB_URI;
if (!uri) {
	console.error('DB_URI fehlt. Lege eine .env-Datei an (siehe .env.example) und starte mit --env-file=.env');
	process.exit(1);
}

const client = new MongoClient(uri);
const db = client.db('FitCheckDB');

const DAY = 24 * 60 * 60 * 1000;
const HOUR = 60 * 60 * 1000;
const now = Date.now();

/** Datum vor x Tagen */
const daysAgo = (days) => new Date(now - days * DAY);

// ---------------------------------------------------------------------------
// Demo-Daten
// ---------------------------------------------------------------------------

// Kurzschreibweise für Anlässe und Saisons
const UNI = 'Uni';
const JOB = 'Arbeit';
const PARTY = 'Party';
const SPORT = 'Sport';
const DATE = 'Date';
const CHILL = 'Chillen';
const FR = 'Frühling';
const SO = 'Sommer';
const HE = 'Herbst';
const WI = 'Winter';

// Ein Teil: [Name, Kategorie, Form, Farbe, Farbname, Anlässe, Saisons, zuletzt getragen vor x Tagen (null = nie), wie oft getragen, im Schrank seit x Tagen]
const WARDROBES = {
	Dozent: [
		['Schwarze Cap', 'kopf', 'cap', '#1d1d21', 'Schwarz', [UNI, CHILL, SPORT], [FR, SO], 3, 12, 140],
		['Graue Beanie', 'kopf', 'beanie', '#8a8d95', 'Grau', [UNI, CHILL], [HE, WI], 75, 4, 140],
		['Weisses T-Shirt', 'oberteil', 'tshirt', '#f2f2f0', 'Weiss', [UNI, CHILL, SPORT], [FR, SO], 1, 22, 140],
		['Lime Hoodie', 'oberteil', 'hoodie', '#b9e63c', 'Grün', [UNI, CHILL], [FR, HE, WI], 6, 15, 120],
		['Blaues Hemd', 'oberteil', 'shirt', '#3f72d6', 'Blau', [JOB, DATE], [], 41, 5, 140],
		['Schwarzes Longsleeve', 'oberteil', 'longsleeve', '#25252b', 'Schwarz', [PARTY, DATE], [HE, WI], null, 0, 70],
		['Olive Bomberjacke', 'jacke', 'bomber', '#66733f', 'Oliv', [UNI, PARTY], [FR, HE], 12, 9, 130],
		['Camel Mantel', 'jacke', 'coat', '#b98a55', 'Beige', [JOB, DATE], [HE, WI], 58, 3, 140],
		['Blaue Jeans', 'hose', 'jeans', '#42629a', 'Blau', [], [], 2, 30, 140],
		['Beige Chino', 'hose', 'jeans', '#cdb891', 'Beige', [JOB, DATE, UNI], [FR, SO, HE], 35, 6, 140],
		['Schwarze Shorts', 'hose', 'shorts', '#26262b', 'Schwarz', [SPORT, CHILL], [SO], 96, 8, 140],
		['Weisse Sneaker', 'schuhe', 'sneakers', '#f4f4f2', 'Weiss', [], [], 1, 40, 140],
		['Schwarze Boots', 'schuhe', 'boots', '#2c2624', 'Schwarz', [PARTY, DATE, JOB], [HE, WI], 49, 7, 140],
		['Tote Bag', 'accessoire', 'tote', '#e8e0cf', 'Beige', [UNI], [], 9, 11, 100],
		['Sonnenbrille', 'accessoire', 'sunglasses', '#d9a441', 'Gelb', [CHILL, DATE], [SO], null, 0, 8]
	],
	Lena: [
		['Pinke Beanie', 'kopf', 'beanie', '#ff5c9d', 'Pink', [UNI, CHILL], [HE, WI], 4, 9, 120],
		['Weisse Cap', 'kopf', 'cap', '#f0f0ee', 'Weiss', [SPORT, CHILL], [SO], 66, 3, 120],
		['Schwarzes T-Shirt', 'oberteil', 'tshirt', '#232329', 'Schwarz', [], [], 2, 25, 120],
		['Flieder Hoodie', 'oberteil', 'hoodie', '#b79cf2', 'Violett', [UNI, CHILL], [FR, HE, WI], 5, 14, 110],
		['Weisse Bluse', 'oberteil', 'shirt', '#f5f3ee', 'Weiss', [JOB, DATE], [], 38, 4, 120],
		['Rotes Longsleeve', 'oberteil', 'longsleeve', '#d8343c', 'Rot', [PARTY, DATE], [], 52, 3, 120],
		['Schwarze Bomberjacke', 'jacke', 'bomber', '#222228', 'Schwarz', [PARTY, UNI], [FR, HE], 7, 12, 120],
		['Hellblauer Mantel', 'jacke', 'coat', '#9fc4ea', 'Hellblau', [JOB, DATE], [HE, WI], 44, 2, 120],
		['Hellblaue Jeans', 'hose', 'jeans', '#8fb2de', 'Hellblau', [], [], 3, 21, 120],
		['Schwarze Cargo', 'hose', 'jeans', '#2a2a30', 'Schwarz', [PARTY, UNI], [], 10, 10, 90],
		['Beige Shorts', 'hose', 'shorts', '#d8c7a4', 'Beige', [CHILL, SPORT], [SO], 88, 5, 120],
		['Pinke Sneaker', 'schuhe', 'sneakers', '#ff7fb2', 'Pink', [PARTY, CHILL], [], 5, 13, 100],
		['Weisse Sneaker', 'schuhe', 'sneakers', '#f4f4f2', 'Weiss', [], [], 2, 30, 120],
		['Schwarze Tasche', 'accessoire', 'tote', '#28282e', 'Schwarz', [UNI, JOB], [], 6, 16, 120],
		['Goldene Uhr', 'accessoire', 'watch', '#d7b256', 'Gelb', [DATE, PARTY], [], 33, 4, 120]
	],
	Noah: [
		['Navy Cap', 'kopf', 'cap', '#27365f', 'Navy', [UNI, SPORT], [FR, SO], 2, 18, 130],
		['Orange Beanie', 'kopf', 'beanie', '#f0872e', 'Orange', [CHILL], [WI], 61, 2, 130],
		['Graues T-Shirt', 'oberteil', 'tshirt', '#9a9da6', 'Grau', [SPORT, CHILL, UNI], [], 1, 28, 130],
		['Navy Hoodie', 'oberteil', 'hoodie', '#2b3a66', 'Navy', [UNI, CHILL], [HE, WI], 8, 17, 130],
		['Kariertes Hemd', 'oberteil', 'shirt', '#b6463c', 'Rot', [DATE, UNI], [HE], 47, 3, 130],
		['Weisses Longsleeve', 'oberteil', 'longsleeve', '#f1f1ee', 'Weiss', [SPORT], [FR, HE], 15, 7, 80],
		['Blaue Bomberjacke', 'jacke', 'bomber', '#2f66c9', 'Blau', [UNI, PARTY], [FR, HE], 9, 11, 130],
		['Grauer Mantel', 'jacke', 'coat', '#6f737d', 'Grau', [JOB], [WI], 70, 2, 130],
		['Schwarze Jeans', 'hose', 'jeans', '#29292f', 'Schwarz', [], [], 2, 33, 130],
		['Olive Cargo', 'hose', 'jeans', '#6c7745', 'Oliv', [UNI, CHILL], [], 13, 9, 110],
		['Navy Shorts', 'hose', 'shorts', '#2b3a66', 'Navy', [SPORT], [SO], 92, 6, 130],
		['Türkise Sneaker', 'schuhe', 'sneakers', '#2fb6b0', 'Türkis', [SPORT, CHILL], [], 4, 15, 100],
		['Braune Boots', 'schuhe', 'boots', '#7a4f31', 'Braun', [DATE, JOB], [HE, WI], 39, 5, 130],
		['Schwarze Uhr', 'accessoire', 'watch', '#26262c', 'Schwarz', [], [], 1, 45, 130],
		['Grüne Tasche', 'accessoire', 'tote', '#3f9a5c', 'Grün', [UNI], [], null, 0, 50]
	]
};

// Ein Outfit: [Name, { slot: Name des Teils }, Pose, öffentlich?, getragen vor x Tagen (Liste)]
const OUTFITS = {
	Dozent: [
		['Uni Fit #1', { kopf: 'Schwarze Cap', oberteil: 'Lime Hoodie', hose: 'Blaue Jeans', schuhe: 'Weisse Sneaker', accessoire: 'Tote Bag' }, 'standard', true, [6, 20]],
		['Büro clean', { oberteil: 'Blaues Hemd', jacke: 'Camel Mantel', hose: 'Beige Chino', schuhe: 'Schwarze Boots' }, 'hip', true, [41]],
		['Sommer Chill', { oberteil: 'Weisses T-Shirt', hose: 'Schwarze Shorts', schuhe: 'Weisse Sneaker', accessoire: 'Sonnenbrille' }, 'walk', false, []],
		['Party Fit #4', { oberteil: 'Schwarzes Longsleeve', jacke: 'Olive Bomberjacke', hose: 'Blaue Jeans', schuhe: 'Schwarze Boots' }, 'standard', false, []]
	],
	Lena: [
		['Pink Friday', { kopf: 'Pinke Beanie', oberteil: 'Schwarzes T-Shirt', jacke: 'Schwarze Bomberjacke', hose: 'Hellblaue Jeans', schuhe: 'Pinke Sneaker' }, 'hip', true, [5, 19]],
		['Lila Laune', { oberteil: 'Flieder Hoodie', hose: 'Schwarze Cargo', schuhe: 'Weisse Sneaker', accessoire: 'Schwarze Tasche' }, 'standard', true, [10]],
		['Date Night', { oberteil: 'Rotes Longsleeve', jacke: 'Hellblauer Mantel', hose: 'Hellblaue Jeans', schuhe: 'Weisse Sneaker', accessoire: 'Goldene Uhr' }, 'walk', true, [52]],
		['Sommer am See', { kopf: 'Weisse Cap', oberteil: 'Schwarzes T-Shirt', hose: 'Beige Shorts', schuhe: 'Pinke Sneaker' }, 'standard', false, []]
	],
	Noah: [
		['Navy Gang', { kopf: 'Navy Cap', oberteil: 'Navy Hoodie', hose: 'Schwarze Jeans', schuhe: 'Türkise Sneaker', accessoire: 'Schwarze Uhr' }, 'standard', true, [8, 22]],
		['Blue Monday', { oberteil: 'Graues T-Shirt', jacke: 'Blaue Bomberjacke', hose: 'Olive Cargo', schuhe: 'Türkise Sneaker' }, 'walk', true, [13]],
		['Herbst-Date', { oberteil: 'Kariertes Hemd', jacke: 'Grauer Mantel', hose: 'Schwarze Jeans', schuhe: 'Braune Boots' }, 'hip', true, [47]],
		['Gym Run', { oberteil: 'Weisses Longsleeve', hose: 'Navy Shorts', schuhe: 'Türkise Sneaker' }, 'walk', false, [15]]
	]
};

// Weitere Community-Mitglieder ohne eigenen Schrank (sie bewerten und stimmen ab)
const VOTERS = ['Sam', 'Kim', 'Alex', 'Robin', 'Jule', 'Timo'];

// Angezeigter Nickname pro Demo-User. Die Community-Profile heissen bewusst wie
// Social-Media-Handles: Würde ein Demo-Profil einfach «Lena» heissen, würde eine
// Testperson namens Lena beim Anmelden in diesem Profil landen statt in einem neuen.
// «Dozent» bleibt – das ist der dokumentierte Testzugang.
const NICKNAMES = {
	Dozent: 'Dozent',
	Lena: 'lena.fits',
	Noah: 'noah.drip',
	Sam: 'sam_07',
	Kim: 'kim.k',
	Alex: 'alex_b',
	Robin: 'robin.h',
	Jule: 'jule_x',
	Timo: 'timo99'
};

// Bewertungen: Outfit -> { User: Punkte (1–5 🔥) }
const RATINGS = {
	'Uni Fit #1': { Lena: 5, Noah: 4, Sam: 4, Kim: 5, Alex: 4 },
	'Büro clean': { Lena: 4, Sam: 3, Robin: 4 },
	'Pink Friday': { Noah: 5, Sam: 5, Kim: 4, Alex: 5, Robin: 5, Jule: 4 },
	'Lila Laune': { Noah: 4, Kim: 3, Timo: 4 },
	'Date Night': { Sam: 4, Jule: 5 },
	'Navy Gang': { Lena: 4, Sam: 4, Kim: 5, Timo: 3 },
	'Blue Monday': { Lena: 3, Alex: 4, Robin: 3, Jule: 4 },
	'Herbst-Date': { Lena: 5 }
};

// Battles: [Outfit A, Outfit B, Stimmen { User: 'A' | 'B' }, gestartet vor x Stunden, beendet?]
const BATTLES = [
	// offen – Dozent und neue Profile können hier abstimmen
	['Pink Friday', 'Navy Gang', { Sam: 'A', Kim: 'B', Alex: 'A', Robin: 'A' }, 18, false],
	// beendet – «Uni Fit #1» hat gewonnen (Krone)
	['Uni Fit #1', 'Blue Monday', { Lena: 'A', Sam: 'A', Kim: 'A', Alex: 'B', Robin: 'A', Jule: 'B', Timo: 'A' }, 96, true],
	// offen – der Dozent ist selbst beteiligt (erscheint unter «Meine Battles»)
	['Büro clean', 'Date Night', { Sam: 'B', Kim: 'A' }, 8, false]
];

// ---------------------------------------------------------------------------
// Hilfsfunktionen
// ---------------------------------------------------------------------------

/**
 * Erzeugt eine Tragehistorie: "count" Daten, das letzte vor "lastDaysAgo" Tagen,
 * die anderen in gleichmässigen Abständen davor (aber nie vor dem Kaufdatum).
 */
function buildWornDates(lastDaysAgo, count, ownedDays) {
	if (lastDaysAgo === null || count === 0) return [];
	const gap = Math.max(2, Math.floor((ownedDays - lastDaysAgo) / count));
	const dates = [];
	for (let i = count - 1; i >= 0; i--) {
		const days = lastDaysAgo + i * gap;
		if (days < ownedDays) dates.push(daysAgo(days)); // älteste zuerst
	}
	return dates;
}

/** Löscht alle Daten der Demo-User (damit das Script mehrfach laufen kann). */
async function removeDemoData(nicknames) {
	const lower = nicknames.map((name) => name.toLowerCase());
	const users = await db.collection('users').find({ nicknameLower: { $in: lower } }).toArray();
	const userIds = users.map((user) => user._id.toString());
	if (userIds.length === 0) return;

	const outfits = await db.collection('outfits').find({ ownerId: { $in: userIds } }).toArray();
	const outfitIds = outfits.map((outfit) => outfit._id.toString());

	await db.collection('ratings').deleteMany({ $or: [{ userId: { $in: userIds } }, { outfitId: { $in: outfitIds } }] });
	await db.collection('battles').deleteMany({ $or: [{ userAId: { $in: userIds } }, { userBId: { $in: userIds } }] });
	// Stimmen der Demo-User aus fremden Battles entfernen
	await db.collection('battles').updateMany({}, { $pull: { votes: { userId: { $in: userIds } } } });
	await db.collection('outfits').deleteMany({ ownerId: { $in: userIds } });
	await db.collection('items').deleteMany({ ownerId: { $in: userIds } });
	await db.collection('images').deleteMany({ ownerId: { $in: userIds } });
	await db.collection('users').deleteMany({ _id: { $in: users.map((user) => user._id) } });
}

// ---------------------------------------------------------------------------
// Ablauf
// ---------------------------------------------------------------------------

async function seed() {
	const wardrobeUsers = Object.keys(WARDROBES);
	const allNames = [...wardrobeUsers, ...VOTERS];

	console.log('1/6  Alte Demo-Daten löschen …');
	await removeDemoData(allNames.map((name) => NICKNAMES[name]));

	console.log('2/6  Demo-User anlegen …');
	const userIds = {}; // Kurzname (z. B. 'Lena') -> ID
	for (const name of allNames) {
		const nickname = NICKNAMES[name];
		const result = await db.collection('users').insertOne({
			nickname,
			nicknameLower: nickname.toLowerCase(),
			createdAt: daysAgo(150)
		});
		userIds[name] = result.insertedId.toString();
	}

	console.log('3/6  Teile mit Bildern anlegen …');
	const itemIds = {}; // 'Nickname/Name des Teils' -> ID
	for (const nickname of wardrobeUsers) {
		const ownerId = userIds[nickname];
		for (const [name, category, shape, color, colorName, occasions, seasons, lastDaysAgo, count, ownedDays] of WARDROBES[nickname]) {
			// Bild: selbst gezeichnetes SVG in der gewünschten Farbe
			const svgText = GARMENTS[shape](color);
			const image = await db.collection('images').insertOne({
				ownerId,
				contentType: 'image/svg+xml',
				data: new Binary(Buffer.from(svgText, 'utf-8')),
				createdAt: daysAgo(ownedDays)
			});

			const wornDates = buildWornDates(lastDaysAgo, count, ownedDays);
			const item = await db.collection('items').insertOne({
				ownerId,
				name,
				category,
				color,
				colorName,
				occasions,
				seasons,
				imageId: image.insertedId.toString(),
				transparent: true, // SVGs haben einen transparenten Hintergrund
				wearCount: wornDates.length,
				lastWornAt: wornDates.at(-1) ?? null,
				wornDates,
				createdAt: daysAgo(ownedDays),
				updatedAt: daysAgo(ownedDays)
			});
			itemIds[`${nickname}/${name}`] = item.insertedId.toString();
		}
	}

	console.log('4/6  Outfits anlegen …');
	const outfitIds = {}; // Name des Outfits -> { id, ownerId }
	for (const nickname of wardrobeUsers) {
		const ownerId = userIds[nickname];
		let age = 30; // jedes Outfit ist etwas älter als das vorherige
		for (const [name, pieces, pose, isPublic, wornDaysAgo] of OUTFITS[nickname]) {
			const slots = { kopf: null, oberteil: null, jacke: null, hose: null, schuhe: null, accessoire: null };
			for (const [slot, itemName] of Object.entries(pieces)) {
				slots[slot] = itemIds[`${nickname}/${itemName}`];
				if (!slots[slot]) throw new Error(`Teil «${itemName}» von ${nickname} nicht gefunden`);
			}
			const outfit = await db.collection('outfits').insertOne({
				ownerId,
				name,
				slots,
				pose,
				isPublic,
				wornDates: [...wornDaysAgo].sort((a, b) => b - a).map(daysAgo),
				createdAt: daysAgo(age),
				updatedAt: daysAgo(age)
			});
			outfitIds[name] = { id: outfit.insertedId.toString(), ownerId };
			age -= 6;
		}
	}

	console.log('5/6  Bewertungen anlegen …');
	for (const [outfitName, scores] of Object.entries(RATINGS)) {
		for (const [nickname, score] of Object.entries(scores)) {
			await db.collection('ratings').insertOne({
				outfitId: outfitIds[outfitName].id,
				userId: userIds[nickname],
				score,
				createdAt: daysAgo(3),
				updatedAt: daysAgo(3)
			});
		}
	}

	console.log('6/6  Battles anlegen …');
	for (const [nameA, nameB, votes, hoursAgo, closed] of BATTLES) {
		const a = outfitIds[nameA];
		const b = outfitIds[nameB];
		const voteList = Object.entries(votes).map(([nickname, choice]) => ({
			userId: userIds[nickname],
			choice,
			createdAt: new Date(now - (hoursAgo - 2) * HOUR)
		}));
		const votesA = voteList.filter((vote) => vote.choice === 'A').length;
		const votesB = voteList.length - votesA;
		const createdAt = new Date(now - hoursAgo * HOUR);
		const endsAt = new Date(createdAt.getTime() + 48 * HOUR);

		await db.collection('battles').insertOne({
			outfitAId: a.id,
			outfitBId: b.id,
			userAId: a.ownerId,
			userBId: b.ownerId,
			votes: voteList,
			status: closed ? 'closed' : 'open',
			winner: closed ? (votesA > votesB ? 'A' : votesB > votesA ? 'B' : 'draw') : null,
			endsAt,
			closedAt: closed ? endsAt : null,
			createdAt
		});
	}

	// Indizes: beschleunigen die häufigsten Abfragen und sichern Eindeutigkeit ab.
	await db.collection('users').createIndex({ nicknameLower: 1 }, { unique: true });
	await db.collection('items').createIndex({ ownerId: 1, createdAt: -1 });
	await db.collection('outfits').createIndex({ ownerId: 1, createdAt: -1 });
	await db.collection('ratings').createIndex({ outfitId: 1, userId: 1 }, { unique: true });

	const itemCount = Object.keys(itemIds).length;
	const outfitCount = Object.keys(outfitIds).length;
	console.log(`\nFertig: ${allNames.length} User, ${itemCount} Teile, ${outfitCount} Outfits, ${BATTLES.length} Battles.`);
	console.log('Testzugang: Auf der Start-Seite den Nickname «Dozent» eingeben.');
}

try {
	await seed();
} catch (error) {
	console.error('Seed fehlgeschlagen:', error.message);
	process.exitCode = 1;
} finally {
	await client.close();
}
