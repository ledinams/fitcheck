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

<h1 class="mb-3">Community</h1>

<CommunityTabs />

{#if form?.error}
	<p class="fc-alert mb-3" role="alert">
		<i class="bi bi-exclamation-circle-fill" aria-hidden="true"></i>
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
	<div class="sort">
		<FilterChips options={SORT_OPTIONS} bind:value={sort} label="Feed sortieren" />
	</div>

	<!-- Unsichtbarer Zwischentitel für Screenreader (nach h1 muss h2 kommen) -->
	<h2 class="visually-hidden">Geteilte Outfits</h2>
	<div class="feed">
		{#each outfits as outfit (outfit._id)}
			<article class="post">
				<!-- Kopf des Beitrags: wer hat das Outfit geteilt, und wann? -->
				<header class="post-head">
					<span class="fc-avatar" aria-hidden="true">{outfit.ownerName.charAt(0).toUpperCase()}</span>
					<span class="who">
						<strong>{outfit.isMine ? 'Du' : outfit.ownerName}</strong>
						<span>{outfit.sharedLabel}</span>
					</span>
				</header>

				<!-- Eigene Outfits führen zur Detailseite; fremde haben keinen Link (href null) -->
				<OutfitCard {outfit} href={outfit.isMine ? `/outfits/${outfit._id}` : null}>
					<div class="rating">
						<p class="average">
							{#if outfit.rating.count > 0}
								<strong>{outfit.rating.average.toFixed(1)}</strong>
								<i class="bi bi-fire flame" aria-hidden="true"></i>
								<span class="count">
									· {outfit.rating.count}
									{outfit.rating.count === 1 ? 'Bewertung' : 'Bewertungen'}
								</span>
							{:else}
								<span class="count">Noch keine Bewertung</span>
							{/if}
						</p>

						{#if outfit.isMine}
							<p class="mine">Dein Outfit – bewerten können nur andere.</p>
						{:else}
							<RatingFlames outfitId={outfit._id} name={outfit.name} mine={outfit.rating.mine} />
						{/if}
					</div>
				</OutfitCard>
			</article>
		{/each}
	</div>
{/if}

<style>
	.sort {
		margin-bottom: 1.5rem;
	}

	/* Feed-Raster: Auf dem Handy ein Beitrag pro Zeile, auf grossen Bildschirmen mehrere nebeneinander */
	.feed {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
		gap: 2.75rem 1.5rem;
	}

	.post-head {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		margin-bottom: 0.75rem;
	}

	.who {
		display: flex;
		flex-direction: column;
		line-height: 1.25;
		min-width: 0;
	}

	.who span {
		font-size: 0.875rem;
		color: var(--fc-muted);
	}

	.rating {
		margin-top: 0.4rem;
	}

	.average {
		display: flex;
		align-items: baseline;
		gap: 0.3rem;
		margin: 0 0 0.75rem;
	}

	.flame {
		color: var(--fc-accent);
	}

	.count {
		font-size: 0.875rem;
		color: var(--fc-muted);
	}

	.mine {
		margin: 0;
		font-size: 0.875rem;
		color: var(--fc-muted);
	}
</style>
