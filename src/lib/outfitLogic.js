// ---------------------------------------------------------------------------
// Randomizer-Logik von FitCheck («Vergessene Teile zurückholen»)
//
// Alle Funktionen hier sind REINE Funktionen: Sie bekommen Daten hinein und
// geben ein Ergebnis zurück – ohne Datenbank, ohne Browser, ohne Seiteneffekte.
// Deshalb kann man sie einfach testen und erklären.
// ---------------------------------------------------------------------------

import { CATEGORIES, SLOTS, FORGOTTEN_DAYS, MAX_WEIGHT_DAYS } from './constants.js';
import { daysSince } from './dates.js';

// Optionale Slots (Kopf, Jacke, Accessoire) bleiben beim Würfeln mit dieser
// Wahrscheinlichkeit leer – sonst hätte JEDES Outfit eine Mütze und eine Jacke.
export const EMPTY_CHANCE = 0.25;

/**
 * Wie viele Tage wurde ein Teil nicht getragen?
 * - nie getragen  -> 60 (Maximum, damit neue/ungetragene Teile oft vorgeschlagen werden)
 * - sonst         -> Tage seit lastWornAt, höchstens 60
 */
export function daysNotWorn(item, now = new Date()) {
	if (!item.lastWornAt) return MAX_WEIGHT_DAYS;
	return Math.min(daysSince(item.lastWornAt, now), MAX_WEIGHT_DAYS);
}

/**
 * Gewicht eines Teils im Zufall: 1 + Tage seit zuletzt getragen (max. 60).
 * Beispiel: heute getragen -> Gewicht 1, vor 30 Tagen -> 31, nie getragen -> 61.
 * Ein Teil mit Gewicht 61 wird also 61-mal so wahrscheinlich gezogen wie eines mit Gewicht 1.
 * Das «1 +» sorgt dafür, dass auch gerade erst getragene Teile noch eine Chance haben.
 */
export function itemWeight(item, now = new Date()) {
	return 1 + daysNotWorn(item, now);
}

/**
 * Gilt ein Teil als «vergessen» (Gespenst-Symbol)?
 * Ja, wenn es länger als 30 Tage nicht getragen wurde. Bei nie getragenen Teilen
 * zählt das Datum, an dem das Teil erfasst wurde – ein frisch hochgeladenes Teil
 * ist also nicht sofort «vergessen».
 */
export function isForgotten(item, now = new Date()) {
	const reference = item.lastWornAt ?? item.createdAt;
	return daysSince(reference, now) > FORGOTTEN_DAYS;
}

/**
 * Zieht EIN Teil aus einer Liste – gewichtet oder rein zufällig.
 *
 * So funktioniert der gewichtete Zufall (wie ein Glücksrad):
 * 1. Jedes Teil bekommt ein Stück vom Rad, so gross wie sein Gewicht.
 * 2. Wir drehen das Rad: eine Zufallszahl zwischen 0 und der Summe aller Gewichte.
 * 3. Wir gehen die Teile der Reihe nach durch und ziehen ihr Gewicht ab.
 *    Das Teil, bei dem die Zahl unter 0 fällt, hat gewonnen.
 *
 * @param {Array} items    Liste der möglichen Teile
 * @param {object} options weighted: true = «Vergessene Teile zurückholen»,
 *                         random: Zufallsfunktion (für Tests austauschbar), now: aktuelles Datum
 * @returns das gezogene Teil oder null, wenn die Liste leer ist
 */
export function pickWeighted(items, options = {}) {
	const { weighted = true, random = Math.random, now = new Date() } = options;
	if (items.length === 0) return null;

	const weights = items.map((item) => (weighted ? itemWeight(item, now) : 1));
	const total = weights.reduce((sum, weight) => sum + weight, 0);

	let ticket = random() * total;
	for (let i = 0; i < items.length; i++) {
		ticket -= weights[i];
		if (ticket < 0) return items[i];
	}
	return items[items.length - 1]; // Sicherheitsnetz gegen Rundungsfehler
}

/**
 * Passt ein Teil zu den gewählten Filtern (Anlass, Saison)?
 * Teile OHNE Angabe passen immer – so funktioniert der Filter auch,
 * wenn man beim Erfassen nur die Pflichtfelder ausgefüllt hat.
 */
export function matchesFilter(item, filter = {}) {
	const { occasion = '', season = '' } = filter;
	const occasionOk = !occasion || !item.occasions?.length || item.occasions.includes(occasion);
	const seasonOk = !season || !item.seasons?.length || item.seasons.includes(season);
	return occasionOk && seasonOk;
}

/** Sortiert eine Liste von Teilen in ihre Slots: { kopf: [...], oberteil: [...], ... } */
export function groupBySlot(items) {
	const groups = {};
	for (const slot of SLOTS) groups[slot] = [];
	for (const item of items) groups[item.category]?.push(item);
	return groups;
}

/**
 * Würfelt ein ganzes Outfit.
 *
 * @param {object} itemsBySlot  Teile pro Slot, z. B. { oberteil: [...], hose: [...] }
 * @param {object} locked       gesperrte Slots, z. B. { hose: true } -> Hose bleibt gleich
 * @param {object} options      current: aktuelle Auswahl { slot: itemId },
 *                              occasion / season: Filter, weighted: gewichteter Zufall an/aus,
 *                              random / now: für Tests austauschbar
 * @returns {object} neue Auswahl { kopf: itemId | null, oberteil: ..., ... }
 */
export function shuffleOutfit(itemsBySlot, locked = {}, options = {}) {
	const { current = {}, random = Math.random } = options;
	const result = {};

	for (const category of CATEGORIES) {
		const slot = category.id;

		// 1. Gesperrter Slot (Schloss): alles bleibt, wie es ist.
		if (locked[slot]) {
			result[slot] = current[slot] ?? null;
			continue;
		}

		// 2. Optionale Slots dürfen manchmal leer bleiben.
		if (category.optional && random() < EMPTY_CHANCE) {
			result[slot] = null;
			continue;
		}

		// 3. Nur Teile, die zum Filter passen, kommen in die Auswahl ...
		const candidates = (itemsBySlot[slot] ?? []).filter((item) => matchesFilter(item, options));

		// 4. ... und daraus wird (gewichtet) eines gezogen.
		const pick = pickWeighted(candidates, options);
		result[slot] = pick ? pick._id : null;
	}

	return result;
}

/** Alle Teile, die in den letzten 30 Tagen getragen wurden. */
export function recentlyWorn(items, now = new Date()) {
	return items.filter((item) => item.lastWornAt && daysSince(item.lastWornAt, now) <= FORGOTTEN_DAYS);
}

/**
 * Nutzungsquote: Wie viel Prozent der Teile wurden in den letzten 30 Tagen getragen?
 * Leerer Schrank -> 0.
 */
export function usageRate(items, now = new Date()) {
	if (items.length === 0) return 0;
	return Math.round((recentlyWorn(items, now).length / items.length) * 100);
}
