<script>
	// Balken-Liste (Rangliste mit horizontalen Balken) – nur HTML und CSS, keine Chart-Library.
	// Pro Zeile: Bild (optional), Name mit dünnem Balken darunter, Wert rechts.
	// Alle Balken haben EINE Farbe: Die Länge zeigt die Menge, der Name sagt, was es ist.
	//
	// Props:
	// - rows:  [{ key, label, value, valueLabel, sub?, href?, imageId?, transparent? }]
	// - label: Beschreibung des Diagramms für Screenreader
	let { rows, label } = $props();

	// Der längste Balken ist 100 % breit, alle anderen im Verhältnis dazu.
	let max = $derived(Math.max(1, ...rows.map((row) => row.value)));
</script>

<!-- Snippet: Inhalt einer Zeile (wird unten mit oder ohne Link verwendet) -->
{#snippet content(row)}
	{#if row.imageId}
		<span class="thumb fc-image-bg">
			<img class:photo={!row.transparent} src="/api/images/{row.imageId}" alt="" loading="lazy" />
		</span>
	{/if}
	<span class="main">
		<span class="name">{row.label}</span>
		<!-- Schiene (hellgrau) mit Balken (schwarz). --ratio = Anteil am grössten Wert (0 bis 1) -->
		<span class="track">
			<span class="bar" style="--ratio:{row.value / max}"></span>
		</span>
		{#if row.sub}
			<span class="sub">{row.sub}</span>
		{/if}
	</span>
	<span class="value">{row.valueLabel}</span>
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
		gap: 0.25rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.bar-row {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		min-height: 52px;
		padding: 0.35rem 0;
		color: var(--fc-ink);
		text-decoration: none;
	}

	a.bar-row:hover .name,
	a.bar-row:focus-visible .name {
		text-decoration: underline;
	}

	.thumb {
		display: block;
		width: 44px;
		height: 44px;
		flex-shrink: 0;
		border-radius: 11px;
		overflow: hidden;
	}

	.thumb img {
		width: 100%;
		height: 100%;
		object-fit: contain;
		padding: 10%;
	}

	.thumb img.photo {
		object-fit: cover;
		padding: 0;
	}

	.main {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		flex: 1;
		min-width: 0;
	}

	.name {
		font-weight: 500;
		line-height: 1.2;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.sub {
		font-size: 0.8125rem;
		line-height: 1.2;
		color: var(--fc-muted);
	}

	.track {
		display: block;
		height: 4px;
		border-radius: 999px;
		background: var(--fc-card-2);
		overflow: hidden;
	}

	.bar {
		display: block;
		/* Breite = Anteil am grössten Wert. Auch kleine Werte bleiben als kurzer Strich sichtbar. */
		width: calc(100% * var(--ratio));
		min-width: 4px;
		height: 100%;
		border-radius: 999px;
		background: var(--fc-ink);
	}

	.value {
		min-width: 3.2rem;
		font-weight: 600;
		text-align: right;
		white-space: nowrap;
		font-variant-numeric: tabular-nums;
	}
</style>
