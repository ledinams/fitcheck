// Tests für die Demo-Daten (src/lib/server/demo/). Ein Tippfehler in data.js, z. B. ein falscher
// Name, würde sonst erst in der App auffallen.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { SLOTS } from '../src/lib/constants.js';
import { groupBySlot, isForgotten, shuffleOutfit, usageRate } from '../src/lib/outfitLogic.js';
import { BATTLES, NICKNAMES, OUTFITS, RATINGS, WARDROBES } from '../src/lib/server/demo/data.js';
import { buildDemoDocuments } from '../src/lib/server/demo/reset.js';
import { usageHistory } from '../src/lib/stats.js';

const NOW = new Date('2027-01-15T12:00:00Z');
// Für die Tests genügt der Kurzname als User-ID
const USER_IDS = Object.fromEntries(Object.keys(NICKNAMES).map((name) => [name, name]));
const docs = buildDemoDocuments(USER_IDS, NOW);

const byId = (list) => Object.fromEntries(list.map((doc) => [doc._id.toString(), doc]));
const itemsById = byId(docs.items);
const outfitsById = byId(docs.outfits);
const dozentItems = docs.items.filter((item) => item.ownerId === 'Dozent');

describe('Demo-Daten: Teile und Outfits', () => {
	it('jedes Teil hat ein Bild und eine gültige Kategorie', () => {
		const imageIds = byId(docs.images);
		for (const item of docs.items) {
			assert.ok(imageIds[item.imageId], item.name);
			assert.ok(SLOTS.includes(item.category), item.name);
		}
	});

	it('jedes Teil eines Outfits gibt es, und es steckt im richtigen Slot', () => {
		for (const outfit of docs.outfits) {
			for (const [slot, id] of Object.entries(outfit.slots)) {
				if (id === null) continue;
				assert.equal(itemsById[id]?.category, slot, `${outfit.name}: ${slot}`);
				assert.equal(itemsById[id].ownerId, outfit.ownerId);
			}
			// Diese drei Slots sind Pflicht
			for (const slot of ['oberteil', 'hose', 'schuhe']) assert.ok(outfit.slots[slot], outfit.name);
		}
	});

	it('Tragedaten sind sortiert und liegen zwischen Kauf und heute', () => {
		for (const { name, wornDates, wearCount, lastWornAt, createdAt } of docs.items) {
			const times = wornDates.map((date) => date.getTime());
			assert.deepEqual(times, [...times].sort((a, b) => a - b), name);
			assert.ok(times.every((time) => time <= NOW.getTime() && time >= createdAt.getTime()), name);
			assert.equal(wearCount, wornDates.length, name);
			assert.equal(lastWornAt, wornDates.at(-1) ?? null, name);
		}
	});

	it('wurde ein Outfit getragen, dann auch jedes Teil darin', () => {
		for (const outfit of docs.outfits) {
			for (const date of outfit.wornDates) {
				assert.ok(date >= outfit.createdAt, outfit.name);
				for (const id of Object.values(outfit.slots).filter(Boolean)) {
					const days = itemsById[id].wornDates.map((worn) => worn.getTime());
					assert.ok(days.includes(date.getTime()), `${outfit.name}: ${itemsById[id].name}`);
				}
			}
		}
	});
});

describe('Demo-Daten: Bewertungen und Battles', () => {
	it('bewertet werden nur öffentliche Outfits und nie das eigene', () => {
		for (const rating of docs.ratings) {
			const outfit = outfitsById[rating.outfitId];
			assert.ok(outfit.isPublic, outfit.name);
			assert.notEqual(rating.userId, outfit.ownerId, outfit.name);
			assert.ok(rating.score >= 1 && rating.score <= 5);
		}
	});

	it('in Battles stimmen nur Dritte ab', () => {
		for (const battle of docs.battles) {
			assert.ok(outfitsById[battle.outfitAId].isPublic && outfitsById[battle.outfitBId].isPublic);
			assert.notEqual(battle.userAId, battle.userBId);
			const voters = battle.votes.map((vote) => vote.userId);
			assert.ok(!voters.includes(battle.userAId) && !voters.includes(battle.userBId));
		}
	});

	it('offene Battles laufen noch, und der Dozent kann bei mindestens zwei abstimmen', () => {
		const open = docs.battles.filter((battle) => battle.status === 'open');
		assert.ok(open.every((battle) => battle.endsAt > NOW));
		const canVote = open.filter((battle) => battle.userAId !== 'Dozent' && battle.userBId !== 'Dozent');
		assert.ok(canVote.length >= 2);
	});
});

describe('Demo-Daten: Testzugang «Dozent»', () => {
	it('hat vergessene Teile, und die Nutzung steigt über die letzten acht Wochen', () => {
		assert.equal(dozentItems.length, 15);
		assert.equal(dozentItems.filter((item) => isForgotten(item, NOW)).length, 5);
		assert.equal(usageRate(dozentItems, NOW), 60);
		const history = usageHistory(dozentItems, 8, NOW);
		assert.ok(history.at(-1).rate > history[0].rate);
	});

	it('gewichtetes Würfeln bringt etwa doppelt so viele vergessene Teile wie reiner Zufall', () => {
		const items = dozentItems.map((item) => ({ ...item, _id: item._id.toString() }));
		const slots = groupBySlot(items);
		const forgottenIds = items.filter((item) => isForgotten(item, NOW)).map((item) => item._id);

		/** Würfelt 1000 Outfits und misst den Anteil vergessener Teile. */
		function forgottenShare(weighted) {
			// Einfacher Zufallsgenerator mit festem Startwert: Der Test liefert immer dasselbe Ergebnis
			let seed = 42;
			const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

			const picked = [];
			for (let i = 0; i < 1000; i++) {
				const outfit = shuffleOutfit(slots, {}, { weighted, random, now: NOW });
				picked.push(...Object.values(outfit).filter(Boolean));
			}
			return picked.filter((id) => forgottenIds.includes(id)).length / picked.length;
		}

		const weighted = forgottenShare(true); // rund 72 %
		const plain = forgottenShare(false); // rund 35 % (5 von 15 Teilen sind vergessen)
		assert.ok(weighted > 0.68 && weighted < 0.76, `gewichtet: ${weighted}`);
		assert.ok(plain > 0.31 && plain < 0.39, `reiner Zufall: ${plain}`);
	});

	it('die IDs bleiben bei jedem Zurücksetzen gleich', () => {
		const again = buildDemoDocuments(USER_IDS, new Date('2027-02-01T12:00:00Z'));
		for (const name of Object.keys(docs)) {
			assert.deepEqual(
				again[name].map((doc) => doc._id.toString()),
				docs[name].map((doc) => doc._id.toString())
			);
			const ids = docs[name].map((doc) => doc._id.toString());
			assert.equal(new Set(ids).size, ids.length, `${name}: IDs sind eindeutig`);
		}
	});

	it('es fehlen keine Daten', () => {
		assert.equal(docs.items.length, Object.values(WARDROBES).flat().length);
		assert.equal(docs.outfits.length, Object.values(OUTFITS).flat().length);
		assert.equal(docs.ratings.length, Object.values(RATINGS).flatMap(Object.keys).length);
		assert.equal(docs.battles.length, BATTLES.length);
	});
});
