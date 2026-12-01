<script>
	// Seite «Würfeln»: Outfit zusammenstellen – manuell oder per Shuffle.
	import EmptyState from '#lib/components/EmptyState.svelte';
	import OutfitBuilder from '#lib/components/OutfitBuilder.svelte';

	let { data, form } = $props();
</script>

<svelte:head>
	<title>{data.outfit ? 'Outfit bearbeiten' : 'Outfit würfeln'} – FitCheck</title>
</svelte:head>

{#if data.outfit}
	<a class="fc-back" href="/outfits/{data.outfit._id}">
		<i class="bi bi-arrow-left" aria-hidden="true"></i>
		Zurück zum Outfit
	</a>
{/if}

<p class="fc-label mb-1">{data.outfit ? 'Outfit bearbeiten' : 'Outfit-Builder'}</p>
<h1 class="mb-4">{data.outfit ? data.outfit.name : 'Würfel dir was'}</h1>

{#if data.items.length === 0}
	<EmptyState
		icon="dice"
		title="Zum Würfeln brauchst du Teile"
		text="Lade zuerst ein paar Kleidungsstücke hoch – dann stellt dir der Würfel daraus Outfits zusammen."
		href="/closet/new"
		cta="Erstes Teil hinzufügen"
	/>
{:else}
	<!-- {#key}: Wechselt man von «Outfit A bearbeiten» zu «neues Outfit», wird der Builder
	     komplett neu aufgebaut. Sonst bliebe die alte Auswahl im State hängen. -->
	{#key data.outfit?._id ?? 'new'}
		<OutfitBuilder
			items={data.items}
			outfit={data.outfit}
			outfitCount={data.outfitCount}
			autoShuffle={data.autoShuffle}
			error={form?.error ?? ''}
		/>
	{/key}
{/if}
