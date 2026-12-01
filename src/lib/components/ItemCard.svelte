<script>
	// Karte für ein Teil im Kleiderschrank: Bild, Name, Kategorie, Farbe,
	// «zuletzt getragen» und Tragezähler. Die ganze Karte ist ein Link zur Detailseite.
	import { getCategory } from '#lib/constants.js';
	import { wornLabel } from '#lib/dates.js';
	import { isForgotten } from '#lib/outfitLogic.js';

	let { item } = $props();

	let category = $derived(getCategory(item.category));
</script>

<a class="fc-card fc-card-link item-card" href="/closet/{item._id}">
	<div class="image fc-image-bg">
		<!-- freigestellte Bilder ganz zeigen (contain), normale Fotos füllen die Fläche (cover) -->
		<img
			class:photo={!item.transparent}
			src="/api/images/{item.imageId}"
			alt={item.name}
			loading="lazy"
		/>
		{#if isForgotten(item)}
			<span class="fc-badge fc-badge-ghost forgotten">👻 Vergessen</span>
		{/if}
	</div>

	<div class="body">
		<h3 class="name">{item.name}</h3>
		<p class="meta">
			<span class="dot" style="background:{item.color}" aria-hidden="true"></span>
			{category?.label}{#if item.colorName}&nbsp;· {item.colorName}{/if}
		</p>
		<p class="meta">
			{wornLabel(item.lastWornAt)} · {item.wearCount}× getragen
		</p>
	</div>
</a>

<style>
	.item-card {
		overflow: hidden;
		height: 100%;
	}

	.image {
		position: relative;
		aspect-ratio: 1 / 1;
	}

	.image img {
		width: 100%;
		height: 100%;
		object-fit: contain;
		padding: 10%;
	}

	.image img.photo {
		object-fit: cover;
		padding: 0;
	}

	.forgotten {
		position: absolute;
		top: 0.5rem;
		left: 0.5rem;
	}

	.body {
		padding: 0.75rem 0.85rem 0.9rem;
	}

	.name {
		margin: 0 0 0.3rem;
		font-size: 0.98rem;
		/* lange Namen auf eine Zeile kürzen */
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.meta {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		margin: 0;
		font-size: 0.8rem;
		color: var(--fc-muted);
	}

	.dot {
		width: 11px;
		height: 11px;
		flex-shrink: 0;
		border-radius: 50%;
		border: 1px solid rgba(255, 255, 255, 0.35);
	}
</style>
