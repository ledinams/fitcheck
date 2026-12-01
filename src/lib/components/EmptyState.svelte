<script>
	// Leerzustand: ruhige Illustration + klarer nächster Schritt.
	// Wird überall gezeigt, wo (noch) keine Daten da sind.
	//
	// Props:
	// - title, text: Überschrift und Erklärung
	// - href, cta:   optionaler Button (Ziel und Beschriftung)
	// - icon:        'hanger' (Kleiderbügel), 'dice' (Würfel) oder 'vs' (Battle)
	// - children:    optional eigener Inhalt unter dem Text
	let { title, text = '', href = '', cta = '', icon = 'hanger', children } = $props();
</script>

<div class="empty fc-card">
	<!-- Alle Illustrationen sind selbst gezeichnete SVGs (keine fremden Grafiken) -->
	<svg class="art" viewBox="0 0 160 120" aria-hidden="true">
		{#if icon === 'dice'}
			<rect x="46" y="26" width="68" height="68" rx="16" class="line" transform="rotate(-8 80 60)" />
			<g transform="rotate(-8 80 60)" class="dot">
				<circle cx="64" cy="44" r="5" />
				<circle cx="96" cy="44" r="5" />
				<circle cx="80" cy="60" r="5" />
				<circle cx="64" cy="76" r="5" />
				<circle cx="96" cy="76" r="5" />
			</g>
		{:else if icon === 'vs'}
			<path d="M34 34 L50 86 L66 34" class="line" />
			<path d="M124 42 Q104 26 96 44 Q92 58 108 60 Q126 62 122 78 Q114 94 92 80" class="line" />
		{:else}
			<path d="M80 44 V35 c0 -7 11 -8 11 -18 a11 11 0 1 0 -22 0" class="line" />
			<path d="M80 44 L24 84 c-7 5 -4 13 5 13 h102 c9 0 12 -8 5 -13 Z" class="line" />
		{/if}
		<!-- ein einzelner oranger Punkt als kleiner Akzent -->
		<circle cx="140" cy="24" r="4" class="spark" />
	</svg>

	<h2 class="title">{title}</h2>
	{#if text}
		<p class="text-secondary mb-0">{text}</p>
	{/if}

	{#if children}
		<div class="mt-3">{@render children()}</div>
	{/if}

	{#if href}
		<a class="btn btn-primary mt-4" {href}>{cta}</a>
	{/if}
</div>

<style>
	.empty {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		padding: 3rem 1.5rem;
	}

	.art {
		width: 130px;
		margin-bottom: 1.25rem;
	}

	.line {
		fill: none;
		stroke: var(--fc-ink);
		stroke-width: 4;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.dot {
		fill: var(--fc-ink);
	}

	.spark {
		fill: var(--fc-accent);
	}

	.title {
		margin-bottom: 0.5rem;
	}

	p {
		max-width: 38ch;
	}
</style>
