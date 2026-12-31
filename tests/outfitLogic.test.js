// Tests für den Randomizer (src/lib/outfitLogic.js).
// Aufruf: npm test. Es braucht kein Zusatzpaket, der Test-Runner ist in Node.js eingebaut.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
	daysNotWorn,
	groupBySlot,
	isForgotten,
	itemWeight,
	matchesFilter,
	pickWeighted,
	shuffleOutfit,
	usageRate
} from '../src/lib/outfitLogic.js';

// Fester Zeitpunkt, damit die Tests an jedem Tag dasselbe Ergebnis liefern
const NOW = new Date('2026-12-16T12:00:00Z');
const daysAgo = (days) => new Date(NOW.getTime() - days * 24 * 60 * 60 * 1000);

/** Ein Teil für die Tests. Nur die Felder, die der Randomizer braucht. */
function item(id, category, lastWornDays, more = {}) {
	return {
		_id: id,
		category,
		lastWornAt: lastWornDays === null ? null : daysAgo(lastWornDays),
		createdAt: daysAgo(100),
		occasions: [],
		seasons: [],
		...more
	};
}

/** Zufallszahlen mit festem Startwert (Mulberry32): zufällig verteilt, aber wiederholbar. */
function seededRandom(seed) {
	return () => {
		seed = (seed + 0x6d2b79f5) | 0;
		let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

describe('Gewicht eines Teils', () => {
	it('beträgt 1 plus die Tage seit dem letzten Tragen', () => {
		assert.equal(itemWeight(item('a', 'hose', 0), NOW), 1);
		assert.equal(itemWeight(item('a', 'hose', 30), NOW), 31);
	});

	it('ist bei 61 gedeckelt', () => {
		assert.equal(itemWeight(item('a', 'hose', 60), NOW), 61);
		assert.equal(itemWeight(item('a', 'hose', 365), NOW), 61);
	});

	it('ist für nie getragene Teile maximal', () => {
		assert.equal(daysNotWorn(item('a', 'hose', null), NOW), 60);
		assert.equal(itemWeight(item('a', 'hose', null), NOW), 61);
	});
});

describe('Vergessene Teile', () => {
	it('beginnen erst nach mehr als 30 Tagen', () => {
		assert.equal(isForgotten(item('a', 'hose', 30), NOW), false);
		assert.equal(isForgotten(item('a', 'hose', 31), NOW), true);
	});

	it('nie getragen zählt ab dem Tag, an dem das Teil erfasst wurde', () => {
		assert.equal(isForgotten(item('neu', 'hose', null, { createdAt: daysAgo(2) }), NOW), false);
		assert.equal(isForgotten(item('alt', 'hose', null, { createdAt: daysAgo(45) }), NOW), true);
	});
});

describe('pickWeighted', () => {
	const worn = item('getragen', 'hose', 0); // Gewicht 1
	const forgotten = item('vergessen', 'hose', 59); // Gewicht 60

	it('gibt bei einer leeren Liste null zurück', () => {
		assert.equal(pickWeighted([]), null);
	});

	it('teilt das Glücksrad nach Gewicht auf', () => {
		// Summe der Gewichte = 61. Nur das erste Einundsechzigstel gehört dem getragenen Teil.
		const pick = (value) => pickWeighted([worn, forgotten], { random: () => value, now: NOW })._id;
		assert.equal(pick(0), 'getragen');
		assert.equal(pick(1 / 61 + 0.0001), 'vergessen');
		assert.equal(pick(0.999999), 'vergessen');
	});

	it('zieht das vergessene Teil in 10 000 Würfen rund 60-mal so oft', () => {
		const random = seededRandom(42);
		let count = 0;
		for (let i = 0; i < 10_000; i++) {
			if (pickWeighted([worn, forgotten], { random, now: NOW })._id === 'vergessen') count++;
		}
		const share = count / 10_000; // erwartet: 60 / 61 = 0.984
		assert.ok(share > 0.975 && share < 0.992, `Anteil war ${share}`);
	});

	it('behandelt alle Teile gleich, wenn der Schalter aus ist', () => {
		const random = seededRandom(7);
		let count = 0;
		for (let i = 0; i < 10_000; i++) {
			if (pickWeighted([worn, forgotten], { random, now: NOW, weighted: false })._id === 'vergessen') count++;
		}
		const share = count / 10_000; // erwartet: 0.5
		assert.ok(share > 0.48 && share < 0.52, `Anteil war ${share}`);
	});
});

describe('Filter für Anlass und Saison', () => {
	const party = item('p', 'oberteil', 5, { occasions: ['Party'], seasons: ['Winter'] });
	const plain = item('x', 'oberteil', 5);

	it('lässt nur passende Teile durch', () => {
		assert.equal(matchesFilter(party, { occasion: 'Party' }), true);
		assert.equal(matchesFilter(party, { occasion: 'Uni' }), false);
		assert.equal(matchesFilter(party, { occasion: 'Party', season: 'Sommer' }), false);
	});

	it('Teile ohne Angabe passen immer', () => {
		assert.equal(matchesFilter(plain, { occasion: 'Uni', season: 'Sommer' }), true);
	});
});

describe('shuffleOutfit', () => {
	const wardrobe = groupBySlot([
		item('cap', 'kopf', 5),
		item('shirt', 'oberteil', 5),
		item('hoodie', 'oberteil', 40),
		item('mantel', 'jacke', 50),
		item('jeans', 'hose', 1),
		item('chino', 'hose', 35),
		item('sneaker', 'schuhe', 1),
		item('boots', 'schuhe', 49, { occasions: ['Party'] })
	]);

	it('behält gesperrte Teile bei jedem Wurf', () => {
		const random = seededRandom(1);
		for (let i = 0; i < 200; i++) {
			const result = shuffleOutfit(wardrobe, { hose: true }, { current: { hose: 'jeans' }, random, now: NOW });
			assert.equal(result.hose, 'jeans');
		}
	});

	it('lässt einen gesperrten leeren Slot leer', () => {
		const random = seededRandom(2);
		for (let i = 0; i < 100; i++) {
			const result = shuffleOutfit(wardrobe, { kopf: true }, { current: { kopf: null }, random, now: NOW });
			assert.equal(result.kopf, null);
		}
	});

	it('füllt Oberteil, Hose und Schuhe immer', () => {
		const random = seededRandom(3);
		for (let i = 0; i < 200; i++) {
			const result = shuffleOutfit(wardrobe, {}, { random, now: NOW });
			assert.ok(result.oberteil && result.hose && result.schuhe);
		}
	});

	it('lässt optionale Slots in rund einem Viertel der Würfe leer', () => {
		const random = seededRandom(4);
		let empty = 0;
		for (let i = 0; i < 4000; i++) {
			if (shuffleOutfit(wardrobe, {}, { random, now: NOW }).jacke === null) empty++;
		}
		const share = empty / 4000;
		assert.ok(share > 0.22 && share < 0.28, `Anteil war ${share}`);
	});

	it('beachtet den Filter und gibt null zurück, wenn nichts passt', () => {
		const onlyParty = { schuhe: wardrobe.schuhe.filter((shoe) => shoe._id === 'boots') };
		const result = shuffleOutfit(onlyParty, {}, { occasion: 'Uni', random: () => 0.9, now: NOW });
		assert.equal(result.schuhe, null);
	});

	it('mischt nie Teile in einen falschen Slot', () => {
		const random = seededRandom(5);
		for (let i = 0; i < 200; i++) {
			const result = shuffleOutfit(wardrobe, {}, { random, now: NOW });
			for (const [slot, id] of Object.entries(result)) {
				if (id) assert.ok(wardrobe[slot].some((candidate) => candidate._id === id));
			}
		}
	});
});

describe('Nutzungsquote', () => {
	it('ist der Anteil der Teile, die in den letzten 30 Tagen getragen wurden', () => {
		const items = [item('a', 'hose', 1), item('b', 'hose', 30), item('c', 'hose', 31), item('d', 'hose', null)];
		assert.equal(usageRate(items, NOW), 50);
	});

	it('ist bei einem leeren Schrank 0', () => {
		assert.equal(usageRate([], NOW), 0);
	});
});
