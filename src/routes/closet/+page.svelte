<script>
	// Kleiderschrank: alle eigenen Teile als Raster – mit Filter, Suche und Sortierung.
	// Gefiltert wird direkt im Browser ($derived), weil alle Teile schon geladen sind:
	// Das fühlt sich sofort an und braucht keinen neuen Server-Request.
	import { CATEGORIES } from '#lib/constants.js';
	import EmptyState from '#lib/components/EmptyState.svelte';
	import FilterChips from '#lib/components/FilterChips.svelte';
	import ItemCard from '#lib/components/ItemCard.svelte';

	let { data } = $props();

	let category = $state('alle'); // gewählter Kategorie-Chip
	let search = $state(''); // Suchtext
	// Start-Sortierung kommt einmalig aus der URL (z. B. Link «Vergessene Teile» vom Dashboard)
	// svelte-ignore state_referenced_locally
	let sort = $state(['new', 'most', 'forgotten'].includes(data.sort) ? data.sort : 'new');

	// Chips: «Alle» + jede Kategorie, jeweils mit Anzahl Teile
	let chipOptions = $derived([
		{ value: 'alle', label: 'Alle', count: data.items.length },
		...CATEGORIES.map((c) => ({
			value: c.id,
			label: c.label,
			emoji: c.emoji,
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
			(item) =>
				(category === 'alle' || item.category === category) &&
				(!term || item.name.toLowerCase().includes(term))
		);

		// data.items kommt schon «neueste zuerst» aus der Datenbank.
		if (sort === 'most') list.sort((a, b) => b.wearCount - a.wearCount);
		if (sort === 'forgotten') list.sort((a, b) => lastWornTime(a) - lastWornTime(b));
		return list;
	});

	function resetFilters() {
		category = 'alle';
		search = '';
	}
</script>

<svelte:head>
	<title>Dein Schrank – FitCheck</title>
</svelte:head>

<div class="fc-section-head head">
	<div>
		<p class="fc-label mb-1">{data.items.length} {data.items.length === 1 ? 'Teil' : 'Teile'}</p>
		<h1 class="mb-0">Dein Schrank</h1>
	</div>
	{#if data.items.length > 0}
		<a class="btn btn-primary" href="/closet/new">
			<i class="bi bi-plus-lg" aria-hidden="true"></i>
			<span>Teil hinzufügen</span>
		</a>
	{/if}
</div>

{#if data.items.length === 0}
	<!-- Leerzustand: noch gar keine Teile -->
	<EmptyState
		title="Dein Schrank ist noch leer"
		text="Fotografiere dein erstes Teil – das dauert keine Minute. Ab zwei, drei Teilen kannst du schon würfeln."
		href="/closet/new"
		cta="Erstes Teil hinzufügen"
	/>
{:else}
	<div class="toolbar">
		<div class="search">
			<label for="closet-search" class="visually-hidden">Teile nach Name durchsuchen</label>
			<i class="bi bi-search" aria-hidden="true"></i>
			<input
				id="closet-search"
				type="search"
				class="form-control"
				placeholder="Teil suchen …"
				bind:value={search}
			/>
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

	<div class="mb-4">
		<FilterChips options={chipOptions} bind:value={category} label="Nach Kategorie filtern" scroll />
	</div>

	{#if visibleItems.length === 0}
		<!-- Leerzustand: Filter/Suche liefern nichts -->
		<div class="fc-card no-results" role="status">
			<p class="fw-bold mb-1">Nichts gefunden</p>
			<p class="text-secondary">Kein Teil passt zu deiner Suche oder diesem Filter.</p>
			<button type="button" class="btn btn-ghost" onclick={resetFilters}>Filter zurücksetzen</button>
		</div>
	{:else}
		<div class="fc-grid">
			{#each visibleItems as item (item._id)}
				<ItemCard {item} />
			{/each}
		</div>
	{/if}
{/if}

<style>
	.head {
		align-items: flex-end;
		margin-bottom: 1.5rem;
	}

	.toolbar {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.6rem;
		margin-bottom: 0.9rem;
	}

	@media (min-width: 576px) {
		.toolbar {
			grid-template-columns: 1fr 260px;
		}
	}

	.search {
		position: relative;
	}

	.search .bi {
		position: absolute;
		left: 1rem;
		top: 50%;
		transform: translateY(-50%);
		color: var(--fc-muted);
		pointer-events: none;
	}

	.search input {
		padding-left: 2.6rem;
	}

	.no-results {
		padding: 2rem 1.5rem;
		text-align: center;
	}
</style>
