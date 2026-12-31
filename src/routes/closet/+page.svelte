<script>
	// Kleiderschrank: alle eigenen Teile als Raster – mit Filter, Suche und Sortierung.
	// Gefiltert wird direkt im Browser ($derived), weil alle Teile schon geladen sind:
	// Das fühlt sich sofort an und braucht keinen neuen Server-Request.
	import { CATEGORIES } from '#lib/constants.js';
	import { isForgotten } from '#lib/outfitLogic.js';
	import EmptyState from '#lib/components/EmptyState.svelte';
	import FilterChips from '#lib/components/FilterChips.svelte';
	import ForgottenHint from '#lib/components/ForgottenHint.svelte';
	import ItemCard from '#lib/components/ItemCard.svelte';

	let { data } = $props();

	// Startwerte kommen einmalig aus der URL (Link «Vergessen» von Home oder Statistik)
	// svelte-ignore state_referenced_locally
	let chip = $state(data.onlyForgotten ? 'vergessen' : 'alle'); // gewählter Filter-Chip
	let search = $state(''); // Suchtext
	// svelte-ignore state_referenced_locally
	let sort = $state(data.onlyForgotten ? 'forgotten' : 'new'); // Sortierung

	// Wer «Vergessen» wählt, will zuerst das Teil sehen, das am längsten im Schrank hängt.
	// Der Effekt hängt nur von "chip" ab, die Sortierung lässt sich danach frei ändern.
	$effect(() => {
		if (chip === 'vergessen') sort = 'forgotten';
	});

	// Passt ein Teil zum gewählten Chip?
	function matchesChip(item) {
		if (chip === 'alle') return true;
		if (chip === 'vergessen') return isForgotten(item);
		return item.category === chip;
	}

	// Chips: «Alle», «Vergessen» und jede Kategorie, jeweils mit Anzahl Teile.
	// «Vergessen» steht weit vorne, weil im Usability-Test zuerst hier danach gesucht wurde (Issue #2).
	let chipOptions = $derived([
		{ value: 'alle', label: 'Alle', count: data.items.length },
		{
			value: 'vergessen',
			label: 'Vergessen',
			count: data.items.filter((item) => isForgotten(item)).length,
			ghost: true
		},
		...CATEGORIES.map((c) => ({
			value: c.id,
			label: c.label,
			count: data.items.filter((item) => item.category === c.id).length
		}))
	]);

	// Zeitpunkt des letzten Tragens als Zahl (nie getragen = 0 -> steht ganz vorne)
	function lastWornTime(item) {
		return item.lastWornAt ? new Date(item.lastWornAt).getTime() : 0;
	}

	// $derived.by: wird automatisch neu berechnet, sobald sich Filter, Suche,
	// Sortierung oder die Daten ändern.
	let visibleItems = $derived.by(() => {
		const term = search.trim().toLowerCase();

		const list = data.items.filter(
			(item) => matchesChip(item) && (!term || item.name.toLowerCase().includes(term))
		);

		// data.items kommt schon «neueste zuerst» aus der Datenbank.
		if (sort === 'most') list.sort((a, b) => b.wearCount - a.wearCount);
		if (sort === 'forgotten') list.sort((a, b) => lastWornTime(a) - lastWornTime(b));
		return list;
	});

	function resetFilters() {
		chip = 'alle';
		search = '';
	}
</script>

<svelte:head>
	<title>Dein Schrank – FitCheck</title>
</svelte:head>

<div class="fc-section-head">
	<div>
		<h1>Schrank</h1>
		<p class="fc-sub">{data.items.length} {data.items.length === 1 ? 'Teil' : 'Teile'}</p>
	</div>
	{#if data.items.length > 0}
		<a class="fc-round-btn" href="/closet/new" aria-label="Teil hinzufügen">
			<i class="bi bi-plus-lg" aria-hidden="true"></i>
		</a>
	{/if}
</div>

{#if data.items.length === 0}
	<!-- Leerzustand: noch gar keine Teile -->
	<EmptyState
		title="Dein Schrank ist noch leer"
		text="Fotografiere dein erstes Teil, das dauert keine Minute. Ab zwei, drei Teilen kannst du schon würfeln."
		href="/closet/new"
		cta="Erstes Teil hinzufügen"
	/>
	<p class="text-center mt-3">
		<a class="fc-action" href="/closet/new/batch">Mehrere Teile auf einmal hinzufügen</a>
	</p>
{:else}
	<div class="toolbar">
		<div class="search">
			<label for="closet-search" class="visually-hidden">Teile nach Name durchsuchen</label>
			<i class="bi bi-search" aria-hidden="true"></i>
			<input id="closet-search" type="search" class="form-control" placeholder="Suchen" bind:value={search} />
		</div>

		<div class="sort">
			<label for="closet-sort" class="visually-hidden">Sortierung</label>
			<select id="closet-sort" class="form-select" bind:value={sort}>
				<option value="new">Neueste zuerst</option>
				<option value="most">Meistgetragen</option>
				<option value="forgotten">Am längsten nicht getragen</option>
			</select>
		</div>
	</div>

	<div class="chips">
		<FilterChips options={chipOptions} bind:value={chip} label="Teile filtern" scroll />
	</div>

	{#if chip === 'vergessen'}
		<ForgottenHint />
	{/if}

	{#if visibleItems.length === 0}
		<!-- Leerzustand: Filter/Suche liefern nichts -->
		<div class="fc-card no-results" role="status">
			<p class="fw-semibold mb-1">Nichts gefunden</p>
			<p class="text-secondary">Kein Teil passt zu deiner Suche oder diesem Filter.</p>
			<button type="button" class="btn btn-ghost" onclick={resetFilters}>Filter zurücksetzen</button>
		</div>
	{:else}
		<!-- Unsichtbarer Zwischentitel: Screenreader springen über Titel, und nach h1 muss h2 kommen -->
		<h2 class="visually-hidden">Deine Teile</h2>
		<div class="fc-grid">
			{#each visibleItems as item (item._id)}
				<ItemCard {item} />
			{/each}
		</div>
	{/if}
{/if}

<style>
	.toolbar {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.6rem;
		margin-bottom: 0.6rem;
	}

	@media (min-width: 576px) {
		.toolbar {
			grid-template-columns: 1fr 270px;
		}
	}

	.search {
		position: relative;
	}

	/* Lupe im Suchfeld */
	.search .bi {
		position: absolute;
		left: 1rem;
		top: 50%;
		transform: translateY(-50%);
		color: var(--fc-muted);
		pointer-events: none;
	}

	.search input {
		padding-left: 2.7rem;
	}

	.chips {
		margin-bottom: 1rem;
	}

	.no-results {
		padding: 2rem 1.5rem;
		text-align: center;
	}
</style>
