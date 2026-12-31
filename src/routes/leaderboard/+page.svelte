<script>
	// Rangliste: die Top-Fits der Woche (meiste Battle-Siege, dann beste Bewertung).
	import CommunityTabs from '#lib/components/CommunityTabs.svelte';
	import EmptyState from '#lib/components/EmptyState.svelte';
	import Mannequin from '#lib/components/Mannequin.svelte';

	let { data } = $props();

	// Die ersten drei stehen auf dem Podest, der Rest folgt als Liste.
	// Jeder Eintrag bekommt seinen Platz ("rank") gleich mit.
	let podium = $derived(data.ranking.slice(0, 3).map((entry, index) => ({ ...entry, rank: index + 1 })));
	let others = $derived(data.ranking.slice(3).map((entry, index) => ({ ...entry, rank: index + 4 })));

	// Bewertung als Text, z. B. «4.5», oder ein Strich, wenn es noch keine gibt
	function ratingText(entry) {
		return entry.rating.count > 0 ? entry.rating.average.toFixed(1) : '-';
	}
</script>

<svelte:head>
	<title>Rangliste · FitCheck</title>
</svelte:head>

<h1 class="mb-3">Community</h1>

<CommunityTabs />

{#if data.ranking.length === 0}
	<EmptyState
		icon="vs"
		title="Noch keine Rangliste"
		text="Sobald Outfits bewertet werden oder Battles enden, erscheinen hier die Top-Fits der Woche."
		href="/feed"
		cta="Outfits bewerten"
	/>
{:else}
	<h2 class="lead-title">Top-Fits dieser Woche</h2>

	<!-- Podest: Im HTML stehen die Plätze in der Reihenfolge 1, 2, 3 (gut für Screenreader).
	     Das CSS stellt Platz 1 in die Mitte (Eigenschaft "order"). -->
	<ol class="podium">
		{#each podium as entry (entry._id)}
			<li class="place place-{entry.rank}">
				<div class="tile">
					<span class="rank" aria-label="Platz {entry.rank}">{entry.rank}</span>
					<div class="doll">
						<Mannequin items={entry.items} pose={entry.pose} lazy />
					</div>
				</div>
				<span class="name">{entry.name}</span>
				<span class="owner" class:own={entry.isMine}>
					{entry.isMine ? 'Dein Outfit' : `von ${entry.ownerName}`}
				</span>
				<span class="score">
					{ratingText(entry)}
					<i class="bi bi-fire flame" aria-hidden="true"></i>
					<span class="visually-hidden">Flammen im Durchschnitt,</span>
					· {entry.wins}
					{entry.wins === 1 ? 'Sieg' : 'Siege'}
				</span>
			</li>
		{/each}
	</ol>

	<!-- Plätze 4 bis 10 -->
	{#if others.length > 0}
		<ol class="ranking" start="4">
			{#each others as entry (entry._id)}
				<li class="entry" class:mine={entry.isMine}>
					<span class="number" aria-label="Platz {entry.rank}">{entry.rank}</span>
					<span class="mini fc-image-bg"><Mannequin items={entry.items} pose={entry.pose} lazy /></span>
					<span class="who">
						<span class="name">{entry.name}</span>
						<span class="owner" class:own={entry.isMine}>
							{entry.isMine ? 'Dein Outfit' : `von ${entry.ownerName}`} · {entry.wins}
							{entry.wins === 1 ? 'Sieg' : 'Siege'}
						</span>
					</span>
					<span class="points">
						{ratingText(entry)}
						<i class="bi bi-fire flame" aria-hidden="true"></i>
						<span class="visually-hidden">Flammen im Durchschnitt</span>
					</span>
				</li>
			{/each}
		</ol>
	{/if}

	<p class="form-text mt-4">
		Gezählt werden Battle-Siege der letzten 7 Tage. Bei Gleichstand entscheidet die Durchschnittsbewertung.
	</p>
{/if}

<style>
	/* kleiner grauer Titel über dem Podest */
	.lead-title {
		margin-bottom: 1rem;
		font-size: 0.9375rem;
		font-weight: 500;
		letter-spacing: -0.011em;
		color: var(--fc-muted);
	}

	/* Podest: drei Spalten, unten bündig. Platz 1 steht in der Mitte und ist etwas höher. */
	.podium {
		display: flex;
		align-items: flex-end;
		justify-content: center;
		gap: 0.6rem;
		list-style: none;
		margin: 0 0 1.75rem;
		padding: 0;
	}

	.place {
		display: flex;
		flex-direction: column;
		align-items: center;
		flex: 1 1 0;
		min-width: 0;
		max-width: 220px;
		text-align: center;
	}

	.place-1 {
		order: 2;
	}

	.place-2 {
		order: 1;
	}

	.place-3 {
		order: 3;
	}

	.tile {
		position: relative;
		width: 100%;
		padding: 1.5rem 0.6rem 0.75rem;
		border-radius: var(--fc-radius);
		background: var(--fc-card);
	}

	/* Platz 1: helles Orange und mehr Luft nach oben, dadurch ragt die Kachel heraus */
	.place-1 .tile {
		padding-top: 2.75rem;
		background: var(--fc-accent-soft);
	}

	.doll {
		max-width: 96px;
		margin: 0 auto;
	}

	/* Platz-Nummer im Kreis oben links */
	.rank {
		position: absolute;
		top: 0.6rem;
		left: 0.6rem;
		display: grid;
		place-items: center;
		width: 26px;
		height: 26px;
		border-radius: 50%;
		background: var(--fc-surface);
		font-size: 0.8125rem;
		font-weight: 700;
	}

	.place-1 .rank {
		background: var(--fc-accent);
		color: #ffffff;
	}

	.name {
		max-width: 100%;
		margin-top: 0.6rem;
		font-size: 0.9375rem;
		font-weight: 600;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.owner,
	.score {
		max-width: 100%;
		font-size: 0.8125rem;
		color: var(--fc-muted);
	}

	/* «Dein Outfit» in der Akzentfarbe */
	.owner.own {
		color: var(--fc-accent-text);
		font-weight: 500;
	}

	.flame {
		color: var(--fc-accent);
	}

	/* Liste der weiteren Plätze: Zeilen mit Haarlinien */
	.ranking {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.entry {
		display: flex;
		align-items: center;
		gap: 0.9rem;
		padding: 0.6rem 0.75rem;
	}

	.entry + .entry {
		border-top: 1px solid var(--fc-border);
	}

	/* eigene Zeile: heller Orange-Hintergrund, die Trennlinien darüber und darunter entfallen */
	.entry.mine,
	.entry.mine + .entry {
		border-top-color: transparent;
	}

	.entry.mine {
		border-radius: 16px;
		background: var(--fc-accent-soft);
	}

	.number {
		width: 2ch;
		font-size: 1.0625rem;
		font-weight: 600;
		color: var(--fc-muted);
		text-align: center;
		font-variant-numeric: tabular-nums;
	}

	.mini {
		display: block;
		width: 44px;
		flex-shrink: 0;
		padding: 0.35rem 0.6rem;
		border-radius: 12px;
	}

	.entry.mine .mini {
		background: var(--fc-surface);
	}

	.who {
		display: flex;
		flex-direction: column;
		flex: 1;
		min-width: 0;
	}

	.entry .name {
		margin-top: 0;
		font-size: 1rem;
	}

	.points {
		font-weight: 600;
		white-space: nowrap;
		font-variant-numeric: tabular-nums;
	}
</style>
