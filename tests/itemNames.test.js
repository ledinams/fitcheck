// Tests für die Namensvorschläge beim Erfassen mehrerer Teile (src/lib/itemNames.js)
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { suggestName } from '../src/lib/itemNames.js';

describe('Namensvorschlag', () => {
	it('besteht aus Kategorie und Farbe', () => {
		assert.equal(suggestName('hose', 'Schwarz'), 'Hose schwarz');
	});

	it('«Kopf» heisst im Namen «Kopfbedeckung»', () => {
		assert.equal(suggestName('kopf', 'Grau'), 'Kopfbedeckung grau');
	});

	it('vergebene Namen bekommen die nächste freie Nummer', () => {
		assert.equal(suggestName('hose', 'Blau', ['Hose blau']), 'Hose blau 2');
		assert.equal(suggestName('hose', 'Blau', ['Hose blau', 'Hose blau 2']), 'Hose blau 3');
	});

	it('ohne gültige Kategorie gibt es keinen Vorschlag', () => {
		assert.equal(suggestName('', 'Blau'), '');
		assert.equal(suggestName('raumanzug', 'Blau'), '');
	});
});
