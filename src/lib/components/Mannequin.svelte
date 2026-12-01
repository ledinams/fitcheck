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
	// - interactive: true = Zonen sind klickbar, leere Slots zeigen ein «+» (im Builder)
	// - onslotclick: Funktion, die beim Klick auf einen Slot aufgerufen wird
	// - lazy:        Bilder erst laden, wenn sie sichtbar werden (für lange Listen)
	import { CATEGORIES } from '#lib/constants.js';

	let { items = {}, pose = 'standard', interactive = false, onslotclick, lazy = false } = $props();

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

	// Wo das «+» für einen leeren Slot sitzt (Mittelpunkt in Prozent).
	// Die Punkte liegen bewusst auseinander, damit sich die Knöpfe nicht überdecken.
	const PLUS_SPOTS = {
		kopf: { x: 50, y: 7 },
		oberteil: { x: 50, y: 32 },
		jacke: { x: 19, y: 27 },
		hose: { x: 50, y: 67 },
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

	function zoneStyle(slot) {
		const zone = zones[slot];
		return `left:${zone.left}%;top:${zone.top}%;width:${zone.width}%;height:${zone.height}%`;
	}

	// Position des «+» für einen leeren Slot. Bei der Pose «Hüfte» liegt das Accessoire
	// auf der anderen Seite – das «+» wandert mit.
	function plusStyle(slot) {
		const spot = slot === 'accessoire' && pose === 'hip' ? { x: 14, y: 52 } : PLUS_SPOTS[slot];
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
			{#if interactive}
				<button
					type="button"
					class="zone zone-{category.id}"
					style={zoneStyle(category.id)}
					aria-label="{category.label}: {item.name} – zur Auswahl springen"
					onclick={() => onslotclick?.(category.id)}
				>
					<img
						class:sticker={!item.transparent}
						src="/api/images/{item.imageId}"
						alt=""
						draggable="false"
					/>
				</button>
			{:else}
				<div class="zone zone-{category.id}" style={zoneStyle(category.id)}>
					<!-- alt leer: Die Beschreibung steht schon im aria-label der ganzen Puppe -->
					<img
						class:sticker={!item.transparent}
						src="/api/images/{item.imageId}"
						alt=""
						loading={lazy ? 'lazy' : 'eager'}
						draggable="false"
					/>
				</div>
			{/if}
		{:else if interactive}
			<!-- Leerer Slot: gestrichelter Kreis mit «+» -->
			<button
				type="button"
				class="plus"
				style={plusStyle(category.id)}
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

	button.zone {
		cursor: pointer;
		border-radius: 12px;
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

	/* --- «+» für leere Slots --- */
	.plus {
		position: absolute;
		z-index: 6;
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
