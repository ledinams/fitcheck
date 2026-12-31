// Tests für die Auswertungen der Statistik-Seite (src/lib/stats.js)
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { countByCategory, shelfWarmers, topWorn, usageHistory, usageRateAt } from '../src/lib/stats.js';

const NOW = new Date('2026-12-16T12:00:00Z');
const daysAgo = (days) => new Date(NOW.getTime() - days * 24 * 60 * 60 * 1000);

/** Teil mit Tragehistorie: "worn" sind die Tage vor heute, an denen es getragen wurde (älteste zuerst). */
function item(id, worn, ownedDays = 100, category = 'hose') {
	const wornDates = worn.map(daysAgo);
	return {
		_id: id,
		category,
		wearCount: wornDates.length,
		wornDates,
		lastWornAt: wornDates.at(-1) ?? null,
		createdAt: daysAgo(ownedDays)
	};
}

describe('topWorn', () => {
	it('sortiert nach Tragezähler und lässt nie getragene Teile weg', () => {
		const items = [item('a', [3]), item('b', []), item('c', [9, 5, 1]), item('d', [8, 2])];
		assert.deepEqual(
			topWorn(items).map((entry) => entry._id),
			['c', 'd', 'a']
		);
	});

	it('zeigt höchstens so viele Teile wie verlangt', () => {
		const items = Array.from({ length: 8 }, (_, index) => item('t' + index, [index + 1]));
		assert.equal(topWorn(items, 5).length, 5);
	});
});

describe('shelfWarmers (vergessene Teile)', () => {
	it('enthält nur Teile mit mehr als 30 Tagen Pause, die längste Pause zuerst', () => {
		const items = [item('a', [31]), item('b', [30]), item('c', [90]), item('neu', [], 3), item('alt', [], 60)];
		const result = shelfWarmers(items, NOW);
		assert.deepEqual(
			result.map((entry) => [entry._id, entry.idleDays]),
			[
				['c', 90],
				['alt', 60],
				['a', 31]
			]
		);
	});
});

describe('Nutzungsquote im Zeitverlauf', () => {
	it('zählt an einem Stichtag nur Teile, die es damals schon gab', () => {
		const items = [item('a', [40], 100), item('b', [5], 10)];
		assert.equal(usageRateAt(items, daysAgo(35)), 100); // nur a existierte und war 5 Tage vorher getragen
		assert.equal(usageRateAt(items, NOW), 50); // a ist vergessen, b wurde getragen
	});

	it('gibt null zurück, wenn der Schrank noch leer war', () => {
		assert.equal(usageRateAt([item('a', [1], 5)], daysAgo(50)), null);
	});

	it('liefert einen Punkt pro Woche und überspringt Wochen ohne Teile', () => {
		assert.equal(usageHistory([item('a', [1], 100)], 8, NOW).length, 8);
		assert.equal(usageHistory([item('a', [1], 15)], 8, NOW).length, 3);
	});
});

describe('countByCategory', () => {
	it('nennt alle sechs Kategorien, die grösste zuerst', () => {
		const items = [item('a', [], 1, 'schuhe'), item('b', [], 1, 'schuhe'), item('c', [], 1, 'kopf')];
		const result = countByCategory(items);
		assert.equal(result.length, 6);
		assert.equal(result[0].id, 'schuhe');
		assert.equal(result[0].count, 2);
	});
});
