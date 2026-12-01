<script>
	// Bewertung mit 1–5 🔥.
	// Jede Flamme ist ein Absende-Button desselben Formulars: Der geklickte Button
	// schickt seinen Wert (name="score" value="4") an die Form Action "?/rate".
	import { enhance } from '$app/forms';

	let { outfitId, mine = 0 } = $props(); // mine = eigene bisherige Bewertung (0 = noch keine)

	let hover = $state(0); // Flamme unter dem Mauszeiger (für die Vorschau)
	let busy = $state(false);

	// Angezeigt wird die Vorschau – oder, ohne Maus darüber, die eigene Bewertung.
	let shown = $derived(hover || mine);
</script>

<form
	method="POST"
	action="?/rate"
	class="flames"
	aria-label="Outfit bewerten"
	use:enhance={() => {
		busy = true;
		return async ({ update }) => {
			await update();
			busy = false;
			hover = 0;
		};
	}}
>
	<input type="hidden" name="outfitId" value={outfitId} />
	{#each [1, 2, 3, 4, 5] as score (score)}
		<button
			type="submit"
			name="score"
			value={score}
			class="flame"
			class:on={score <= shown}
			aria-label="{score} von 5 Flammen vergeben"
			aria-pressed={mine === score}
			disabled={busy}
			onmouseenter={() => (hover = score)}
			onmouseleave={() => (hover = 0)}
		>
			🔥
		</button>
	{/each}
</form>

<p class="hint">
	{mine > 0 ? `Deine Bewertung: ${mine} 🔥 – tippen zum Ändern` : 'Tippe auf eine Flamme zum Bewerten'}
</p>

<style>
	.flames {
		display: flex;
		justify-content: center;
		gap: 0;
	}

	.flame {
		width: 44px; /* Touch-Ziel mind. 44 px */
		height: 44px;
		padding: 0;
		border: 0;
		border-radius: 12px;
		background: transparent;
		font-size: 1.45rem;
		line-height: 1;
		/* nicht vergebene Flammen: grau und blass */
		filter: grayscale(1);
		opacity: 0.32;
		transition:
			opacity 0.12s ease,
			filter 0.12s ease,
			transform 0.12s ease;
	}

	.flame.on {
		filter: none;
		opacity: 1;
	}

	.flame:hover:not(:disabled) {
		transform: scale(1.18);
	}

	.hint {
		margin: 0.1rem 0 0;
		font-size: 0.74rem;
		color: var(--fc-muted);
		text-align: center;
	}
</style>
