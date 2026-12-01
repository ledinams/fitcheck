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
		<p class="fc-label mb-1">
			{data.outfits.length}
			{data.outfits.length === 1 ? 'Outfit' : 'Outfits'}
		</p>
		<h1 class="mb-0">Deine Outfits</h1>
	</div>
	{#if data.outfits.length > 0}
		<a class="btn btn-primary" href="/builder">
			<span aria-hidden="true">🎲</span>
			Neues Outfit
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
	<div class="fc-grid">
		{#each data.outfits as outfit (outfit._id)}
			<OutfitCard {outfit} />
		{/each}
	</div>
{/if}

<style>
	.head {
		align-items: flex-end;
		margin-bottom: 1.5rem;
	}
</style>
