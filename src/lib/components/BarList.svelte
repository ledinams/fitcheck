<script>
	// Balken-Liste (Rangliste mit horizontalen Balken) – nur HTML und CSS, keine Chart-Library.
	// Pro Zeile: Name links, Balken dahinter, Wert direkt an der Balkenspitze.
	// Alle Balken haben EINE Farbe: Die Länge zeigt die Menge, der Name sagt, was es ist.
	//
	// Props:
	// - rows:  [{ key, label, value, valueLabel, sub?, href?, imageId?, transparent?, emoji? }]
	// - label: Beschreibung des Diagramms für Screenreader
	let { rows, label } = $props();

	// Der längste Balken ist 100 % breit, alle anderen im Verhältnis dazu.
	let max = $derived(Math.max(1, ...rows.map((row) => row.value)));
</script>

<!-- Snippet: Inhalt einer Zeile (wird unten mit oder ohne Link verwendet) -->
{#snippet content(row)}
	<span class="who">
		{#if row.imageId}
			<span class="thumb fc-image-bg">
				<img class:photo={!row.transparent} src="/api/images/{row.imageId}" alt="" loading="lazy" />
			</span>
		{:else if row.emoji}
			<span class="emoji" aria-hidden="true">{row.emoji}</span>
		{/if}
		<span class="text">
			<span class="name">{row.label}</span>
			{#if row.sub}
				<span class="sub">{row.sub}</span>
			{/if}
		</span>
	</span>
	<span class="plot">
		<!-- --ratio = Anteil am grössten Wert (0 bis 1); die Breite rechnet das CSS aus -->
		<span class="bar" style="--ratio:{row.value / max}"></span>
		<span class="value">{row.valueLabel}</span>
	</span>
{/snippet}

<ul class="bars" aria-label={label}>
	{#each rows as row (row.key)}
		<li>
			{#if row.href}
				<a class="bar-row" href={row.href}>{@render content(row)}</a>
			{:else}
				<div class="bar-row">{@render content(row)}</div>
			{/if}
		</li>
	{/each}
</ul>

<style>
	.bars {
		display: grid;
		gap: 0.15rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.bar-row {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		align-items: center;
		gap: 0.35rem 1rem;
		min-height: 44px;
		padding: 0.45rem 0.5rem;
		border-radius: 12px;
		color: var(--fc-text);
		text-decoration: none;
	}

	/* ab Tablet: Name und Balken nebeneinander, alle Balken starten an derselben Linie */
	@media (min-width: 576px) {
		.bar-row {
			grid-template-columns: minmax(0, 13rem) minmax(0, 1fr);
		}
	}

	/* Hover/Fokus: Die Zeile reagiert sichtbar, der Balken wird heller */
	a.bar-row:hover,
	a.bar-row:focus-visible {
		background: rgba(255, 255, 255, 0.05);
	}

	a.bar-row:hover .bar,
	a.bar-row:focus-visible .bar {
		filter: brightness(1.15);
	}

	.who {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		min-width: 0;
	}

	.thumb {
		display: block;
		width: 36px;
		height: 36px;
		flex-shrink: 0;
		border-radius: 9px;
		overflow: hidden;
	}

	.thumb img {
		width: 100%;
		height: 100%;
		object-fit: contain;
		padding: 8%;
	}

	.thumb img.photo {
		object-fit: cover;
		padding: 0;
	}

	.emoji {
		width: 36px;
		flex-shrink: 0;
		font-size: 1.25rem;
		text-align: center;
	}

	.text {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}

	.name {
		font-weight: 600;
		font-size: 0.92rem;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.sub {
		font-size: 0.76rem;
		color: var(--fc-muted);
	}

	.plot {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		min-width: 0;
		/* gemeinsame Grundlinie aller Balken (feine, ruhige Linie) */
		border-left: 1px solid rgba(255, 255, 255, 0.14);
	}

	.bar {
		flex: 0 0 auto;
		/* Platz für die Beschriftung an der Spitze wird von der Breite abgezogen */
		width: calc((100% - 5rem) * var(--ratio));
		min-width: 2px;
		height: 12px;
		/* gerade an der Grundlinie, abgerundet am Ende */
		border-radius: 0 4px 4px 0;
		background: var(--fc-accent);
		transition: filter 0.15s ease;
	}

	/* Der Wert steht in Textfarbe direkt an der Spitze (nicht in der Balkenfarbe) */
	.value {
		font-size: 0.85rem;
		font-weight: 700;
		white-space: nowrap;
	}
</style>
