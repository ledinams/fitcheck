<script>
	// Die Puppe – das Herzstück von FitCheck.
	//
	// Aufbau:
	// 1. Unten liegt eine selbst gezeichnete SVG-Silhouette (schlicht, geschlechtsneutral).
	// 2. Darüber liegen pro Slot absolut positionierte «Zonen». Die Positionen sind in
	//    Prozent angegeben – so passt alles bei jeder Grösse (responsive).
	// 3. In jeder Zone liegt das Bild des Teils mit object-fit: contain.
	//
	// Props:
	// - items:       { kopf: { name, imageId, transparent } | null, oberteil: ..., ... }
	// - pose:        'standard' | 'hip' | 'walk'
	// - interactive: true = Teile sind antippbar, leere Slots zeigen ein «+» (im Builder)
	// - locked:      { hose: true, ... } = diese Slots zeigen ein Schloss («wird behalten»)
	// - onslotclick: Funktion, die beim Klick auf einen Slot aufgerufen wird
	// - lazy:        Bilder erst laden, wenn sie sichtbar werden (für lange Listen)
	import { CATEGORIES } from '#lib/constants.js';

	let { items = {}, pose = 'standard', interactive = false, locked = {}, onslotclick, lazy = false } = $props();

	// Körperteile der Silhouette als SVG-Pfade (Koordinatensystem 200 x 400).
	// Arme und Beine sind dicke Linien mit runden Enden – so lassen sich die Posen
	// mit wenigen Zahlen verändern.
	const SHAPES = {
		standard: {
			armLeft: 'M68 84 L58 142 L54 198',
			armRight: 'M132 84 L142 142 L146 198',
			legLeft: 'M86 196 L84 284 L83 364',
			legRight: 'M114 196 L116 284 L117 364',
			footLeft: { x: 80, y: 377 },
			footRight: { x: 120, y: 377 }
		},
		hip: {
			armLeft: 'M68 84 L58 142 L54 198',
			armRight: 'M132 84 L160 132 L136 174', // Ellbogen nach aussen, Hand an der Hüfte
			legLeft: 'M86 196 L84 284 L83 364',
			legRight: 'M114 196 L118 284 L122 364',
			footLeft: { x: 80, y: 377 },
			footRight: { x: 126, y: 377 }
		},
		walk: {
			armLeft: 'M68 84 L54 140 L62 194',
			armRight: 'M132 84 L146 140 L140 196',
			legLeft: 'M86 196 L76 284 L66 362', // Beine im Schritt
			legRight: 'M114 196 L124 282 L136 360',
			footLeft: { x: 61, y: 375 },
			footRight: { x: 140, y: 373 }
		}
	};

	// Zonen pro Slot in Prozent der Puppen-Fläche: left / top / width / height.
	const BASE_ZONES = {
		kopf: { left: 35, top: 1.5, width: 30, height: 10.5 },
		oberteil: { left: 18, top: 17.5, width: 64, height: 33 },
		jacke: { left: 14, top: 16.5, width: 72, height: 37.5 }, // über dem Oberteil, etwas breiter
		hose: { left: 27, top: 45.5, width: 46, height: 47 },
		schuhe: { left: 24, top: 89, width: 52, height: 9.5 },
		accessoire: { left: 71, top: 42, width: 27, height: 17 } // seitlich bei der Hand
	};

	// Pro Pose verschieben sich nur einzelne Zonen leicht (keine echte Kleider-Verformung).
	const POSE_ZONES = {
		standard: {},
		hip: { accessoire: { left: 2, top: 42, width: 27, height: 17 } }, // andere Hand ist frei
		walk: {
			hose: { left: 21, top: 45.5, width: 58, height: 47 },
			schuhe: { left: 15, top: 88.5, width: 70, height: 9.5 }
		}
	};

	// Wo das «+» (leerer Slot) oder das Schloss (behaltenes Teil) sitzt: Mittelpunkt in Prozent.
	// Die Punkte liegen bewusst auseinander, damit sich die Symbole nicht überdecken.
	const SPOTS = {
		kopf: { x: 50, y: 7 },
		oberteil: { x: 50, y: 32 },
		jacke: { x: 19, y: 27 },
		hose: { x: 50, y: 58 },
		schuhe: { x: 50, y: 93.5 },
		accessoire: { x: 85, y: 50 }
	};

	// $derived: wird automatisch neu berechnet, sobald sich "pose" ändert.
	let shape = $derived(SHAPES[pose] ?? SHAPES.standard);
	let zones = $derived({ ...BASE_ZONES, ...(POSE_ZONES[pose] ?? {}) });

	// Beschreibung für Screenreader, z. B. «Outfit: Schwarzer Hoodie, Blaue Jeans»
	let description = $derived(
		CATEGORIES.map((category) => items?.[category.id]?.name)
			.filter(Boolean)
			.join(', ')
	);

	// Ein normales Foto (nicht freigestellt) liegt als «Sticker» auf der Puppe. Eine Jacke als
	// Sticker ist nach rechts verschoben (siehe CSS), darum braucht sie eigene Positionen.
	let jacketIsSticker = $derived(Boolean(items?.jacke) && !items.jacke.transparent);

	function boxStyle(box) {
		return `left:${box.left}%;top:${box.top}%;width:${box.width}%;height:${box.height}%`;
	}

	// Antippbare Fläche eines Teils: so gross wie seine Zone. Ausnahme: Trägt die Puppe eine Jacke,
	// gehört dem Oberteil nur der Streifen, in dem man es sieht. Aussen trifft man die Jacke.
	function hitStyle(slot) {
		if (slot === 'oberteil' && items?.jacke) {
			return boxStyle({ ...zones.oberteil, left: jacketIsSticker ? 20 : 39, width: jacketIsSticker ? 25 : 22 });
		}
		return boxStyle(zones[slot]);
	}

	// Position von «+» und Schloss
	function spotStyle(slot) {
		let spot = SPOTS[slot];
		// Bei der Pose «Hüfte» liegt das Accessoire auf der anderen Seite.
		if (slot === 'accessoire' && pose === 'hip') spot = { x: 14, y: 52 };
		if (jacketIsSticker && slot === 'jacke') spot = { x: 67, y: 38 };
		if (jacketIsSticker && slot === 'oberteil') spot = { x: 32, y: 32 };
		return `left:${spot.x}%;top:${spot.y}%`;
	}
</script>

<div
	class="mannequin pose-{pose}"
	role={interactive ? undefined : 'img'}
	aria-label={interactive ? undefined : description ? 'Outfit: ' + description : 'Puppe ohne Teile'}
>
	<!-- Silhouette (eigene Zeichnung) -->
	<svg class="silhouette" viewBox="0 0 200 400" aria-hidden="true">
		<ellipse class="floor" cx="100" cy="384" rx="62" ry="9" />
		<g class="body">
			<ellipse cx="100" cy="40" rx="17" ry="21" />
			<path class="limb" d="M100 58 V76" stroke-width="14" />
			<path
				class="torso"
				d="M70 78 Q100 70 130 78 L125 150 Q128 172 130 192 L70 192 Q72 172 75 150 Z"
			/>
			<path class="limb" d={shape.armLeft} stroke-width="15" />
			<path class="limb" d={shape.armRight} stroke-width="15" />
			<path class="limb" d={shape.legLeft} stroke-width="22" />
			<path class="limb" d={shape.legRight} stroke-width="22" />
			<ellipse cx={shape.footLeft.x} cy={shape.footLeft.y} rx="15" ry="8" />
			<ellipse cx={shape.footRight.x} cy={shape.footRight.y} rx="15" ry="8" />
		</g>
	</svg>

	<!-- Zonen mit den Bildern der Teile -->
	{#each CATEGORIES as category (category.id)}
		{@const item = items?.[category.id]}
		{#if item}
			<div class="zone zone-{category.id}" style={boxStyle(zones[category.id])}>
				<!-- alt leer: Der Name steht schon im aria-label der Puppe bzw. der antippbaren Fläche -->
				<img
					class:sticker={!item.transparent}
					src="/api/images/{item.imageId}"
					alt=""
					loading={lazy ? 'lazy' : 'eager'}
					draggable="false"
				/>
			</div>

			{#if interactive}
				<!-- Durchsichtige Fläche über dem Teil: Antippen heisst «beim Würfeln behalten».
				     aria-pressed teilt Screenreadern mit, ob das Teil gerade behalten wird. -->
				<button
					type="button"
					class="hit hit-{category.id}"
					style={hitStyle(category.id)}
					aria-pressed={Boolean(locked[category.id])}
					aria-label="{item.name} behalten"
					title={locked[category.id] ? `${item.name} wird behalten` : `${item.name} behalten`}
					onclick={() => onslotclick?.(category.id)}
				></button>
				{#if locked[category.id]}
					<span class="lock-badge" style={spotStyle(category.id)} aria-hidden="true">
						<i class="bi bi-lock-fill"></i>
					</span>
				{/if}
			{/if}
		{:else if interactive}
			<!-- Leerer Slot: gestrichelter Kreis mit «+» -->
			<button
				type="button"
				class="plus"
				style={spotStyle(category.id)}
				aria-label="{category.label} auswählen"
				title="{category.label} auswählen"
				onclick={() => onslotclick?.(category.id)}
			>
				<i class="bi bi-plus-lg" aria-hidden="true"></i>
			</button>
		{/if}
	{/each}
</div>

<style>
	.mannequin {
		position: relative;
		width: 100%;
		aspect-ratio: 1 / 2; /* gleiche Form wie das SVG (200 x 400) */
		container-type: inline-size; /* erlaubt Grössen relativ zur Puppen-Breite (cqw) */
	}

	.silhouette {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	/* Die Puppe ist bewusst blass (helles Grau) – so stehen die Kleider im Vordergrund */
	.body {
		fill: #d9d9d5;
		stroke: #d9d9d5;
	}

	.torso {
		stroke-width: 10;
		stroke-linejoin: round;
	}

	.limb {
		fill: none;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	/* weicher Schatten am Boden */
	.floor {
		fill: rgba(0, 0, 0, 0.07);
	}

	/* --- Zonen --- */
	.zone {
		position: absolute;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 0;
		border: 0;
		background: transparent;
	}

	.zone img {
		width: 100%;
		height: 100%;
		object-fit: contain;
		/* leichter Schatten nach unten: das Teil wirkt «angezogen» und hebt sich vom Hintergrund ab */
		filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.14));
		pointer-events: none;
	}

	/* Reihenfolge der Ebenen: Schuhe < Hose < Oberteil < Jacke < Kopf / Accessoire */
	.zone-schuhe {
		z-index: 1;
	}
	.zone-hose {
		z-index: 2;
	}
	.zone-oberteil {
		z-index: 3;
	}
	.zone-jacke {
		z-index: 4;
	}
	.zone-kopf,
	.zone-accessoire {
		z-index: 5;
	}

	/* Nicht freigestellte Fotos: als «Sticker» mit weissem Rand und Schatten */
	.zone img.sticker {
		object-fit: cover;
		border: max(2px, 1.4cqw) solid #ffffff;
		border-radius: max(6px, 4cqw);
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
		filter: none;
	}

	/* Sticker leicht gedreht und versetzt – wirkt wie eine Collage, und die Jacke
	   verdeckt das Oberteil nicht komplett. */
	.zone-kopf img.sticker {
		transform: rotate(-4deg);
	}
	.zone-oberteil img.sticker {
		transform: scale(0.8) rotate(-2deg);
	}
	.zone-jacke img.sticker {
		transform: translate(24%, 10%) scale(0.62) rotate(4deg);
	}
	.zone-hose img.sticker {
		transform: scale(0.92) rotate(1.5deg);
	}
	.zone-accessoire img.sticker {
		transform: rotate(6deg);
	}

	/* --- Antippbare Flächen im Builder --- */
	.hit {
		position: absolute;
		z-index: 6;
		padding: 0;
		border: 0;
		border-radius: 12px;
		background: transparent;
		cursor: pointer;
	}

	/* Das Oberteil liegt unter der Jacke, sein Streifen in der Mitte muss aber antippbar bleiben */
	.hit-oberteil {
		z-index: 7;
	}

	/* Mit der Maus: Das Teil wird leicht hinterlegt, damit man sieht, was man trifft */
	@media (hover: hover) {
		.hit:hover {
			background: rgba(0, 0, 0, 0.05);
		}
	}

	/* Schloss auf einem Teil, das beim Würfeln behalten wird (gleiche Farben wie der Knopf «Behalten») */
	.lock-badge {
		position: absolute;
		z-index: 8;
		transform: translate(-50%, -50%);
		display: grid;
		place-items: center;
		width: 28px;
		height: 28px;
		border: 2px solid #ffffff;
		border-radius: 50%;
		background: var(--fc-ink);
		color: #ffffff;
		font-size: 0.8125rem;
		pointer-events: none;
	}

	/* --- «+» für leere Slots --- */
	.plus {
		position: absolute;
		z-index: 8;
		transform: translate(-50%, -50%);
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border: 1.5px dashed rgba(0, 0, 0, 0.3);
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.85);
		color: var(--fc-ink);
		font-size: 1rem;
		transition:
			border-color 0.15s ease,
			background 0.15s ease;
	}

	.plus:hover {
		border-color: var(--fc-ink);
		background: var(--fc-surface);
	}
</style>
