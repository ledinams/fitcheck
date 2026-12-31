<script>
	// VS-Screen eines Battles: zwei Puppen nebeneinander, «VS» in der Mitte.
	// - Darf man abstimmen, hat jede Seite einen Button «Stimme geben» (ein Tipp = eine Stimme).
	// - Danach (oder wenn man nicht abstimmen darf) erscheinen die Prozentwerte und ein Balken.
	// - Ist das Battle beendet, bekommt der Gewinner ein Badge und Konfetti.
	import { enhance } from '$app/forms';
	import { BATTLE_MAX_VOTES } from '#lib/constants.js';
	import { timeLeftLabel } from '#lib/dates.js';
	import Mannequin from '#lib/components/Mannequin.svelte';

	let { battle } = $props();

	let voting = $state(false);

	// Beide Seiten als Liste, damit das Markup nur einmal geschrieben werden muss
	let sides = $derived([
		{ key: 'A', outfit: battle.outfitA, percent: battle.percentA },
		{ key: 'B', outfit: battle.outfitB, percent: battle.percentB }
	]);

	let isClosed = $derived(battle.status === 'closed');
	let winnerOutfit = $derived(
		battle.winner === 'A' ? battle.outfitA : battle.winner === 'B' ? battle.outfitB : null
	);

	// Welche Seite liegt vorne? Ihre Prozentzahl wird schwarz, die andere grau.
	let leader = $derived.by(() => {
		if (battle.percentA > battle.percentB) return 'A';
		if (battle.percentB > battle.percentA) return 'B';
		return null; // Gleichstand
	});

	// Konfetti: 16 Schnipsel mit zufälliger Position, Verzögerung und Farbe
	const CONFETTI_COLORS = ['#111111', '#ff5b2e', '#c7c7cc'];
	const confetti = Array.from({ length: 16 }, (_, index) => ({
		left: Math.round(Math.random() * 100),
		delay: (Math.random() * 0.8).toFixed(2),
		color: CONFETTI_COLORS[index % CONFETTI_COLORS.length]
	}));
</script>

<!-- Statuszeile direkt unter dem Seitentitel -->
<p class="fc-sub status" role="status">
	{#if isClosed}
		{#if winnerOutfit}
			«{winnerOutfit.name}» gewinnt mit {Math.max(battle.percentA, battle.percentB)} %.
		{:else}
			Unentschieden: Beide Outfits haben gleich viele Stimmen.
		{/if}
	{:else if battle.canVote}
		Tippe auf deinen Favoriten.
	{:else if battle.myVote}
		Deine Stimme ist gezählt.
	{:else}
		Du bist selbst dabei. Abstimmen dürfen nur andere.
	{/if}
</p>

<form
	method="POST"
	action="?/vote"
	use:enhance={() => {
		voting = true;
		return async ({ update }) => {
			await update();
			voting = false;
		};
	}}
>
	<div class="arena">
		{#each sides as side (side.key)}
			{@const won = isClosed && battle.winner === side.key}
			{@const lost = isClosed && battle.winner !== 'draw' && battle.winner !== side.key}

			<div class="side" class:lost>
				<!-- Kachel mit der Puppe. Die Seite, für die man gestimmt hat, bekommt einen schwarzen Rahmen. -->
				<div class="tile fc-image-bg" class:chosen={battle.myVote === side.key}>
					{#if won}
						<span class="fc-badge fc-badge-white winner">
							<i class="bi bi-trophy-fill" aria-hidden="true"></i>
							Gewinner
						</span>
						<div class="confetti" aria-hidden="true">
							{#each confetti as piece, index (index)}
								<span style="left:{piece.left}%;animation-delay:{piece.delay}s;background:{piece.color}"></span>
							{/each}
						</div>
					{/if}

					<div class="doll">
						<Mannequin items={side.outfit.items} pose={side.outfit.pose} />
					</div>

					<!-- Das «VS» hängt an der rechten Kante der linken Kachel und ragt in den Abstand hinein -->
					{#if side.key === 'A'}
						<span class="vs" aria-hidden="true">VS</span>
					{/if}
				</div>

				<h2 class="name">{side.outfit.name}</h2>
				<p class="owner">von {side.outfit.ownerName}</p>

				{#if battle.canVote}
					<!-- name/value: So weiss die Action, für welche Seite gestimmt wurde -->
					<button
						type="submit"
						name="choice"
						value={side.key}
						class="btn btn-primary vote"
						disabled={voting}
						aria-label="Stimme geben für «{side.outfit.name}»"
					>
						{#if voting}
							<span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
						{/if}
						Stimme geben
					</button>
				{:else if battle.showResult}
					<p class="percent fc-number" class:leading={leader === side.key}>{side.percent} %</p>
					{#if battle.myVote === side.key}
						<p class="yours">Deine Stimme</p>
					{/if}
				{/if}
			</div>
		{/each}
	</div>
</form>

<!-- Ergebnis als ein Balken: der schwarze Teil gehört der linken Seite -->
{#if battle.showResult}
	<div class="bar" role="img" aria-label="Stand: {battle.percentA} zu {battle.percentB} Prozent">
		<!-- Der Balken startet bei 50:50 und wächst auf den echten Wert (CSS-Animation) -->
		<div class="fill" style="--percent:{battle.percentA}%"></div>
	</div>
{/if}

<p class="meta">
	{battle.total}
	{battle.total === 1 ? 'Stimme' : 'Stimmen'} ·
	{#if isClosed}
		Battle beendet
	{:else}
		{timeLeftLabel(battle.endsAt)} (endet nach {BATTLE_MAX_VOTES} Stimmen oder 48 Stunden)
	{/if}
</p>

<style>
	.status {
		margin-bottom: 1.25rem;
	}

	.arena {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.side {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		min-width: 0;
		transition: opacity 0.3s ease;
	}

	/* Verlierer: blasser */
	.side.lost .tile {
		opacity: 0.5;
	}

	/* Der Text wird nur grau, nicht durchsichtig: So bleibt er gut lesbar (Kontrast 5 : 1) */
	.side.lost .name {
		color: var(--fc-muted);
	}

	.tile {
		position: relative;
		width: 100%;
		/* oben viel Luft: Dort sitzt bei einem beendeten Battle das Badge «Gewinner» */
		padding: 2.75rem 0.75rem 1rem;
		border: 2px solid transparent;
		border-radius: var(--fc-radius);
	}

	/* Meine Wahl: schwarzer Rahmen */
	.tile.chosen {
		border-color: var(--fc-ink);
	}

	.doll {
		width: 100%;
		max-width: 170px;
		margin: 0 auto;
	}

	/* «VS» als weisser Kreis: halb auf der linken Kachel, halb im Abstand zur rechten */
	.vs {
		position: absolute;
		top: 50%;
		right: 0;
		z-index: 8;
		/* 50 % der eigenen Breite + halber Spaltenabstand (0.75rem / 2) + Rahmen der Kachel */
		transform: translate(calc(50% + 0.375rem + 2px), -50%);
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border-radius: 50%;
		background: var(--fc-surface);
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.14);
		font-size: 0.875rem;
		font-weight: 700;
	}

	.winner {
		position: absolute;
		top: 0.6rem;
		left: 50%;
		z-index: 7;
		transform: translateX(-50%);
		animation: drop 0.5s ease-out;
	}

	.winner .bi {
		color: var(--fc-accent);
	}

	@keyframes drop {
		from {
			transform: translate(-50%, -24px);
			opacity: 0;
		}
	}

	.name {
		max-width: 100%;
		margin: 0.75rem 0 0.1rem;
		font-size: 1.0625rem;
		font-weight: 600;
		letter-spacing: -0.012em;
	}

	.owner {
		margin: 0;
		font-size: 0.875rem;
		color: var(--fc-muted);
	}

	.vote {
		width: 100%;
		margin-top: 0.75rem;
	}

	.percent {
		margin: 0.6rem 0 0;
		font-size: clamp(1.5rem, 6vw, 2rem);
		color: #8e8e93; /* die Seite, die hinten liegt, ist grau */
	}

	.percent.leading {
		color: var(--fc-ink);
	}

	.yours {
		margin: 0.25rem 0 0;
		font-size: 0.8125rem;
		font-weight: 500;
		color: var(--fc-accent-text);
	}

	/* Konfetti fällt über die Gewinner-Kachel (overflow: hidden schneidet es am Rand ab) */
	.confetti {
		position: absolute;
		inset: 0;
		border-radius: inherit;
		overflow: hidden;
		pointer-events: none;
	}

	.confetti span {
		position: absolute;
		top: -12px;
		width: 6px;
		height: 11px;
		border-radius: 2px;
		opacity: 0;
		animation: fall 1.8s ease-in 2;
	}

	@keyframes fall {
		0% {
			transform: translateY(0) rotate(0deg);
			opacity: 1;
		}
		100% {
			transform: translateY(420px) rotate(540deg);
			opacity: 0;
		}
	}

	/* Ergebnis-Balken */
	.bar {
		height: 8px;
		margin-top: 1.5rem;
		border-radius: 999px;
		background: var(--fc-card-2); /* rechter Teil (B) */
		overflow: hidden;
	}

	.fill {
		height: 100%;
		width: var(--percent);
		border-radius: 999px;
		background: var(--fc-ink); /* linker Teil (A) */
		animation: grow 0.6s ease-out;
	}

	@keyframes grow {
		from {
			width: 50%;
		}
	}

	.meta {
		margin: 0.9rem 0 0;
		color: var(--fc-muted);
		font-size: 0.875rem;
		text-align: center;
	}
</style>
