<script>
	// Seite «Würfeln»: Outfit zusammenstellen – manuell oder mit dem Würfel.
	import EmptyState from '#lib/components/EmptyState.svelte';
	import OutfitBuilder from '#lib/components/OutfitBuilder.svelte';

	let { data, form } = $props();
</script>

<svelte:head>
	<title>{data.outfit ? 'Outfit bearbeiten' : 'Outfit würfeln'} – FitCheck</title>
</svelte:head>

{#if data.outfit}
	<div class="fc-topbar">
		<a class="fc-back" href="/outfits/{data.outfit._id}" aria-label="Zurück zum Outfit {data.outfit.name}">
			<i class="bi bi-chevron-left" aria-hidden="true"></i>
			{data.outfit.name}
		</a>
	</div>
{/if}

<h1 class="mb-4">{data.outfit ? 'Outfit bearbeiten' : 'Würfeln'}</h1>

{#if data.items.length === 0}
	<EmptyState
		icon="dice"
		title="Zum Würfeln brauchst du Teile"
		text="Lade zuerst ein paar Kleidungsstücke hoch – dann stellt dir der Würfel daraus Outfits zusammen."
		href="/closet/new"
		cta="Erstes Teil hinzufügen"
	/>
{:else}
	<!-- {#key}: Ändert sich der Schlüssel (anderes Outfit oder anderes Start-Teil), wird der Builder
	     komplett neu aufgebaut. Sonst bliebe die alte Auswahl im State hängen. -->
	{#key (data.outfit?._id ?? 'new') + (data.startItemId ?? '')}
		<OutfitBuilder
			items={data.items}
			outfit={data.outfit}
			outfitCount={data.outfitCount}
			autoShuffle={data.autoShuffle}
			startItemId={data.startItemId}
			error={form?.error ?? ''}
		/>
	{/key}
{/if}
