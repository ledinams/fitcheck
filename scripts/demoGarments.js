// Selbst gezeichnete Demo-Kleider als SVG (flache Illustrationen, transparenter Hintergrund).
// Jede Funktion bekommt eine Farbe und gibt den SVG-Code als Text zurück.
// KEINE fremden Bilder: Alle Formen sind eigene, einfache Pfade.
//
// Die viewBox jedes Teils hat das gleiche Seitenverhältnis wie seine Zone auf der Puppe
// (siehe Mannequin.svelte) – so sitzen die Teile wie angezogen.

/** Macht eine Farbe heller (amount > 0) oder dunkler (amount < 0). amount: -1 bis 1 */
function shade(hex, amount) {
	const target = amount > 0 ? 255 : 0;
	const mix = Math.abs(amount);
	const channels = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
	return (
		'#' +
		channels
			.map((value) => Math.round(value + (target - value) * mix))
			.map((value) => value.toString(16).padStart(2, '0'))
			.join('')
	);
}

/** Wahrgenommene Helligkeit einer Farbe (0 = schwarz, 1 = weiss). */
function brightness(hex) {
	const [r, g, b] = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
	return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

/**
 * Farben für ein Teil: Grundfarbe, Schattenfarbe und Umrissfarbe.
 * Dunkle Teile bekommen einen HELLEN Umriss, damit man sie auf dem dunklen Hintergrund sieht.
 */
function palette(color) {
	const dark = brightness(color) < 0.25;
	return {
		main: color,
		detail: dark ? shade(color, 0.16) : shade(color, -0.16),
		line: dark ? shade(color, 0.38) : shade(color, -0.34)
	};
}

/** Rahmen um den Inhalt: fertiges SVG-Dokument. */
function svg(width, height, content) {
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width * 4}" height="${height * 4}" stroke-linejoin="round" stroke-linecap="round">${content}</svg>`;
}

// ---------------------------------------------------------------- Oberteile (128 x 132)

export function tshirt(color) {
	const c = palette(color);
	return svg(
		128,
		132,
		`<path d="M48 6 L28 12 L6 50 L26 60 L34 44 L32 126 Q64 131 96 126 L94 44 L102 60 L122 50 L100 12 L80 6 Q64 22 48 6 Z" fill="${c.main}" stroke="${c.line}" stroke-width="3"/>
		<path d="M48 6 Q64 22 80 6" fill="none" stroke="${c.detail}" stroke-width="6"/>
		<path d="M48 6 Q64 22 80 6" fill="none" stroke="${c.line}" stroke-width="2"/>`
	);
}

// Körper mit langen Ärmeln – Grundform für Hoodie, Hemd und Longsleeve
const LONG_BODY =
	'M46 10 L26 16 L12 76 L8 124 L24 128 L31 80 L35 50 L33 126 Q64 131 95 126 L93 50 L97 80 L104 128 L120 124 L116 76 L102 16 L82 10 Q64 30 46 10 Z';

export function hoodie(color) {
	const c = palette(color);
	return svg(
		128,
		132,
		`<path d="M44 14 Q64 -8 84 14 Q64 30 44 14 Z" fill="${c.detail}" stroke="${c.line}" stroke-width="3"/>
		<path d="${LONG_BODY}" fill="${c.main}" stroke="${c.line}" stroke-width="3"/>
		<path d="M44 96 L84 96 L90 120 L38 120 Z" fill="${c.detail}" stroke="${c.line}" stroke-width="2"/>
		<path d="M58 26 V46 M70 26 V46" fill="none" stroke="${c.line}" stroke-width="2.5"/>
		<path d="M9 118 L25 122 M103 122 L119 118" fill="none" stroke="${c.line}" stroke-width="2"/>`
	);
}

export function shirt(color) {
	const c = palette(color);
	return svg(
		128,
		132,
		`<path d="${LONG_BODY}" fill="${c.main}" stroke="${c.line}" stroke-width="3"/>
		<path d="M46 10 L64 28 L52 38 Z M82 10 L64 28 L76 38 Z" fill="${shade(color, 0.22)}" stroke="${c.line}" stroke-width="2.5"/>
		<path d="M64 30 V124" fill="none" stroke="${c.line}" stroke-width="2"/>
		<g fill="${c.line}"><circle cx="64" cy="48" r="2"/><circle cx="64" cy="66" r="2"/><circle cx="64" cy="84" r="2"/><circle cx="64" cy="102" r="2"/></g>
		<path d="M9 118 L25 122 M103 122 L119 118" fill="none" stroke="${c.line}" stroke-width="2"/>`
	);
}

export function longsleeve(color) {
	const c = palette(color);
	return svg(
		128,
		132,
		`<path d="${LONG_BODY}" fill="${c.main}" stroke="${c.line}" stroke-width="3"/>
		<path d="M46 10 Q64 30 82 10" fill="none" stroke="${c.detail}" stroke-width="6"/>
		<path d="M46 10 Q64 30 82 10" fill="none" stroke="${c.line}" stroke-width="2"/>
		<path d="M9 118 L25 122 M103 122 L119 118" fill="none" stroke="${c.line}" stroke-width="2"/>`
	);
}

// ---------------------------------------------------------------- Jacken (144 x 150)
// Zwei Hälften mit einem Spalt in der Mitte: So schaut das Oberteil darunter hervor.

export function bomber(color) {
	const c = palette(color);
	return svg(
		144,
		150,
		`<path d="M54 8 L32 16 L16 80 L10 136 L28 140 L36 88 L40 56 L38 140 L66 140 L66 12 Z" fill="${c.main}" stroke="${c.line}" stroke-width="3"/>
		<path d="M90 8 L112 16 L128 80 L134 136 L116 140 L108 88 L104 56 L106 140 L78 140 L78 12 Z" fill="${c.main}" stroke="${c.line}" stroke-width="3"/>
		<path d="M38 129 H66 V140 H38 Z M78 129 H106 V140 H78 Z" fill="${c.detail}" stroke="${c.line}" stroke-width="2"/>
		<path d="M11 126 L29 130 L28 140 L10 136 Z M133 126 L115 130 L116 140 L134 136 Z" fill="${c.detail}" stroke="${c.line}" stroke-width="2"/>
		<path d="M54 8 L66 12 L66 26 Q58 18 50 15 Z M90 8 L78 12 L78 26 Q86 18 94 15 Z" fill="${c.detail}" stroke="${c.line}" stroke-width="2"/>
		<path d="M46 96 L58 100" fill="none" stroke="${c.line}" stroke-width="2.5"/>
		<path d="M98 96 L86 100" fill="none" stroke="${c.line}" stroke-width="2.5"/>`
	);
}

export function coat(color) {
	const c = palette(color);
	return svg(
		144,
		150,
		`<path d="M54 8 L32 16 L16 80 L11 132 L29 136 L36 88 L40 56 L36 147 L66 147 L66 12 Z" fill="${c.main}" stroke="${c.line}" stroke-width="3"/>
		<path d="M90 8 L112 16 L128 80 L133 132 L115 136 L108 88 L104 56 L108 147 L78 147 L78 12 Z" fill="${c.main}" stroke="${c.line}" stroke-width="3"/>
		<path d="M54 8 L66 12 L66 50 L48 22 Z M90 8 L78 12 L78 50 L96 22 Z" fill="${shade(color, 0.14)}" stroke="${c.line}" stroke-width="2.5"/>
		<g fill="${c.line}"><circle cx="60" cy="66" r="2.6"/><circle cx="60" cy="90" r="2.6"/><circle cx="60" cy="114" r="2.6"/></g>
		<path d="M42 104 H56 M88 104 H102" fill="none" stroke="${c.line}" stroke-width="2.5"/>`
	);
}

// ---------------------------------------------------------------- Hosen (92 x 188)

export function jeans(color) {
	const c = palette(color);
	return svg(
		92,
		188,
		`<path d="M15 3 L77 3 L80 62 L78 185 L51 185 L47 66 L45 66 L41 185 L14 185 L12 62 Z" fill="${c.main}" stroke="${c.line}" stroke-width="3"/>
		<path d="M14 13 H78 M46 13 V46" fill="none" stroke="${c.line}" stroke-width="2"/>
		<path d="M18 15 Q20 30 33 31 M74 15 Q72 30 59 31" fill="none" stroke="${c.line}" stroke-width="2"/>
		<path d="M15 176 H40 M52 176 H77" fill="none" stroke="${c.detail}" stroke-width="3"/>`
	);
}

export function shorts(color) {
	const c = palette(color);
	return svg(
		92,
		188,
		`<path d="M15 3 L77 3 L83 86 L52 86 L47 52 L45 52 L40 86 L9 86 Z" fill="${c.main}" stroke="${c.line}" stroke-width="3"/>
		<path d="M14 13 H78 M46 13 V40" fill="none" stroke="${c.line}" stroke-width="2"/>
		<path d="M36 13 V24 M56 13 V24" fill="none" stroke="${c.line}" stroke-width="2"/>`
	);
}

// ---------------------------------------------------------------- Schuhe (104 x 38)
// Ein Schuh wird gezeichnet und für den zweiten gespiegelt.

function pairOfShoes(oneShoe) {
	return svg(104, 38, `<g>${oneShoe}</g><g transform="translate(104 0) scale(-1 1)">${oneShoe}</g>`);
}

export function sneakers(color) {
	const c = palette(color);
	return pairOfShoes(
		`<path d="M48 9 L35 7 Q30 18 14 21 Q5 23 5 30 L48 30 Z" fill="${c.main}" stroke="${c.line}" stroke-width="2.5"/>
		<path d="M27 15 L33 19 M22 18 L28 22" fill="none" stroke="${c.line}" stroke-width="2"/>
		<rect x="3.5" y="28.5" width="45.5" height="7.5" rx="3.75" fill="#f4f4f4" stroke="#b9b9c2" stroke-width="2"/>`
	);
}

export function boots(color) {
	const c = palette(color);
	return pairOfShoes(
		`<path d="M48 2 L33 2 L31 15 Q26 21 13 23 Q5 24 5 30 L48 30 Z" fill="${c.main}" stroke="${c.line}" stroke-width="2.5"/>
		<path d="M33 8 H47 M32 14 H47" fill="none" stroke="${c.line}" stroke-width="2"/>
		<rect x="3.5" y="28.5" width="45.5" height="7.5" rx="2.5" fill="${shade(color, -0.45)}" stroke="${c.line}" stroke-width="2"/>`
	);
}

// ---------------------------------------------------------------- Kopf (120 x 84)

export function cap(color) {
	const c = palette(color);
	return svg(
		120,
		84,
		`<path d="M92 52 Q114 52 118 66 Q104 71 90 64 Z" fill="${c.detail}" stroke="${c.line}" stroke-width="3"/>
		<path d="M22 64 Q20 20 60 20 Q100 20 98 64 Z" fill="${c.main}" stroke="${c.line}" stroke-width="3"/>
		<path d="M60 22 Q57 44 60 64 M40 26 Q33 46 36 64" fill="none" stroke="${c.line}" stroke-width="2" opacity="0.7"/>
		<circle cx="60" cy="19" r="4" fill="${c.detail}" stroke="${c.line}" stroke-width="2"/>`
	);
}

export function beanie(color) {
	const c = palette(color);
	return svg(
		120,
		84,
		`<circle cx="60" cy="11" r="9" fill="${shade(color, 0.25)}" stroke="${c.line}" stroke-width="2.5"/>
		<path d="M24 60 Q22 16 60 16 Q98 16 96 60 Z" fill="${c.main}" stroke="${c.line}" stroke-width="3"/>
		<rect x="19" y="52" width="82" height="20" rx="7" fill="${c.detail}" stroke="${c.line}" stroke-width="3"/>
		<path d="M34 56 V68 M47 56 V68 M60 56 V68 M73 56 V68 M86 56 V68" fill="none" stroke="${c.line}" stroke-width="2" opacity="0.8"/>`
	);
}

// ---------------------------------------------------------------- Accessoires (54 x 68)

export function tote(color) {
	const c = palette(color);
	return svg(
		54,
		68,
		`<path d="M16 28 Q16 5 27 5 Q38 5 38 28" fill="none" stroke="${c.line}" stroke-width="3.5"/>
		<rect x="5" y="24" width="44" height="40" rx="5" fill="${c.main}" stroke="${c.line}" stroke-width="3"/>
		<path d="M19 38 H35 M19 45 H30" fill="none" stroke="${c.line}" stroke-width="2.5"/>`
	);
}

export function sunglasses(color) {
	const c = palette(color);
	return svg(
		54,
		68,
		`<rect x="3" y="25" width="21" height="17" rx="7" fill="#15151b" stroke="${c.main}" stroke-width="3.5"/>
		<rect x="30" y="25" width="21" height="17" rx="7" fill="#15151b" stroke="${c.main}" stroke-width="3.5"/>
		<path d="M24 31 Q27 27 30 31" fill="none" stroke="${c.main}" stroke-width="3.5"/>
		<path d="M8 30 L13 30 M35 30 L40 30" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.55"/>`
	);
}

export function watch(color) {
	const c = palette(color);
	return svg(
		54,
		68,
		`<rect x="19" y="4" width="16" height="60" rx="6" fill="${c.main}" stroke="${c.line}" stroke-width="3"/>
		<circle cx="27" cy="34" r="16" fill="#f4f4f4" stroke="${c.line}" stroke-width="3.5"/>
		<path d="M27 34 V24 M27 34 L34 38" fill="none" stroke="#22222a" stroke-width="3"/>
		<circle cx="27" cy="34" r="2" fill="#22222a"/>`
	);
}

// Zum Nachschlagen im Seed-Script: Name der Form -> Zeichen-Funktion
export const GARMENTS = {
	tshirt,
	hoodie,
	shirt,
	longsleeve,
	bomber,
	coat,
	jeans,
	shorts,
	sneakers,
	boots,
	cap,
	beanie,
	tote,
	sunglasses,
	watch
};
