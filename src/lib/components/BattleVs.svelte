<script>
	// VS-Screen eines Battles: zwei Puppen nebeneinander, grosses «VS» in der Mitte.
	// - Darf man abstimmen, ist jede Seite ein Absende-Button (ein Tipp = eine Stimme).
	// - Danach (oder wenn man nicht abstimmen darf) erscheinen animierte Prozent-Balken.
	// - Ist das Battle beendet, bekommt der Gewinner Krone, Glow und Konfetti.
	import { enhance } from '$app/forms';
	import { BATTLE_MAX_VOTES } from '#lib/constants.js';
	import { timeLeftLabel } from '#lib/dates.js';
	import Mannequin from '#lib/components/Mannequin.svelte';

	let { battle } = $props();

	let voting = $state(false);

	// Beide Seiten als Liste, damit das Markup nur einmal geschrieben werden muss
	let sides = $derived([
		{ key: 'A', outfit: battle.outfitA, percent: battle.percentA, votes: battle.votesA },
		{ key: 'B', outfit: battle.outfitB, percent: battle.percentB, votes: battle.votesB }
	]);

	let isClosed = $derived(battle.status === 'closed');
	let winnerOutfit = $derived(
		battle.winner === 'A' ? battle.outfitA : battle.winner === 'B' ? battle.outfitB : null
	);

	// Konfetti: 16 Schnipsel mit zufälliger Position, Verzögerung und Farbe
	const CONFETTI_COLORS = ['#c6ff3d', '#ff3d8b', '#f5f5f7'];
	const confetti = Array.from({ length: 16 }, (_, index) => ({
		left: Math.round(Math.random() * 100),
		delay: (Math.random() * 0.8).toFixed(2),
		color: CONFETTI_COLORS[index % CONFETTI_COLORS.length]
	}));
</script>

<!-- Statuszeile -->
<p class="status" role="status">
	{#if isClosed}
		{#if winnerOutfit}
			<span aria-hidden="true">🏆</span>
			«{winnerOutfit.name}» gewinnt mit {Math.max(battle.percentA, battle.percentB)} %
		{:else}
			<span aria-hidden="true">🤝</span>
			Unentschieden – beide Fits sind gleich hart
		{/if}
	{:else if battle.canVote}
		Welcher Fit ist härter? Tippe auf deinen Favoriten.
	{:else if battle.myVote}
		Du hast für «{battle.myVote === 'A' ? battle.outfitA.name : battle.outfitB.name}» gestimmt.
	{:else}
		Du bist selbst dabei – abstimmen dürfen nur andere.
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

			<div class="side side-{side.key}" class:won class:lost>
				{#if won}
					<span class="crown" role="img" aria-label="Gewinner">👑</span>
					<div class="confetti" aria-hidden="true">
						{#each confetti as piece, index (index)}
							<span style="left:{piece.left}%;animation-delay:{piece.delay}s;background:{piece.color}"></span>
						{/each}
					</div>
				{/if}

				<div class="doll">
					<Mannequin items={side.outfit.items} pose={side.outfit.pose} />
				</div>

				<h2 class="name">{side.outfit.name}</h2>
				<p class="owner">von {side.outfit.ownerName}</p>

				{#if battle.canVote}
					<!-- name/value: So weiss die Action, für welche Seite gestimmt wurde -->
					<button type="submit" name="choice" value={side.key} class="btn btn-pink vote" disabled={voting}>
						{#if voting}
							<span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
						{:else}
							<i class="bi bi-hand-thumbs-up-fill" aria-hidden="true"></i>
						{/if}
						Stimme für diesen Fit
					</button>
				{/if}
			</div>
		{/each}

		<div class="vs" aria-hidden="true">VS</div>
	</div>
</form>

<!-- Ergebnis: animierte Prozent-Balken -->
{#if battle.showResult}
	<div class="result fc-card" aria-label="Zwischenstand">
		<!-- Zahlen in Textfarbe; der farbige Punkt daneben zeigt, zu welcher Seite sie gehören -->
		<div class="numbers">
			<span class="percent"><span class="swatch a" aria-hidden="true"></span>{battle.percentA} %</span>
			<span class="votes">
				{battle.total}
				{battle.total === 1 ? 'Stimme' : 'Stimmen'}
			</span>
			<span class="percent">{battle.percentB} %<span class="swatch b" aria-hidden="true"></span></span>
		</div>
		<!-- Der Balken startet bei 50:50 und wächst auf den echten Wert (CSS-Animation) -->
		<div class="bar">
			<div class="fill" style="--percent:{battle.percentA}%"></div>
		</div>
		<div class="numbers small">
			<span>{battle.votesA} für «{battle.outfitA.name}»</span>
			<span>{battle.votesB} für «{battle.outfitB.name}»</span>
		</div>
	</div>
{/if}

<p class="meta">
	{#if isClosed}
		Battle beendet · {battle.total} {battle.total === 1 ? 'Stimme' : 'Stimmen'}
	{:else}
		<i class="bi bi-clock" aria-hidden="true"></i>
		{timeLeftLabel(battle.endsAt)} · endet nach {BATTLE_MAX_VOTES} Stimmen oder 48 Stunden
	{/if}
</p>

<style>
	.status {
		margin-bottom: 1rem;
		font-weight: 700;
		font-size: 1.05rem;
		text-align: center;
	}

	.arena {
		position: relative;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.side {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 1.25rem 0.75rem 1rem;
		border: 1px solid var(--fc-border);
		border-radius: var(--fc-radius);
		background:
			radial-gradient(circle at 50% 30%, rgba(var(--fc-accent-rgb), 0.1), transparent 60%), var(--fc-card);
		text-align: center;
		overflow: hidden;
		transition:
			opacity 0.3s ease,
			border-color 0.3s ease;
	}

	.side-B {
		background:
			radial-gradient(circle at 50% 30%, rgba(var(--fc-pink-rgb), 0.12), transparent 60%), var(--fc-card);
	}

	/* Gewinner: Lime-Rahmen mit Glow. Verlierer: blasser. */
	.side.won {
		border-color: var(--fc-accent);
		box-shadow: 0 0 40px rgba(var(--fc-accent-rgb), 0.28);
		animation: glow 1.6s ease-in-out 2;
	}

	.side.lost {
		opacity: 0.55;
	}

	@keyframes glow {
		50% {
			box-shadow: 0 0 70px rgba(var(--fc-accent-rgb), 0.5);
		}
	}

	.doll {
		width: 100%;
		max-width: 190px;
	}

	.crown {
		position: absolute;
		top: 0.4rem;
		left: 50%;
		z-index: 7;
		font-size: 2rem;
		transform: translateX(-50%) rotate(-8deg);
		animation: drop 0.5s ease-out;
	}

	@keyframes drop {
		from {
			transform: translate(-50%, -40px) rotate(-30deg);
			opacity: 0;
		}
	}

	.name {
		margin: 0.6rem 0 0.15rem;
		font-size: clamp(0.9rem, 3.4vw, 1.25rem);
	}

	.owner {
		margin: 0;
		color: var(--fc-muted);
		font-size: 0.85rem;
	}

	.vote {
		margin-top: 0.9rem;
		width: 100%;
		font-size: 0.9rem;
	}

	/* Das grosse «VS» sitzt genau zwischen den beiden Seiten */
	.vs {
		position: absolute;
		top: 38%;
		left: 50%;
		z-index: 8;
		transform: translate(-50%, -50%) rotate(-6deg);
		display: grid;
		place-items: center;
		width: clamp(52px, 12vw, 84px);
		height: clamp(52px, 12vw, 84px);
		border-radius: 50%;
		background: var(--fc-pink);
		border: 4px solid var(--fc-bg);
		color: #ffffff;
		font-family: var(--fc-font-head);
		font-size: clamp(1.1rem, 4vw, 1.9rem);
		box-shadow: 0 8px 30px rgba(var(--fc-pink-rgb), 0.5);
	}

	/* Konfetti fällt über die Gewinner-Seite */
	.confetti {
		position: absolute;
		inset: 0;
		pointer-events: none;
	}

	.confetti span {
		position: absolute;
		top: -12px;
		width: 7px;
		height: 12px;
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

	/* Ergebnis */
	.result {
		margin-top: 0.75rem;
		padding: 1rem 1.1rem;
	}

	.numbers {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.75rem;
	}

	.percent {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-family: var(--fc-font-head);
		font-size: clamp(1.5rem, 6vw, 2.2rem);
	}

	.swatch {
		width: 12px;
		height: 12px;
		border-radius: 50%;
	}

	.swatch.a {
		background: var(--fc-accent);
	}

	.swatch.b {
		background: var(--fc-pink);
	}

	.votes {
		color: var(--fc-muted);
		font-size: 0.85rem;
		font-weight: 600;
	}

	.bar {
		height: 14px;
		margin: 0.5rem 0;
		border-radius: 999px;
		background: var(--fc-pink); /* rechter Teil (B) */
		overflow: hidden;
	}

	.fill {
		height: 100%;
		width: var(--percent);
		background: var(--fc-accent); /* linker Teil (A) */
		border-right: 3px solid var(--fc-bg);
		animation: grow 0.6s ease-out;
	}

	@keyframes grow {
		from {
			width: 50%;
		}
	}

	.numbers.small {
		font-size: 0.8rem;
		color: var(--fc-muted);
	}

	.numbers.small span:last-child {
		text-align: right;
	}

	.meta {
		margin: 0.9rem 0 0;
		color: var(--fc-muted);
		font-size: 0.85rem;
		text-align: center;
	}
</style>
