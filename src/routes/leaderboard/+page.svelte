<script>
	// Rangliste: «Härtester Fit der Woche» (meiste Battle-Siege + beste Bewertung).
	import CommunityTabs from '#lib/components/CommunityTabs.svelte';
	import EmptyState from '#lib/components/EmptyState.svelte';
	import Mannequin from '#lib/components/Mannequin.svelte';

	let { data } = $props();

	// Platz 1 wird gross gezeigt, der Rest als Liste
	let champion = $derived(data.ranking[0]);
	let others = $derived(data.ranking.slice(1));
</script>

<svelte:head>
	<title>Rangliste – FitCheck</title>
</svelte:head>

<p class="fc-label mb-1">Community</p>
<h1 class="mb-4">Rangliste</h1>

<CommunityTabs />

{#if !champion}
	<EmptyState
		icon="vs"
		title="Noch keine Rangliste"
		text="Sobald Outfits bewertet werden oder Battles enden, erscheint hier der härteste Fit der Woche."
		href="/feed"
		cta="Outfits bewerten"
	/>
{:else}
	<!-- Platz 1 -->
	<section class="champion fc-card" aria-labelledby="champion-title">
		<div class="doll">
			<Mannequin items={champion.items} pose={champion.pose} />
		</div>
		<div class="text">
			<p class="fc-label text-accent mb-2">
				<span aria-hidden="true">👑</span>
				Härtester Fit der Woche
			</p>
			<h2 id="champion-title">{champion.name}</h2>
			<p class="text-secondary mb-3">
				von {champion.ownerName}
				{#if champion.isMine}
					<span class="fc-badge fc-badge-accent ms-1">Das bist du!</span>
				{/if}
			</p>
			<dl class="facts">
				<div>
					<dt class="fc-label">Battle-Siege</dt>
					<dd>{champion.wins}</dd>
				</div>
				<div>
					<dt class="fc-label">Bewertung</dt>
					<dd>
						{champion.rating.count > 0 ? champion.rating.average.toFixed(1) : '–'}
						<small aria-hidden="true">🔥</small>
					</dd>
				</div>
			</dl>
		</div>
	</section>

	<!-- Plätze 2–10 -->
	{#if others.length > 0}
		<ol class="ranking" start="2">
			{#each others as entry, index (entry._id)}
				<li class="fc-card row-entry" class:mine={entry.isMine}>
					<span class="rank" aria-label="Platz {index + 2}">{index + 2}</span>
					<span class="mini"><Mannequin items={entry.items} pose={entry.pose} lazy /></span>
					<span class="who">
						<span class="name">{entry.name}</span>
						<span class="owner">von {entry.ownerName}{entry.isMine ? ' (du)' : ''}</span>
					</span>
					<span class="score">
						<span>
							<strong>{entry.wins}</strong>
							{entry.wins === 1 ? 'Sieg' : 'Siege'}
						</span>
						<span>
							<strong>{entry.rating.count > 0 ? entry.rating.average.toFixed(1) : '–'}</strong>
							<span aria-hidden="true">🔥</span>
							<span class="visually-hidden">Flammen im Durchschnitt</span>
						</span>
					</span>
				</li>
			{/each}
		</ol>
	{/if}

	<p class="form-text mt-3">
		Gezählt werden Battle-Siege der letzten 7 Tage. Bei Gleichstand entscheidet die Durchschnittsbewertung.
	</p>
{/if}

<style>
	.champion {
		display: grid;
		grid-template-columns: minmax(0, 150px) minmax(0, 1fr);
		align-items: center;
		gap: 1.25rem;
		padding: 1.25rem;
		margin-bottom: 1rem;
		border-color: rgba(var(--fc-accent-rgb), 0.5);
		background:
			radial-gradient(60% 90% at 0% 0%, rgba(var(--fc-accent-rgb), 0.18), transparent 60%), var(--fc-card);
	}

	@media (min-width: 768px) {
		.champion {
			grid-template-columns: minmax(0, 200px) minmax(0, 1fr);
			padding: 2rem;
			gap: 2.5rem;
		}
	}

	.champion h2 {
		font-size: clamp(1.4rem, 5.5vw, 2.6rem);
		margin-bottom: 0.4rem;
	}

	.facts {
		display: flex;
		flex-wrap: wrap;
		gap: 1.5rem;
		margin: 0;
	}

	.facts dd {
		margin: 0.2rem 0 0;
		font-family: var(--fc-font-head);
		font-size: clamp(1.6rem, 6vw, 2.4rem);
		line-height: 1;
	}

	.facts small {
		font-size: 0.55em;
	}

	.ranking {
		display: grid;
		gap: 0.6rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.row-entry {
		display: flex;
		align-items: center;
		gap: 0.9rem;
		padding: 0.6rem 1rem 0.6rem 0.9rem;
	}

	.row-entry.mine {
		border-color: rgba(var(--fc-accent-rgb), 0.5);
	}

	.rank {
		width: 2ch;
		font-family: var(--fc-font-head);
		font-size: 1.5rem;
		color: var(--fc-muted);
		text-align: center;
	}

	.mini {
		display: block;
		width: 38px;
		flex-shrink: 0;
	}

	.who {
		display: flex;
		flex-direction: column;
		flex: 1;
		min-width: 0;
	}

	.name {
		font-weight: 700;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.owner {
		font-size: 0.8rem;
		color: var(--fc-muted);
	}

	.score {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		font-size: 0.85rem;
		color: var(--fc-muted);
		white-space: nowrap;
	}

	.score strong {
		color: var(--fc-text);
	}
</style>
