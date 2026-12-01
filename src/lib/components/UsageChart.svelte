<script>
	// Liniendiagramm «Nutzungsquote im Zeitverlauf» – selbst gebaut mit SVG + HTML,
	// ohne Chart-Library.
	//
	// Aufbau:
	// - Ein SVG zeichnet Gitterlinien, Fläche und Linie. Es wird einfach auf die Breite
	//   gestreckt (viewBox 0–100), so ist das Diagramm automatisch responsive.
	// - Punkte, Achsen-Beschriftung und Tooltip sind normales HTML, in Prozent positioniert –
	//   so bleibt die Schrift auf jedem Bildschirm gleich gross und scharf.
	// - Hover: Eine senkrechte Linie springt zum nächsten Messpunkt und zeigt den Wert.
	//   Dieselben Werte stehen auch in der Tabelle unter dem Diagramm (nichts ist nur per Hover erreichbar).
	import { formatDate } from '#lib/dates.js';

	let { points } = $props(); // [{ date, rate }] – älteste zuerst, rate in Prozent (0–100)

	const TICKS = [0, 25, 50, 75, 100]; // Beschriftung der y-Achse

	let active = $state(null); // Index des hervorgehobenen Punkts (oder null)
	let plot = $state(); // das Zeichenfeld (bind:this)

	// Position eines Punkts in Prozent: x von links, y von oben (100 % Quote = ganz oben)
	const xOf = (index) => (points.length === 1 ? 50 : (index / (points.length - 1)) * 100);
	const yOf = (rate) => 100 - rate;

	// SVG-Pfade: Linie durch alle Punkte, und dieselbe Form bis zur Grundlinie als Fläche
	let linePath = $derived(
		points.map((point, index) => `${index === 0 ? 'M' : 'L'}${xOf(index)} ${yOf(point.rate)}`).join(' ')
	);
	let areaPath = $derived(`${linePath} L${xOf(points.length - 1)} 100 L${xOf(0)} 100 Z`);

	let last = $derived(points.at(-1));

	// Kurzes Datum für die x-Achse, z. B. «14.11.»
	const shortDate = (date) => formatDate(date).slice(0, 6);

	// Maus/Finger bewegt sich: den Messpunkt suchen, der am nächsten bei der x-Position liegt.
	function onPointerMove(event) {
		const box = plot.getBoundingClientRect();
		const ratio = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
		active = Math.round(ratio * (points.length - 1));
	}
</script>

<figure class="chart">
	<!-- Beschreibung für Screenreader (muss das erste Element in <figure> sein) -->
	<figcaption class="visually-hidden">
		Liniendiagramm: Anteil der Teile, die in den jeweils letzten 30 Tagen getragen wurden, pro Woche.
	</figcaption>

	<div class="frame">
		<!-- y-Achse -->
		<div class="y-axis" aria-hidden="true">
			{#each TICKS as tick (tick)}
				<span style="top:{yOf(tick)}%">{tick} %</span>
			{/each}
		</div>

		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div class="plot" bind:this={plot} onpointermove={onPointerMove} onpointerleave={() => (active = null)}>
			<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
				{#each TICKS as tick (tick)}
					<line class="grid" x1="0" x2="100" y1={yOf(tick)} y2={yOf(tick)} />
				{/each}
				<path class="area" d={areaPath} />
				<path class="line" d={linePath} />
			</svg>

			<!-- senkrechte Hilfslinie beim hervorgehobenen Punkt -->
			{#if active !== null}
				<span class="crosshair" style="left:{xOf(active)}%" aria-hidden="true"></span>
			{/if}

			<!-- Messpunkte: als Buttons, damit sie auch per Tastatur (Tab) erreichbar sind -->
			{#each points as point, index (index)}
				<button
					type="button"
					class="hit"
					class:active={active === index}
					style="left:{xOf(index)}%;top:{yOf(point.rate)}%"
					aria-label="{formatDate(point.date)}: {point.rate} Prozent"
					onfocus={() => (active = index)}
					onblur={() => (active = null)}
				>
					<span class="dot"></span>
				</button>
			{/each}

			<!-- Beschriftung nur am letzten Punkt (aktueller Wert) -->
			{#if last && active === null}
				<span class="end-label" style="top:{yOf(last.rate)}%">{last.rate} %</span>
			{/if}

			<!-- Tooltip: Wert gross, Datum klein -->
			{#if active !== null}
				<div
					class="tooltip-box"
					class:flip={xOf(active) > 60}
					style="left:{xOf(active)}%;top:{yOf(points[active].rate)}%"
					role="status"
				>
					<strong>{points[active].rate} %</strong>
					<span>{formatDate(points[active].date)}</span>
				</div>
			{/if}
		</div>

		<!-- x-Achse: erstes, mittleres und letztes Datum (mehr würde sich überlappen) -->
		<div class="x-axis" aria-hidden="true">
			{#each points as point, index (index)}
				{#if index === 0 || index === points.length - 1 || (points.length > 4 && index === Math.floor((points.length - 1) / 2))}
					<span style="left:{xOf(index)}%">{shortDate(point.date)}</span>
				{/if}
			{/each}
		</div>
	</div>

	<!-- Dieselben Zahlen als Tabelle (barrierefreie Alternative zum Diagramm) -->
	<details class="table-view">
		<summary>Als Tabelle anzeigen</summary>
		<table class="table table-sm mb-0">
			<thead>
				<tr>
					<th scope="col">Stichtag</th>
					<th scope="col" class="text-end">Nutzungsquote</th>
				</tr>
			</thead>
			<tbody>
				{#each points as point, index (index)}
					<tr>
						<td>{formatDate(point.date)}</td>
						<td class="text-end">{point.rate} %</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</details>
</figure>

<style>
	.chart {
		margin: 0;
	}

	/* Raster: links die y-Achse, rechts das Zeichenfeld, darunter die x-Achse */
	.frame {
		display: grid;
		grid-template-columns: 3rem minmax(0, 1fr);
		grid-template-rows: 200px 1.6rem;
		padding: 0.6rem 2.8rem 0 0; /* rechts Platz für die End-Beschriftung */
	}

	.y-axis,
	.x-axis {
		position: relative;
		font-size: 0.72rem;
		color: var(--fc-muted);
		font-variant-numeric: tabular-nums; /* Ziffern gleich breit: Achsenwerte stehen bündig */
	}

	.y-axis span {
		position: absolute;
		right: 0.6rem;
		transform: translateY(-50%);
		white-space: nowrap;
	}

	.x-axis {
		grid-column: 2;
	}

	.x-axis span {
		position: absolute;
		top: 0.55rem;
		transform: translateX(-50%);
		white-space: nowrap;
	}

	.plot {
		position: relative;
		touch-action: pan-y; /* vertikales Scrollen der Seite bleibt möglich */
	}

	svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		overflow: visible;
	}

	/* vector-effect: Die Linien bleiben gleich dick, obwohl das SVG gestreckt wird */
	.grid {
		stroke: rgba(255, 255, 255, 0.09);
		stroke-width: 1;
		vector-effect: non-scaling-stroke;
	}

	.line {
		fill: none;
		stroke: var(--fc-accent);
		stroke-width: 2;
		stroke-linejoin: round;
		stroke-linecap: round;
		vector-effect: non-scaling-stroke;
	}

	.area {
		fill: rgba(var(--fc-accent-rgb), 0.1);
	}

	.crosshair {
		position: absolute;
		top: 0;
		bottom: 0;
		width: 1px;
		background: rgba(255, 255, 255, 0.35);
		pointer-events: none;
	}

	/* Klickfläche 28 px (grösser als der sichtbare Punkt), Punkt 10 px mit Ring in Kartenfarbe */
	.hit {
		position: absolute;
		z-index: 2;
		display: grid;
		place-items: center;
		width: 28px;
		height: 28px;
		padding: 0;
		border: 0;
		border-radius: 50%;
		background: transparent;
		transform: translate(-50%, -50%);
	}

	.dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		background: var(--fc-accent);
		box-shadow: 0 0 0 2px var(--fc-card);
		transition: transform 0.12s ease;
	}

	.hit.active .dot {
		transform: scale(1.4);
	}

	.end-label {
		position: absolute;
		left: calc(100% + 0.55rem);
		transform: translateY(-50%);
		font-size: 0.85rem;
		font-weight: 700;
		white-space: nowrap;
	}

	.tooltip-box {
		position: absolute;
		z-index: 3;
		display: flex;
		flex-direction: column;
		padding: 0.4rem 0.65rem;
		border: 1px solid var(--fc-border-strong);
		border-radius: 10px;
		background: #23232e;
		box-shadow: 0 10px 24px rgba(0, 0, 0, 0.5);
		transform: translate(12px, -120%);
		pointer-events: none;
		white-space: nowrap;
	}

	/* rechts im Diagramm klappt der Tooltip nach links, damit er nicht aus dem Feld ragt */
	.tooltip-box.flip {
		transform: translate(calc(-100% - 12px), -120%);
	}

	.tooltip-box strong {
		font-size: 1rem;
	}

	.tooltip-box span {
		font-size: 0.74rem;
		color: var(--fc-muted);
	}

	.table-view {
		margin-top: 0.75rem;
		font-size: 0.85rem;
	}

	.table-view summary {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		color: var(--fc-muted);
		cursor: pointer;
	}

	.table-view table {
		--bs-table-bg: transparent;
		--bs-table-color: var(--fc-text);
		--bs-table-border-color: var(--fc-border);
		max-width: 320px;
		font-variant-numeric: tabular-nums;
	}
</style>
