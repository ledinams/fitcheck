<script>
	// Battle-Übersicht mit drei Tabs: «Offen – stimm ab», «Meine Battles», «Beendet».
	import BattleCard from '#lib/components/BattleCard.svelte';
	import CommunityTabs from '#lib/components/CommunityTabs.svelte';
	import EmptyState from '#lib/components/EmptyState.svelte';
	import FilterChips from '#lib/components/FilterChips.svelte';

	let { data } = $props();

	let tab = $state('open');

	// Tabs mit Anzahl – $derived, damit die Zahlen nach einer Stimme sofort stimmen
	let tabs = $derived([
		{ value: 'open', label: 'Offen – stimm ab', count: data.open.length },
		{ value: 'mine', label: 'Meine Battles', count: data.mine.length },
		{ value: 'closed', label: 'Beendet', count: data.closed.length }
	]);

	let battles = $derived(data[tab]);

	// Passender Leerzustand pro Tab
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

<div class="fc-section-head head">
	<div>
		<p class="fc-label mb-1">Community</p>
		<h1 class="mb-0">Fit-Battles</h1>
	</div>
	<a class="btn btn-pink" href="/battles/new">
		<i class="bi bi-lightning-charge-fill" aria-hidden="true"></i>
		Battle starten
	</a>
</div>

<CommunityTabs />

<div class="mb-4">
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
	.head {
		align-items: flex-end;
		margin-bottom: 1.5rem;
	}

	.list {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
		gap: 1rem;
	}
</style>
