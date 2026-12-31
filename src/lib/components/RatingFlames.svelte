<script>
	// Bewertung mit 1 bis 5 Flammen.
	// Jede Flamme ist ein Absende-Button desselben Formulars: Der geklickte Button
	// schickt seinen Wert (name="score" value="4") an die Form Action "?/rate".
	import { enhance } from '$app/forms';

	// name = Name des Outfits (für Screenreader), mine = eigene bisherige Bewertung (0 = noch keine)
	let { outfitId, name, mine = 0 } = $props();

	let hover = $state(0); // Flamme unter dem Mauszeiger (für die Vorschau)
	let busy = $state(false);

	// Angezeigt wird die Vorschau oder, ohne Maus darüber, die eigene Bewertung.
	let shown = $derived(hover || mine);
</script>

<form
	method="POST"
	action="?/rate"
	class="flames"
	aria-label="«{name}» bewerten"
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
			<!-- Ob eine Flamme vergeben ist, zeigt die Farbe (Klasse "on", siehe CSS) -->
			<i class="bi bi-fire" aria-hidden="true"></i>
		</button>
	{/each}
</form>

<p class="hint">
	{mine > 0
		? `Deine Bewertung: ${mine} von 5 Flammen. Tippe, um sie zu ändern.`
		: 'Tippe auf eine Flamme, um zu bewerten.'}
</p>

<style>
	/* fünf gleich breite Felder nebeneinander */
	.flames {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: 0.4rem;
	}

	.flame {
		min-height: 44px; /* Touch-Ziel mind. 44 px */
		padding: 0;
		border: 0;
		border-radius: 12px;
		background: var(--fc-card);
		/* nicht vergebene Flammen: grau (aber dunkel genug, dass man sie als Knopf erkennt) */
		color: #86868b;
		font-size: 1.15rem;
		line-height: 1;
		transition:
			background 0.12s ease,
			color 0.12s ease;
	}

	/* vergebene Flammen: orange auf hellem Orange */
	.flame.on {
		background: var(--fc-accent-soft);
		color: var(--fc-accent);
	}

	.hint {
		margin: 0.5rem 0 0;
		font-size: 0.8125rem;
		color: var(--fc-muted);
	}
</style>
