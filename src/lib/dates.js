// Kleine Datums-Helfer (reine Funktionen, laufen auf dem Server UND im Browser).

const DAY_MS = 24 * 60 * 60 * 1000;

// Wir rechnen immer in Schweizer Zeit. Netlify-Server laufen in UTC. Ohne feste
// Zeitzone wäre «heute» zwischen 00:00 und 02:00 Uhr auf dem Server noch «gestern».
export const APP_TIMEZONE = 'Europe/Zurich';

// Das Format 'sv-SE' (Schweden) liefert genau die Schreibweise JJJJ-MM-TT.
// Es wird nur einmal erstellt: Das ist langsam, und die Statistik braucht es tausendfach.
const dayFormat = new Intl.DateTimeFormat('sv-SE', { timeZone: APP_TIMEZONE });

/** Kalendertag als Text 'JJJJ-MM-TT' in Schweizer Zeit (gut zum Vergleichen). */
export function dayKey(date = new Date()) {
	return dayFormat.format(new Date(date));
}

/** Fortlaufende Tagesnummer eines Kalendertags (damit man Tage einfach subtrahieren kann). */
function dayNumber(date) {
	const [year, month, day] = dayKey(date).split('-').map(Number);
	return Math.round(Date.UTC(year, month - 1, day) / DAY_MS);
}

/** Anzahl ganzer Kalendertage zwischen einem Datum und jetzt. Ohne Datum: null. */
export function daysSince(date, now = new Date()) {
	if (!date) return null;
	return Math.max(0, dayNumber(now) - dayNumber(date));
}

/** Datum für die Anzeige, z. B. «14.11.2026». */
export function formatDate(date) {
	return new Intl.DateTimeFormat('de-CH', {
		day: '2-digit',
		month: '2-digit',
		year: 'numeric',
		timeZone: APP_TIMEZONE
	}).format(new Date(date));
}

/** Wochentag und Datum für die Begrüssung, z. B. «Sonntag, 22. November». */
export function formatDay(date = new Date()) {
	return new Intl.DateTimeFormat('de-CH', {
		weekday: 'long',
		day: 'numeric',
		month: 'long',
		timeZone: APP_TIMEZONE
	}).format(new Date(date));
}

/** Wie lange ist etwas her? Z. B. «gerade eben», «vor 2 Std.», «vor 3 Tagen» (für den Feed). */
export function timeAgoLabel(date, now = new Date()) {
	const minutes = Math.floor((now.getTime() - new Date(date).getTime()) / 60000);
	if (minutes < 1) return 'gerade eben';
	if (minutes < 60) return `vor ${minutes} Min.`;

	const hours = Math.floor(minutes / 60);
	if (hours < 24) return `vor ${hours} Std.`;

	const days = Math.floor(hours / 24);
	return days === 1 ? 'gestern' : `vor ${days} Tagen`;
}

/** Kurzer Text für «zuletzt getragen», z. B. «Vor 12 Tagen getragen». */
export function wornLabel(lastWornAt, now = new Date()) {
	const days = daysSince(lastWornAt, now);
	if (days === null) return 'Noch nie getragen';
	if (days === 0) return 'Heute getragen';
	if (days === 1) return 'Gestern getragen';
	return `Vor ${days} Tagen getragen`;
}

/** Restzeit bis zu einem Zeitpunkt, z. B. «noch 5 Std.» (für Battles). */
export function timeLeftLabel(endsAt, now = new Date()) {
	const ms = new Date(endsAt).getTime() - now.getTime();
	if (ms <= 0) return 'beendet';
	const hours = Math.floor(ms / (60 * 60 * 1000));
	if (hours >= 1) return `noch ${hours} Std.`;
	return `noch ${Math.max(1, Math.round(ms / 60000))} Min.`;
}
