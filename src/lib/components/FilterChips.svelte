<script>
	// Filter-Chips: eine Reihe von Knöpfen, von denen genau einer aktiv ist.
	//
	// Props:
	// - options: [{ value, label, count?, ghost? }]   ghost: true = Gespenst-Symbol vor dem Text
	// - value:   aktuell gewählter Wert – mit bind:value an die Eltern-Seite gekoppelt
	// - label:   Beschreibung der Gruppe für Screenreader
	// - scroll:  true = eine Zeile zum seitlichen Wischen (Handy)
	import GhostIcon from '#lib/components/GhostIcon.svelte';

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
			{#if option.ghost}
				<span class="ghost"><GhostIcon /></span>
			{/if}
			{option.label}
			{#if option.count !== undefined}
				<span class="count">{option.count}</span>
			{/if}
		</button>
	{/each}
</div>

<style>
	/* Gespenst in Orange (das Zeichen für «vergessen»), auf dem aktiven schwarzen Chip in Weiss */
	.ghost {
		display: inline-flex;
		color: var(--fc-accent);
	}

	.active .ghost {
		color: #ffffff;
	}
</style>
