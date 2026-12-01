<script>
	// Karte für ein Teil im Kleiderschrank: Bild auf einer grauen Kachel, darunter Name
	// und eine Zeile mit Kategorie und Tragen. Die ganze Karte ist ein Link zur Detailseite.
	import { getCategory } from '#lib/constants.js';
	import { wornLabel } from '#lib/dates.js';
	import { isForgotten } from '#lib/outfitLogic.js';
	import GhostIcon from '#lib/components/GhostIcon.svelte';

	let { item } = $props();

	let category = $derived(getCategory(item.category));
	let forgotten = $derived(isForgotten(item));

	// Zweite Zeile: Bei vergessenen oder nie getragenen Teilen steht, WIE LANGE das Teil
	// nicht getragen wurde – sonst, WIE OFT.
	let wornText = $derived(
		forgotten || item.wearCount === 0 ? wornLabel(item.lastWornAt) : `${item.wearCount}× getragen`
	);
</script>

<a class="item-card" href="/closet/{item._id}">
	<div class="image fc-image-bg">
		<!-- freigestellte Bilder ganz zeigen (contain), normale Fotos füllen die Fläche (cover) -->
		<img
			class:photo={!item.transparent}
			src="/api/images/{item.imageId}"
			alt={item.name}
			loading="lazy"
		/>
		{#if forgotten}
			<span class="fc-badge fc-badge-white forgotten">
				<span class="ghost"><GhostIcon /></span>
				Vergessen
			</span>
		{/if}
	</div>

	<h3 class="name">{item.name}</h3>
	<p class="meta">{category?.label} · {wornText}</p>
</a>

<style>
	.item-card {
		display: block;
		color: inherit;
		text-decoration: none;
	}

	.image {
		position: relative;
		aspect-ratio: 1 / 1;
		border-radius: var(--fc-radius);
		overflow: hidden;
		transition:
			background 0.2s ease,
			transform 0.2s ease;
	}

	/* Rückmeldung: Kachel wird beim Hover dunkler und beim Tippen kurz kleiner */
	.item-card:hover .image,
	.item-card:focus-visible .image {
		background: var(--fc-card-2);
	}

	.item-card:active .image {
		transform: scale(0.97);
	}

	.image img {
		width: 100%;
		height: 100%;
		object-fit: contain;
		padding: 16%;
	}

	.image img.photo {
		object-fit: cover;
		padding: 0;
	}

	.forgotten {
		position: absolute;
		top: 0.6rem;
		left: 0.6rem;
	}

	.ghost {
		display: inline-flex;
		color: var(--fc-accent);
		font-size: 0.95rem;
	}

	.name {
		margin: 0.7rem 0.15rem 0.1rem;
		/* lange Namen auf eine Zeile kürzen */
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.meta {
		margin: 0 0.15rem;
		font-size: 0.875rem;
		color: var(--fc-muted);
	}
</style>
