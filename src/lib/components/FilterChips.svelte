<script>
	// Filter-Chips: eine Reihe von Knöpfen, von denen genau einer aktiv ist.
	//
	// Props:
	// - options: [{ value, label, emoji?, count? }]
	// - value:   aktuell gewählter Wert – mit bind:value an die Eltern-Seite gekoppelt
	// - label:   Beschreibung der Gruppe für Screenreader
	// - scroll:  true = eine Zeile zum seitlichen Wischen (Handy)
	let { options, value = $bindable(''), label, scroll = false } = $props();
</script>

<div class="fc-chips" class:fc-chips-scroll={scroll} role="group" aria-label={label}>
	{#each options as option (option.value)}
		<!-- aria-pressed sagt Screenreadern, welcher Chip gerade aktiv ist -->
		<button
			type="button"
			class="fc-chip"
			class:active={value === option.value}
			aria-pressed={value === option.value}
			onclick={() => (value = option.value)}
		>
			{#if option.emoji}
				<span aria-hidden="true">{option.emoji}</span>
			{/if}
			{option.label}
			{#if option.count !== undefined}
				<span class="count">{option.count}</span>
			{/if}
		</button>
	{/each}
</div>
