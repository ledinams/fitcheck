// Tests für die Datums-Helfer (src/lib/dates.js).
// Wichtigster Punkt: «Heute» gilt in Schweizer Zeit, obwohl die Server von Netlify in UTC laufen.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { dayKey, daysSince, formatDate, timeAgoLabel, timeLeftLabel, wornLabel } from '../src/lib/dates.js';

describe('Kalendertag in Schweizer Zeit', () => {
	it('kurz nach Mitternacht ist schon der neue Tag, auch wenn es in UTC noch gestern ist', () => {
		assert.equal(dayKey('2026-12-15T23:30:00Z'), '2026-12-16'); // Winterzeit: 00:30 Uhr in Zürich
		assert.equal(dayKey('2026-07-15T22:30:00Z'), '2026-07-16'); // Sommerzeit: 00:30 Uhr in Zürich
	});

	it('zählt Kalendertage und nicht 24-Stunden-Blöcke', () => {
		// 23:00 Uhr bis 01:00 Uhr am nächsten Tag sind nur zwei Stunden, aber ein Tag Unterschied
		assert.equal(daysSince('2026-12-15T22:00:00Z', new Date('2026-12-16T00:00:00Z')), 1);
	});

	it('rechnet über die Zeitumstellung richtig', () => {
		// Ende der Sommerzeit am 25.10.2026: Dieser Tag hat 25 Stunden
		assert.equal(daysSince('2026-10-24T10:00:00Z', new Date('2026-10-26T10:00:00Z')), 2);
	});

	it('gibt ohne Datum null zurück', () => {
		assert.equal(daysSince(null), null);
	});
});

describe('Beschriftungen', () => {
	const now = new Date('2026-12-16T12:00:00Z');

	it('formatDate schreibt Tag und Monat zweistellig', () => {
		assert.equal(formatDate('2026-02-03T12:00:00Z'), '03.02.2026');
	});

	it('wornLabel nennt heute, gestern und die Anzahl Tage', () => {
		assert.equal(wornLabel(null, now), 'Noch nie getragen');
		assert.equal(wornLabel('2026-12-16T06:00:00Z', now), 'Heute getragen');
		assert.equal(wornLabel('2026-12-15T06:00:00Z', now), 'Gestern getragen');
		assert.equal(wornLabel('2026-12-04T06:00:00Z', now), 'Vor 12 Tagen getragen');
	});

	it('timeAgoLabel passt die Einheit an', () => {
		assert.equal(timeAgoLabel('2026-12-16T11:59:40Z', now), 'gerade eben');
		assert.equal(timeAgoLabel('2026-12-16T11:20:00Z', now), 'vor 40 Min.');
		assert.equal(timeAgoLabel('2026-12-16T09:00:00Z', now), 'vor 3 Std.');
		assert.equal(timeAgoLabel('2026-12-15T09:00:00Z', now), 'gestern');
		assert.equal(timeAgoLabel('2026-12-10T09:00:00Z', now), 'vor 6 Tagen');
	});

	it('timeLeftLabel zeigt Stunden, dann Minuten, dann «beendet»', () => {
		assert.equal(timeLeftLabel('2026-12-17T14:00:00Z', now), 'noch 26 Std.');
		assert.equal(timeLeftLabel('2026-12-16T12:20:00Z', now), 'noch 20 Min.');
		assert.equal(timeLeftLabel('2026-12-16T11:00:00Z', now), 'beendet');
	});
});
