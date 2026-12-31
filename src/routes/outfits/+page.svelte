<script>
	// Meine Outfits: Liste aller gespeicherten Outfits als Mini-Puppen-Karten.
	import EmptyState from '#lib/components/EmptyState.svelte';
	import OutfitCard from '#lib/components/OutfitCard.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Deine Outfits – FitCheck</title>
</svelte:head>

<div class="fc-section-head head">
	<div>
		<h1>Outfits</h1>
		<p class="fc-sub">
			{data.outfits.length}
			{data.outfits.length === 1 ? 'Outfit' : 'Outfits'}
		</p>
	</div>
	{#if data.outfits.length > 0}
		<a class="fc-round-btn" href="/builder" aria-label="Neues Outfit zusammenstellen">
			<i class="bi bi-plus-lg" aria-hidden="true"></i>
		</a>
	{/if}
</div>

{#if data.outfits.length === 0}
	<EmptyState
		icon="dice"
		title="Noch kein Outfit gespeichert"
		text="Würfle dir ein Outfit aus deinem Schrank und speichere es – dann findest du es hier wieder."
		href="/builder?shuffle=1"
		cta="Outfit würfeln"
	/>
{:else}
	<!-- Unsichtbarer Zwischentitel für Screenreader (nach h1 muss h2 kommen) -->
	<h2 class="visually-hidden">Gespeicherte Outfits</h2>
	<div class="fc-grid">
		{#each data.outfits as outfit (outfit._id)}
			<OutfitCard {outfit} />
		{/each}
	</div>
{/if}

<style>
	.head {
		margin-bottom: 1.5rem;
	}
</style>
