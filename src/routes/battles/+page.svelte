<script>
	// Battle-Übersicht mit drei Filtern: «Offen – stimm ab», «Meine Battles», «Beendet».
	import BattleCard from '#lib/components/BattleCard.svelte';
	import CommunityTabs from '#lib/components/CommunityTabs.svelte';
	import EmptyState from '#lib/components/EmptyState.svelte';
	import FilterChips from '#lib/components/FilterChips.svelte';

	let { data } = $props();

	let tab = $state('open');

	// Filter mit Anzahl – $derived, damit die Zahlen nach einer Stimme sofort stimmen
	let tabs = $derived([
		{ value: 'open', label: 'Offen – stimm ab', count: data.open.length },
		{ value: 'mine', label: 'Meine Battles', count: data.mine.length },
		{ value: 'closed', label: 'Beendet', count: data.closed.length }
	]);

	let battles = $derived(data[tab]);

	// Passender Leerzustand pro Filter
	const EMPTY = {
		open: {
			title: 'Gerade läuft kein Battle',
			text: 'Sei die erste Person: Fordere ein Outfit aus dem Feed heraus.'
		},
		mine: {
			title: 'Du hast noch kein Battle',
			text: 'Stell ein Outfit öffentlich und fordere jemanden heraus – die Community stimmt ab.'
		},
		closed: {
			title: 'Noch kein Battle beendet',
			text: 'Ein Battle endet nach 10 Stimmen oder 48 Stunden. Stimm ab, damit es schneller geht.'
		}
	};
</script>

<svelte:head>
	<title>Fit-Battles – FitCheck</title>
</svelte:head>

<h1 class="mb-3">Community</h1>

<CommunityTabs />

<a class="btn btn-ghost btn-lg start" href="/battles/new">
	<i class="bi bi-plus-lg" aria-hidden="true"></i>
	Battle starten
</a>

<div class="filter">
	<FilterChips options={tabs} bind:value={tab} label="Battles filtern" scroll />
</div>

{#if battles.length === 0}
	<EmptyState icon="vs" title={EMPTY[tab].title} text={EMPTY[tab].text} href="/battles/new" cta="Battle starten" />
{:else}
	<div class="list">
		{#each battles as battle (battle._id)}
			<BattleCard {battle} />
		{/each}
	</div>
{/if}

<style>
	/* Handy: Button über die ganze Breite. Ab Tablet so breit wie die Tabs darüber. */
	.start {
		width: 100%;
		max-width: 420px;
		margin-bottom: 1rem;
	}

	.filter {
		margin-bottom: 1rem;
	}

	.list {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
		gap: 0.75rem;
	}
</style>
