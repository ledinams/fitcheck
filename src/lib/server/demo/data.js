// Demo-Daten: frei erfundene Profile, Teile, Outfits, Bewertungen und Battles.
// Hier stehen nur die Daten. Wie sie in die Datenbank kommen, steht in reset.js.
//
// Alle Zeitangaben sind «vor x Tagen» (oder Stunden). So passen sie immer zum heutigen Tag.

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

/** Regelmässig getragen: often(1, 3, 4) = vor 1, 4, 7 und 10 Tagen */
const often = (last, gap, count) => Array.from({ length: count }, (_, i) => last + i * gap);

// Angezeigter Nickname pro Demo-User. Die Community-Profile heissen bewusst wie
// Social-Media-Handles: Würde ein Demo-Profil einfach «Lena» heissen, würde eine
// Testperson namens Lena beim Anmelden in diesem Profil landen statt in einem neuen.
// «Dozent» ist der dokumentierte Testzugang.
export const NICKNAMES = {
	Dozent: 'Dozent',
	Lena: 'lena.fits',
	Noah: 'noah.drip',
	// Diese sechs haben keinen Schrank, sie bewerten und stimmen nur ab
	Sam: 'sam_07',
	Kim: 'kim.k',
	Alex: 'alex_b',
	Robin: 'robin.h',
	Jule: 'jule_x',
	Timo: 'timo99'
};

// Ein Teil: [Name, Kategorie, Form (siehe garments.js), Farbe, Farbname, Anlässe, Saisons,
//            im Schrank seit x Tagen, getragen vor x Tagen (Liste)]
//
// Beim Dozenten erzählen die Tragedaten eine kleine Geschichte: Lange trug er fast nur Jeans,
// T-Shirt und Sneaker. In den letzten Wochen kamen Cap, Hoodie, Hemd und Chino zurück.
// Darum steigt seine Nutzung im Diagramm «Verlauf».
export const WARDROBES = {
	Dozent: [
		['Schwarze Cap', 'kopf', 'cap', '#1d1d21', 'Schwarz', [UNI, CHILL, SPORT], [FR, SO], 140, [3, 10, 17, ...often(102, 4, 8)]],
		['Graue Beanie', 'kopf', 'beanie', '#8a8d95', 'Grau', [UNI, CHILL], [HE, WI], 140, [75, 90, 104, 121]],
		['Weisses T-Shirt', 'oberteil', 'tshirt', '#f2f2f0', 'Weiss', [UNI, CHILL, SPORT], [FR, SO], 140, often(1, 6, 22)],
		['Lime Hoodie', 'oberteil', 'hoodie', '#b9e63c', 'Grün', [UNI, CHILL], [FR, HE, WI], 120, [6, 13, 20, 27, 34, ...often(100, 2, 9)]],
		['Blaues Hemd', 'oberteil', 'shirt', '#3f72d6', 'Blau', [JOB, DATE], [], 140, [11, 25, 108, 126]],
		['Schwarzes Longsleeve', 'oberteil', 'longsleeve', '#25252b', 'Schwarz', [PARTY, DATE], [HE, WI], 70, []],
		['Olive Bomberjacke', 'jacke', 'bomber', '#66733f', 'Oliv', [UNI, PARTY], [FR, HE], 130, [12, 26, ...often(100, 5, 6)]],
		['Camel Mantel', 'jacke', 'coat', '#b98a55', 'Beige', [JOB, DATE], [HE, WI], 140, [88, 109, 131]],
		['Blaue Jeans', 'hose', 'jeans', '#42629a', 'Blau', [], [], 140, often(2, 4, 31)],
		['Beige Chino', 'hose', 'jeans', '#cdb891', 'Beige', [JOB, DATE, UNI], [FR, SO, HE], 140, [18, 32, 101, 115, 129]],
		['Schwarze Shorts', 'hose', 'shorts', '#26262b', 'Schwarz', [SPORT, CHILL], [SO], 140, often(96, 5, 8)],
		['Weisse Sneaker', 'schuhe', 'sneakers', '#f4f4f2', 'Weiss', [], [], 140, often(1, 3, 40)],
		['Schwarze Boots', 'schuhe', 'boots', '#2c2624', 'Schwarz', [PARTY, DATE, JOB], [HE, WI], 140, often(62, 11, 7)],
		['Tote Bag', 'accessoire', 'tote', '#e8e0cf', 'Beige', [UNI], [], 100, [9, 16, 30, ...often(82, 3, 6)]],
		['Sonnenbrille', 'accessoire', 'sunglasses', '#d9a441', 'Gelb', [CHILL, DATE], [SO], 8, []]
	],
	Lena: [
		['Pinke Beanie', 'kopf', 'beanie', '#ff5c9d', 'Pink', [UNI, CHILL], [HE, WI], 120, often(4, 12, 9)],
		['Weisse Cap', 'kopf', 'cap', '#f0f0ee', 'Weiss', [SPORT, CHILL], [SO], 120, often(66, 18, 3)],
		['Schwarzes T-Shirt', 'oberteil', 'tshirt', '#232329', 'Schwarz', [], [], 120, often(2, 4, 25)],
		['Flieder Hoodie', 'oberteil', 'hoodie', '#b79cf2', 'Violett', [UNI, CHILL], [FR, HE, WI], 110, often(5, 7, 14)],
		['Weisse Bluse', 'oberteil', 'shirt', '#f5f3ee', 'Weiss', [JOB, DATE], [], 120, often(38, 20, 4)],
		['Rotes Longsleeve', 'oberteil', 'longsleeve', '#d8343c', 'Rot', [PARTY, DATE], [], 120, often(52, 22, 3)],
		['Schwarze Bomberjacke', 'jacke', 'bomber', '#222228', 'Schwarz', [PARTY, UNI], [FR, HE], 120, often(7, 9, 12)],
		['Hellblauer Mantel', 'jacke', 'coat', '#9fc4ea', 'Hellblau', [JOB, DATE], [HE, WI], 120, often(44, 38, 2)],
		['Hellblaue Jeans', 'hose', 'jeans', '#8fb2de', 'Hellblau', [], [], 120, often(3, 5, 21)],
		['Schwarze Cargo', 'hose', 'jeans', '#2a2a30', 'Schwarz', [PARTY, UNI], [], 90, often(10, 8, 10)],
		['Beige Shorts', 'hose', 'shorts', '#d8c7a4', 'Beige', [CHILL, SPORT], [SO], 120, often(88, 6, 5)],
		['Pinke Sneaker', 'schuhe', 'sneakers', '#ff7fb2', 'Pink', [PARTY, CHILL], [], 100, often(5, 7, 13)],
		['Weisse Sneaker', 'schuhe', 'sneakers', '#f4f4f2', 'Weiss', [], [], 120, often(2, 3, 30)],
		['Schwarze Tasche', 'accessoire', 'tote', '#28282e', 'Schwarz', [UNI, JOB], [], 120, often(6, 7, 16)],
		['Goldene Uhr', 'accessoire', 'watch', '#d7b256', 'Gelb', [DATE, PARTY], [], 120, often(33, 21, 4)]
	],
	Noah: [
		['Navy Cap', 'kopf', 'cap', '#27365f', 'Navy', [UNI, SPORT], [FR, SO], 130, often(2, 7, 18)],
		['Orange Beanie', 'kopf', 'beanie', '#f0872e', 'Orange', [CHILL], [WI], 130, often(61, 34, 2)],
		['Graues T-Shirt', 'oberteil', 'tshirt', '#9a9da6', 'Grau', [SPORT, CHILL, UNI], [], 130, often(1, 4, 28)],
		['Navy Hoodie', 'oberteil', 'hoodie', '#2b3a66', 'Navy', [UNI, CHILL], [HE, WI], 130, often(8, 7, 17)],
		['Kariertes Hemd', 'oberteil', 'shirt', '#b6463c', 'Rot', [DATE, UNI], [HE], 130, often(47, 27, 3)],
		['Weisses Longsleeve', 'oberteil', 'longsleeve', '#f1f1ee', 'Weiss', [SPORT], [FR, HE], 80, often(15, 9, 7)],
		['Blaue Bomberjacke', 'jacke', 'bomber', '#2f66c9', 'Blau', [UNI, PARTY], [FR, HE], 130, often(9, 11, 11)],
		['Grauer Mantel', 'jacke', 'coat', '#6f737d', 'Grau', [JOB], [WI], 130, often(70, 30, 2)],
		['Schwarze Jeans', 'hose', 'jeans', '#29292f', 'Schwarz', [], [], 130, often(2, 3, 33)],
		['Olive Cargo', 'hose', 'jeans', '#6c7745', 'Oliv', [UNI, CHILL], [], 110, often(13, 10, 9)],
		['Navy Shorts', 'hose', 'shorts', '#2b3a66', 'Navy', [SPORT], [SO], 130, often(92, 6, 6)],
		['Türkise Sneaker', 'schuhe', 'sneakers', '#2fb6b0', 'Türkis', [SPORT, CHILL], [], 100, often(4, 6, 15)],
		['Braune Boots', 'schuhe', 'boots', '#7a4f31', 'Braun', [DATE, JOB], [HE, WI], 130, often(39, 18, 5)],
		['Schwarze Uhr', 'accessoire', 'watch', '#26262c', 'Schwarz', [], [], 130, often(1, 2, 45)],
		['Grüne Tasche', 'accessoire', 'tote', '#3f9a5c', 'Grün', [UNI], [], 50, []]
	]
};

// Ein Outfit: [Name, { Slot: Name des Teils }, Pose, öffentlich?, erstellt vor x Tagen, getragen vor x Tagen (Liste)]
export const OUTFITS = {
	Dozent: [
		['Uni Fit #1', { kopf: 'Schwarze Cap', oberteil: 'Lime Hoodie', hose: 'Blaue Jeans', schuhe: 'Weisse Sneaker', accessoire: 'Tote Bag' }, 'standard', true, 30, [20, 6]],
		['Büro clean', { oberteil: 'Blaues Hemd', jacke: 'Camel Mantel', hose: 'Beige Chino', schuhe: 'Schwarze Boots' }, 'hip', true, 24, []],
		['Sommer Chill', { oberteil: 'Weisses T-Shirt', hose: 'Schwarze Shorts', schuhe: 'Weisse Sneaker', accessoire: 'Sonnenbrille' }, 'walk', false, 7, []],
		['Party Fit #4', { oberteil: 'Schwarzes Longsleeve', jacke: 'Olive Bomberjacke', hose: 'Blaue Jeans', schuhe: 'Schwarze Boots' }, 'standard', false, 4, []]
	],
	Lena: [
		['Pink Friday', { kopf: 'Pinke Beanie', oberteil: 'Schwarzes T-Shirt', jacke: 'Schwarze Bomberjacke', hose: 'Hellblaue Jeans', schuhe: 'Pinke Sneaker' }, 'hip', true, 21, [19, 5]],
		['Lila Laune', { oberteil: 'Flieder Hoodie', hose: 'Schwarze Cargo', schuhe: 'Weisse Sneaker', accessoire: 'Schwarze Tasche' }, 'standard', true, 14, [10]],
		['Date Night', { oberteil: 'Rotes Longsleeve', jacke: 'Hellblauer Mantel', hose: 'Hellblaue Jeans', schuhe: 'Weisse Sneaker', accessoire: 'Goldene Uhr' }, 'walk', true, 2, []],
		['Sommer am See', { kopf: 'Weisse Cap', oberteil: 'Schwarzes T-Shirt', hose: 'Beige Shorts', schuhe: 'Pinke Sneaker' }, 'standard', false, 60, []]
	],
	Noah: [
		['Navy Gang', { kopf: 'Navy Cap', oberteil: 'Navy Hoodie', hose: 'Schwarze Jeans', schuhe: 'Türkise Sneaker', accessoire: 'Schwarze Uhr' }, 'standard', true, 25, [22, 8]],
		['Blue Monday', { oberteil: 'Graues T-Shirt', jacke: 'Blaue Bomberjacke', hose: 'Olive Cargo', schuhe: 'Türkise Sneaker' }, 'walk', true, 16, [13]],
		['Herbst-Date', { oberteil: 'Kariertes Hemd', jacke: 'Grauer Mantel', hose: 'Schwarze Jeans', schuhe: 'Braune Boots' }, 'hip', true, 5, []],
		['Gym Run', { oberteil: 'Weisses Longsleeve', hose: 'Navy Shorts', schuhe: 'Türkise Sneaker' }, 'walk', false, 40, [15]]
	]
};

// Bewertungen: Outfit -> { User: Flammen (1 bis 5) }
export const RATINGS = {
	'Uni Fit #1': { Lena: 5, Noah: 4, Sam: 4, Kim: 5, Alex: 4 },
	'Büro clean': { Lena: 4, Sam: 3, Robin: 4 },
	'Pink Friday': { Noah: 5, Sam: 5, Kim: 4, Alex: 5, Robin: 5, Jule: 4 },
	'Lila Laune': { Noah: 4, Kim: 3, Timo: 4 },
	'Date Night': { Sam: 4, Jule: 5 },
	'Navy Gang': { Lena: 4, Sam: 4, Kim: 5, Timo: 3 },
	'Blue Monday': { Lena: 3, Alex: 4, Robin: 3, Jule: 4 },
	'Herbst-Date': { Lena: 5, Timo: 4 }
};

// Battles: [Outfit A, Outfit B, Stimmen { User: 'A' | 'B' }, gestartet vor x Stunden, beendet?]
export const BATTLES = [
	// offen: Dozent und neue Profile können bei beiden abstimmen
	['Pink Friday', 'Navy Gang', { Sam: 'A', Kim: 'B', Alex: 'A', Robin: 'A' }, 18, false],
	['Herbst-Date', 'Lila Laune', { Kim: 'A', Jule: 'B', Timo: 'A' }, 30, false],
	// offen: Der Dozent ist selbst beteiligt (erscheint unter «Meine Battles»)
	['Büro clean', 'Date Night', { Sam: 'B', Kim: 'A' }, 8, false],
	// beendet: «Uni Fit #1» hat gewonnen (Krone)
	['Uni Fit #1', 'Blue Monday', { Lena: 'A', Sam: 'A', Kim: 'A', Alex: 'B', Robin: 'A', Jule: 'B', Timo: 'A' }, 72, true]
];
