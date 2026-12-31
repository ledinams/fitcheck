<script>
	// Statistik: Was trage ich wirklich – und was hängt nur im Schrank?
	import { wornLabel } from '#lib/dates.js';
	import BarList from '#lib/components/BarList.svelte';
	import EmptyState from '#lib/components/EmptyState.svelte';
	import ForgottenHint from '#lib/components/ForgottenHint.svelte';
	import GhostIcon from '#lib/components/GhostIcon.svelte';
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
			value: category.count,
			valueLabel: String(category.count)
		}))
	);
</script>

<svelte:head>
	<title>Statistik – FitCheck</title>
</svelte:head>

<h1 class="mb-4">Statistik</h1>

{#if data.itemCount === 0}
	<EmptyState
		title="Noch keine Zahlen"
		text="Sobald du Teile im Schrank hast und Outfits als «Heute getragen» markierst, siehst du hier, was du wirklich trägst."
		href="/closet/new"
		cta="Erstes Teil hinzufügen"
	/>
{:else}
	<!-- Die wichtigste Zahl ganz gross: die Nutzungsquote -->
	<section class="usage" aria-labelledby="usage-title">
		<h2 id="usage-title" class="visually-hidden">Nutzungsquote</h2>
		<div class="usage-head">
			<p class="big fc-number">{data.usageRate} %</p>
			<p class="usage-text">deiner Teile hast du in den letzten 30 Tagen getragen.</p>
		</div>
		<!-- Fortschrittsbalken aus CSS: der schwarze Teil ist so breit wie die Quote -->
		<div class="meter" aria-hidden="true"><span style="width:{data.usageRate}%"></span></div>
		<p class="fc-label mt-2 mb-0">
			{data.wornCount} von {data.itemCount}
			{data.itemCount === 1 ? 'Teil' : 'Teilen'} getragen
			{#if data.usageChange !== null && data.usageChange !== 0}
				<!-- Richtung als Pfeil UND Text (nicht nur über Farbe) -->
				·
				<i class="bi {data.usageChange > 0 ? 'bi-arrow-up-right' : 'bi-arrow-down-right'}" aria-hidden="true"></i>
				{data.usageChange > 0 ? '+' : '−'}{Math.abs(data.usageChange)} Punkte in 8 Wochen
			{/if}
		</p>
	</section>

	<!-- Drei weitere Kennzahlen in einer Zeile. Im HTML steht zuerst die Bezeichnung (dt), dann
	     der Wert (dd) – das CSS dreht die Reihenfolge um, damit die Zahl oben steht. -->
	<dl class="facts fc-card-outline">
		<div>
			<dt class="fc-label">Vergessen</dt>
			<dd class="fc-number" class:text-accent={data.warmerCount > 0}>{data.warmerCount}</dd>
		</div>
		<div>
			<dt class="fc-label">Nie getragen</dt>
			<dd class="fc-number">{data.neverWornCount}</dd>
		</div>
		<div>
			<dt class="fc-label">Getragen total</dt>
			<dd class="fc-number">{data.totalWears}×</dd>
		</div>
	</dl>

	<div class="panels">
		<!-- Top 5 -->
		<section aria-labelledby="top-title">
			<h2 id="top-title">Am meisten getragen</h2>
			{#if topRows.length === 0}
				<p class="text-secondary mb-0">
					Noch nichts getragen. Öffne ein Outfit und tippe auf «Heute getragen».
				</p>
			{:else}
				<BarList rows={topRows} label="Die fünf meistgetragenen Teile" />
			{/if}
		</section>

		<!-- Verteilung nach Kategorie -->
		<section aria-labelledby="category-title">
			<h2 id="category-title">Teile nach Kategorie</h2>
			<BarList rows={categoryRows} label="Anzahl Teile pro Kategorie" />
		</section>

		<!-- Vergessene Teile. Hier stand vorher «Schrankhüter», das verstand TP2 nicht (Issue #4).
		     Jetzt heisst dieselbe Sache überall gleich: «vergessen». -->
		<section class="wide" aria-labelledby="warmers-title">
			<h2 id="warmers-title">Vergessene Teile</h2>

			{#if data.warmers.length === 0}
				<p class="text-secondary mb-0">
					Kein Teil hängt seit über 30 Tagen ungetragen im Schrank. Stark!
				</p>
			{:else}
				<ForgottenHint />
				<ul class="warmers">
					{#each data.warmers as item (item._id)}
						<li>
							<a class="warmer" href="/closet/{item._id}">
								<span class="thumb fc-image-bg">
									<img class:photo={!item.transparent} src="/api/images/{item.imageId}" alt="" loading="lazy" />
								</span>
								<span class="name">{item.name}</span>
								<!-- Wie lange nicht getragen? In der Akzentfarbe, mit Gespenst als Zeichen für «vergessen» -->
								<span class="idle">
									<GhostIcon />
									{item.lastWornAt ? `${item.idleDays} Tage` : 'nie getragen'}
								</span>
							</a>
						</li>
					{/each}
				</ul>
				<!-- Unter der Liste: zuerst der Button, daneben (Handy: darunter) der Link zu allen vergessenen Teilen -->
				<div class="after-list">
					<a class="btn btn-primary btn-lg" href="/builder?shuffle=1">
						<i class="bi bi-dice-5" aria-hidden="true"></i>
						Vergessene Teile zurückholen
					</a>
					{#if data.warmerCount > data.warmers.length}
						<a class="fc-action" href="/closet?filter=vergessen">Alle {data.warmerCount} vergessenen Teile ansehen</a>
					{/if}
				</div>
			{/if}
		</section>

		<!-- Nutzungsquote im Zeitverlauf -->
		<section class="wide" aria-labelledby="history-title">
			<h2 id="history-title">Verlauf</h2>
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
	</div>
{/if}

<style>
	/* Grosse Zahl links, erklärender Text rechts daneben */
	.usage-head {
		display: flex;
		align-items: center;
		gap: 1.25rem;
		margin-bottom: 1rem;
	}

	.big {
		margin: 0;
		font-size: clamp(3.25rem, 15vw, 5rem);
		white-space: nowrap;
	}

	.usage-text {
		max-width: 22ch;
		margin: 0;
		color: var(--fc-muted);
		line-height: 1.35;
	}

	.meter {
		height: 10px;
		border-radius: 999px;
		background: var(--fc-card-2);
		overflow: hidden;
	}

	.meter span {
		display: block;
		height: 100%;
		border-radius: 999px;
		background: var(--fc-ink);
	}

	/* Zahlenreihe: drei Felder, getrennt durch feine Linien */
	.facts {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		margin: 1.75rem 0 0;
		padding: 0.9rem 0;
		text-align: center;
	}

	.facts div {
		display: flex;
		flex-direction: column-reverse; /* Zahl (dd) oben, Bezeichnung (dt) unten */
		gap: 0.3rem;
		padding: 0 0.25rem;
	}

	.facts div + div {
		border-left: 1px solid var(--fc-border);
	}

	.facts dd {
		margin: 0;
		font-size: clamp(1.3rem, 5.4vw, 1.75rem);
	}

	/* Abschnitte: Handy untereinander, Desktop zwei Spalten ("wide" = über die ganze Breite) */
	.panels {
		display: grid;
		gap: 2.75rem;
		margin-top: 2.75rem;
	}

	.panels section {
		min-width: 0;
	}

	@media (min-width: 992px) {
		.panels {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			column-gap: 4rem;
		}

		.wide {
			grid-column: 1 / -1;
		}
	}

	.panels h2 {
		margin-bottom: 0.75rem;
	}

	.lead-text {
		max-width: 60ch;
		font-size: 0.9375rem;
		color: var(--fc-muted);
	}

	.warmers {
		display: grid;
		/* minmax(0, 1fr): Die Spalte wird nie breiter als der Bildschirm – lange Namen werden gekürzt */
		grid-template-columns: minmax(0, 1fr);
		list-style: none;
		margin: 0;
		padding: 0;
	}

	@media (min-width: 768px) {
		.warmers {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			column-gap: 4rem;
		}
	}

	.warmer {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		min-height: 56px;
		color: var(--fc-ink);
		text-decoration: none;
	}

	.warmer:hover .name {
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

	.name {
		flex: 1;
		min-width: 0;
		font-weight: 500;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.idle {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		color: var(--fc-accent-text);
		white-space: nowrap;
		font-variant-numeric: tabular-nums;
	}

	/* Handy: Button über die ganze Breite, Link mittig darunter.
	   Ab Tablet: beide nebeneinander. */
	.after-list {
		display: flex;
		flex-direction: column;
		align-items: stretch;
		gap: 0.25rem;
		margin-top: 1.25rem;
		text-align: center;
	}

	.after-list .fc-action {
		justify-content: center;
	}

	@media (min-width: 768px) {
		.after-list {
			flex-direction: row;
			align-items: center;
			gap: 1.5rem;
		}
	}
</style>
