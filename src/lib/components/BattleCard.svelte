<script>
	// Kompakte Karte für ein Battle in der Übersicht: links zwei Mini-Puppen mit «VS»,
	// rechts Status, Namen und Stand. Die ganze Karte ist ein Link zum VS-Screen.
	import { timeLeftLabel } from '#lib/dates.js';
	import Mannequin from '#lib/components/Mannequin.svelte';

	let { battle } = $props();

	let isClosed = $derived(battle.status === 'closed');
</script>

<a class="fc-card-outline battle-card" href="/battles/{battle._id}">
	<div class="duel">
		<!-- Die Seite, die verloren hat, wird blasser dargestellt -->
		<div class="tile fc-image-bg" class:lost={battle.winner === 'B'}>
			<div class="doll"><Mannequin items={battle.outfitA.items} pose={battle.outfitA.pose} lazy /></div>
		</div>

		<span class="vs" aria-hidden="true">VS</span>

		<div class="tile fc-image-bg" class:lost={battle.winner === 'A'}>
			<div class="doll"><Mannequin items={battle.outfitB.items} pose={battle.outfitB.pose} lazy /></div>
		</div>
	</div>

	<div class="text">
		<!-- Status als Badge: «Live» in der Akzentfarbe, «Beendet» in Grau -->
		{#if isClosed}
			<span class="fc-badge">Beendet</span>
		{:else}
			<span class="fc-badge fc-badge-accent">
				<span class="live-dot" aria-hidden="true"></span>
				Live
			</span>
		{/if}

		<p class="names">
			<strong class:won={battle.winner === 'A'}>{battle.outfitA.name}</strong>
			<span class="versus">vs</span>
			<strong class:won={battle.winner === 'B'}>{battle.outfitB.name}</strong>
		</p>

		<p class="info">
			{#if battle.showResult}
				{battle.percentA} : {battle.percentB} ·
			{/if}
			{battle.total}
			{battle.total === 1 ? 'Stimme' : 'Stimmen'}
			{#if !isClosed}
				· {timeLeftLabel(battle.endsAt)}
			{/if}
		</p>

		<!-- Was kann ICH hier tun? -->
		{#if battle.canVote}
			<p class="mine todo">Jetzt abstimmen</p>
		{:else if battle.myVote}
			<p class="mine">Du hast abgestimmt</p>
		{:else if battle.isParticipant}
			<p class="mine">Dein Battle</p>
		{/if}
	</div>
</a>

<style>
	.battle-card {
		display: grid;
		grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
		align-items: center;
		gap: 0.9rem;
		padding: 0.75rem;
		color: var(--fc-ink);
		text-decoration: none;
		transition: border-color 0.2s ease;
	}

	.battle-card:hover,
	.battle-card:focus-visible {
		border-color: var(--fc-border-strong);
	}

	.duel {
		position: relative;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.4rem;
	}

	.tile {
		padding: 0.6rem 0.5rem 0.4rem;
		border-radius: 16px;
	}

	.tile.lost {
		opacity: 0.45;
	}

	.doll {
		max-width: 62px;
		margin: 0 auto;
	}

	/* «VS» als weisser Kreis genau zwischen den beiden Kacheln */
	.vs {
		position: absolute;
		top: 50%;
		left: 50%;
		z-index: 8;
		transform: translate(-50%, -50%);
		display: grid;
		place-items: center;
		width: 30px;
		height: 30px;
		border-radius: 50%;
		background: var(--fc-surface);
		box-shadow: 0 1px 4px rgba(0, 0, 0, 0.14);
		font-size: 0.6875rem;
		font-weight: 700;
	}

	.text {
		min-width: 0;
	}

	.live-dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--fc-accent);
	}

	.names {
		display: flex;
		flex-direction: column;
		margin: 0.5rem 0 0.25rem;
		line-height: 1.25;
	}

	.names strong {
		font-weight: 600;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	/* Verlierer-Name wird grau, sobald es einen Gewinner gibt */
	.names:has(.won) strong:not(.won) {
		color: var(--fc-muted);
		font-weight: 500;
	}

	.versus {
		font-size: 0.8125rem;
		color: var(--fc-muted);
	}

	.info,
	.mine {
		margin: 0;
		font-size: 0.8125rem;
		color: var(--fc-muted);
	}

	.mine {
		margin-top: 0.2rem;
	}

	/* «Jetzt abstimmen» fällt als einziger Hinweis in der Akzentfarbe auf */
	.mine.todo {
		color: var(--fc-accent-text);
		font-weight: 600;
	}
</style>
