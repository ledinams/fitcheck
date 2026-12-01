<script>
	// Kompakte Karte für ein Battle in der Übersicht: zwei Mini-Puppen, «VS» und der Stand.
	// Die ganze Karte ist ein Link zum VS-Screen.
	import { timeLeftLabel } from '#lib/dates.js';
	import Mannequin from '#lib/components/Mannequin.svelte';

	let { battle } = $props();

	let isClosed = $derived(battle.status === 'closed');
</script>

<a class="fc-card fc-card-link battle-card" href="/battles/{battle._id}">
	<div class="duel">
		<div class="fighter" class:won={battle.winner === 'A'} class:lost={battle.winner === 'B'}>
			{#if battle.winner === 'A'}<span class="crown" aria-hidden="true">👑</span>{/if}
			<div class="doll"><Mannequin items={battle.outfitA.items} pose={battle.outfitA.pose} lazy /></div>
			<span class="name">{battle.outfitA.name}</span>
			<span class="owner">von {battle.outfitA.ownerName}</span>
		</div>

		<span class="vs" aria-hidden="true">VS</span>

		<div class="fighter" class:won={battle.winner === 'B'} class:lost={battle.winner === 'A'}>
			{#if battle.winner === 'B'}<span class="crown" aria-hidden="true">👑</span>{/if}
			<div class="doll"><Mannequin items={battle.outfitB.items} pose={battle.outfitB.pose} lazy /></div>
			<span class="name">{battle.outfitB.name}</span>
			<span class="owner">von {battle.outfitB.ownerName}</span>
		</div>
	</div>

	<div class="foot">
		{#if battle.showResult}
			<!-- Stand als Mini-Balken (Lime = links, Pink = rechts) -->
			<span class="mini-bar" aria-hidden="true"><span style="width:{battle.percentA}%"></span></span>
			<span class="stand">{battle.percentA} % : {battle.percentB} %</span>
		{/if}

		<span class="info">
			{battle.total}
			{battle.total === 1 ? 'Stimme' : 'Stimmen'} ·
			{isClosed ? 'beendet' : timeLeftLabel(battle.endsAt)}
		</span>

		{#if battle.canVote}
			<span class="fc-badge fc-badge-pink">Jetzt abstimmen</span>
		{:else if battle.myVote}
			<span class="fc-badge">Abgestimmt ✓</span>
		{:else if battle.isParticipant}
			<span class="fc-badge fc-badge-accent">Dein Battle</span>
		{/if}
	</div>
</a>

<style>
	.battle-card {
		padding: 1rem;
	}

	.battle-card:hover {
		border-color: rgba(var(--fc-pink-rgb), 0.6);
	}

	.duel {
		position: relative;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.5rem;
	}

	.fighter {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		min-width: 0;
	}

	.fighter.lost {
		opacity: 0.5;
	}

	.doll {
		width: 100%;
		max-width: 110px;
	}

	.crown {
		position: absolute;
		top: -0.5rem;
		font-size: 1.4rem;
		z-index: 7;
	}

	.name {
		max-width: 100%;
		margin-top: 0.4rem;
		font-weight: 700;
		font-size: 0.9rem;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.owner {
		font-size: 0.76rem;
		color: var(--fc-muted);
	}

	.vs {
		position: absolute;
		top: 36%;
		left: 50%;
		transform: translate(-50%, -50%) rotate(-6deg);
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border-radius: 50%;
		background: var(--fc-pink);
		border: 3px solid var(--fc-card);
		color: #ffffff;
		font-family: var(--fc-font-head);
		font-size: 0.95rem;
		z-index: 8;
	}

	.foot {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem 0.75rem;
		margin-top: 0.9rem;
		padding-top: 0.8rem;
		border-top: 1px solid var(--fc-border);
	}

	.mini-bar {
		flex: 1 1 100%;
		height: 8px;
		border-radius: 999px;
		background: var(--fc-pink);
		overflow: hidden;
	}

	.mini-bar span {
		display: block;
		height: 100%;
		background: var(--fc-accent);
		border-right: 2px solid var(--fc-card);
	}

	.stand {
		font-weight: 800;
		font-size: 0.85rem;
	}

	.info {
		font-size: 0.8rem;
		color: var(--fc-muted);
	}

	.foot .fc-badge {
		margin-left: auto;
	}
</style>
