<script>
	// Statistik: Was trage ich wirklich – und was hängt nur im Schrank?
	import { wornLabel } from '#lib/dates.js';
	import BarList from '#lib/components/BarList.svelte';
	import EmptyState from '#lib/components/EmptyState.svelte';
	import UsageChart from '#lib/components/UsageChart.svelte';

	let { data } = $props();

	// Zeilen für die Balken-Listen vorbereiten
	let topRows = $derived(
		data.top.map((item) => ({
			key: item._id,
			label: item.name,
			sub: wornLabel(item.lastWornAt),
			value: item.wearCount,
			valueLabel: `${item.wearCount}×`,
			href: `/closet/${item._id}`,
			imageId: item.imageId,
			transparent: item.transparent
		}))
	);

	let categoryRows = $derived(
		data.categories.map((category) => ({
			key: category.id,
			label: category.label,
			emoji: category.emoji,
			value: category.count,
			valueLabel: `${category.count} ${category.count === 1 ? 'Teil' : 'Teile'}`
		}))
	);
</script>

<svelte:head>
	<title>Statistik – FitCheck</title>
</svelte:head>

<p class="fc-label mb-1">Dein Schrank in Zahlen</p>
<h1 class="mb-4">Statistik</h1>

{#if data.itemCount === 0}
	<EmptyState
		title="Noch keine Zahlen"
		text="Sobald du Teile im Schrank hast und Outfits als «Heute getragen» markierst, siehst du hier, was du wirklich trägst."
		href="/closet/new"
		cta="Erstes Teil hinzufügen"
	/>
{:else}
	<!-- Kennzahlen -->
	<dl class="tiles">
		<div class="fc-card tile">
			<dt class="fc-label">Nutzungsquote</dt>
			<dd>{data.usageRate}<small>%</small></dd>
			<p class="note">
				{#if data.usageChange === null || data.usageChange === 0}
					der Teile in den letzten 30 Tagen getragen
				{:else}
					<!-- Richtung als Pfeil UND Text (nicht nur über Farbe) -->
					<i class="bi {data.usageChange > 0 ? 'bi-arrow-up-right' : 'bi-arrow-down-right'}" aria-hidden="true"></i>
					{data.usageChange > 0 ? '+' : '−'}{Math.abs(data.usageChange)} Punkte in 8 Wochen
				{/if}
			</p>
		</div>
		<div class="fc-card tile">
			<dt class="fc-label">Schrankhüter</dt>
			<dd>{data.warmerCount}</dd>
			<p class="note">seit über 30 Tagen nicht getragen</p>
		</div>
		<div class="fc-card tile">
			<dt class="fc-label">Nie getragen</dt>
			<dd>{data.neverWornCount}</dd>
			<p class="note">von {data.itemCount} {data.itemCount === 1 ? 'Teil' : 'Teilen'}</p>
		</div>
		<div class="fc-card tile">
			<dt class="fc-label">Getragen total</dt>
			<dd>{data.totalWears}<small>×</small></dd>
			<p class="note">alle Teile zusammen</p>
		</div>
	</dl>

	<div class="panels">
		<!-- Nutzungsquote im Zeitverlauf -->
		<section class="fc-card panel wide" aria-labelledby="usage-title">
			<h2 id="usage-title">Nutzungsquote im Zeitverlauf</h2>
			<p class="lead-text">
				Anteil deiner Teile, die du in den jeweils letzten 30 Tagen getragen hast – ein Messpunkt pro Woche.
			</p>
			{#if data.history.length < 2}
				<p class="text-secondary mb-0">
					Der Verlauf erscheint, sobald dein Schrank mindestens zwei Wochen alt ist.
				</p>
			{:else}
				<UsageChart points={data.history} />
			{/if}
		</section>

		<!-- Top 5 -->
		<section class="fc-card panel" aria-labelledby="top-title">
			<h2 id="top-title">Top 5 – meistgetragen</h2>
			{#if topRows.length === 0}
				<p class="text-secondary mb-0">
					Noch nichts getragen. Öffne ein Outfit und tippe auf «Heute getragen».
				</p>
			{:else}
				<BarList rows={topRows} label="Die fünf meistgetragenen Teile" />
			{/if}
		</section>

		<!-- Verteilung nach Kategorie -->
		<section class="fc-card panel" aria-labelledby="category-title">
			<h2 id="category-title">Teile nach Kategorie</h2>
			<BarList rows={categoryRows} label="Anzahl Teile pro Kategorie" />
		</section>

		<!-- Schrankhüter -->
		<section class="fc-card panel wide" aria-labelledby="warmers-title">
			<div class="fc-section-head">
				<h2 id="warmers-title">
					<span aria-hidden="true">👻</span>
					Schrankhüter
				</h2>
				{#if data.warmerCount > 0}
					<a class="btn btn-primary" href="/builder?shuffle=1">
						<span aria-hidden="true">🎲</span>
						Zurückholen
					</a>
				{/if}
			</div>

			{#if data.warmers.length === 0}
				<p class="text-secondary mb-0">
					<span aria-hidden="true">🙌</span>
					Kein Teil hängt seit über 30 Tagen ungetragen im Schrank. Stark!
				</p>
			{:else}
				<p class="lead-text">
					Diese Teile hast du am längsten nicht getragen. Der Würfel bevorzugt sie automatisch.
				</p>
				<ul class="warmers">
					{#each data.warmers as item (item._id)}
						<li>
							<a class="warmer" href="/closet/{item._id}">
								<span class="thumb fc-image-bg">
									<img class:photo={!item.transparent} src="/api/images/{item.imageId}" alt="" loading="lazy" />
								</span>
								<span class="info">
									<span class="name">{item.name}</span>
									<span class="sub">
										{item.lastWornAt ? `zuletzt getragen vor ${item.idleDays} Tagen` : 'noch nie getragen'}
									</span>
								</span>
								<span class="days">
									<strong>{item.idleDays}</strong>
									Tage
								</span>
							</a>
						</li>
					{/each}
				</ul>
				{#if data.warmerCount > data.warmers.length}
					<a class="more" href="/closet?sort=forgotten">Alle {data.warmerCount} Schrankhüter ansehen</a>
				{/if}
			{/if}
		</section>
	</div>
{/if}

<style>
	.tiles {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
		margin-bottom: 1rem;
	}

	@media (min-width: 992px) {
		.tiles {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	.tile {
		padding: 1.1rem;
	}

	.tile dd {
		margin: 0.35rem 0 0.25rem;
		font-family: var(--fc-font-head);
		font-size: clamp(2.1rem, 8vw, 3rem);
		line-height: 1;
	}

	.tile small {
		font-size: 0.5em;
		margin-left: 0.1em;
		color: var(--fc-muted);
	}

	.note {
		margin: 0;
		font-size: 0.8rem;
		color: var(--fc-muted);
	}

	.panels {
		display: grid;
		gap: 1rem;
	}

	@media (min-width: 992px) {
		.panels {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.wide {
			grid-column: 1 / -1;
		}
	}

	.panel {
		padding: 1.25rem;
		min-width: 0;
	}

	.panel h2 {
		font-size: 1.05rem;
		margin-bottom: 0.75rem;
	}

	.lead-text {
		font-size: 0.88rem;
		color: var(--fc-muted);
		max-width: 60ch;
	}

	.warmers {
		display: grid;
		gap: 0.25rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	@media (min-width: 768px) {
		.warmers {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 0.25rem 1.5rem;
		}
	}

	.warmer {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		min-height: 56px;
		padding: 0.4rem 0.5rem;
		border-radius: 12px;
		color: var(--fc-text);
		text-decoration: none;
	}

	.warmer:hover {
		background: rgba(255, 255, 255, 0.05);
	}

	.thumb {
		display: block;
		width: 44px;
		height: 44px;
		flex-shrink: 0;
		border-radius: 10px;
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

	.info {
		display: flex;
		flex-direction: column;
		flex: 1;
		min-width: 0;
	}

	.name {
		font-weight: 600;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.sub {
		font-size: 0.78rem;
		color: var(--fc-muted);
	}

	.days {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		font-size: 0.74rem;
		color: var(--fc-muted);
		line-height: 1.15;
	}

	.days strong {
		font-size: 1.15rem;
		color: var(--fc-text);
	}

	.more {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		margin-top: 0.5rem;
	}
</style>
