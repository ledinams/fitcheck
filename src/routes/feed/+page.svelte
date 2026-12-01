<script>
	// Feed: öffentliche Outfits aller User ansehen und bewerten.
	import CommunityTabs from '#lib/components/CommunityTabs.svelte';
	import EmptyState from '#lib/components/EmptyState.svelte';
	import FilterChips from '#lib/components/FilterChips.svelte';
	import OutfitCard from '#lib/components/OutfitCard.svelte';
	import RatingFlames from '#lib/components/RatingFlames.svelte';

	let { data, form } = $props();

	let sort = $state('new'); // 'new' = neueste zuerst, 'top' = beste Bewertung zuerst

	const SORT_OPTIONS = [
		{ value: 'new', label: 'Neu' },
		{ value: 'top', label: 'Top bewertet' }
	];

	// Sortiert wird im Browser – die Daten sind schon da.
	let outfits = $derived.by(() => {
		const list = [...data.feed]; // Kopie, damit die Original-Reihenfolge (neu) erhalten bleibt
		if (sort === 'top') {
			// zuerst nach Durchschnitt, bei Gleichstand nach Anzahl Bewertungen
			list.sort((a, b) => b.rating.average - a.rating.average || b.rating.count - a.rating.count);
		}
		return list;
	});
</script>

<svelte:head>
	<title>Feed – FitCheck</title>
</svelte:head>

<p class="fc-label mb-1">Community</p>
<h1 class="mb-4">Feed</h1>

<CommunityTabs />

{#if form?.error}
	<p class="fc-alert mb-3" role="alert">
		<i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>
		{form.error}
	</p>
{/if}

{#if data.feed.length === 0}
	<EmptyState
		title="Der Feed ist noch leer"
		text="Noch hat niemand ein Outfit geteilt. Mach den Anfang: Öffne eines deiner Outfits und tippe auf «Öffentlich teilen»."
		href="/outfits"
		cta="Zu deinen Outfits"
	/>
{:else}
	<div class="mb-4">
		<FilterChips options={SORT_OPTIONS} bind:value={sort} label="Feed sortieren" />
	</div>

	<div class="feed">
		{#each outfits as outfit (outfit._id)}
			<!-- Eigene Outfits führen zur Detailseite; fremde haben keinen Link (href null) -->
			<OutfitCard {outfit} href={outfit.isMine ? `/outfits/${outfit._id}` : null}>
				<div class="rating">
					<p class="average">
						{#if outfit.rating.count > 0}
							<span class="number">{outfit.rating.average.toFixed(1)}</span>
							<span aria-hidden="true">🔥</span>
							<span class="count">
								{outfit.rating.count}
								{outfit.rating.count === 1 ? 'Bewertung' : 'Bewertungen'}
							</span>
						{:else}
							<span class="count">Noch keine Bewertung</span>
						{/if}
					</p>

					{#if outfit.isMine}
						<p class="mine">
							<i class="bi bi-person-check" aria-hidden="true"></i>
							Dein Outfit – bewerten können nur andere.
						</p>
					{:else}
						<RatingFlames outfitId={outfit._id} mine={outfit.rating.mine} />
					{/if}
				</div>
			</OutfitCard>
		{/each}
	</div>
{/if}

<style>
	/* Feed-Raster: Karten etwas breiter als im Schrank, damit die fünf Flammen Platz haben */
	.feed {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
		gap: 1rem;
	}

	.rating {
		margin-top: 0.75rem;
		padding-top: 0.75rem;
		border-top: 1px solid var(--fc-border);
	}

	.average {
		display: flex;
		align-items: baseline;
		justify-content: center;
		gap: 0.35rem;
		margin: 0 0 0.35rem;
	}

	.number {
		font-family: var(--fc-font-head);
		font-size: 1.5rem;
	}

	.count {
		font-size: 0.8rem;
		color: var(--fc-muted);
	}

	.mine {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.4rem;
		min-height: 44px;
		margin: 0;
		font-size: 0.82rem;
		color: var(--fc-muted);
		text-align: center;
	}
</style>
