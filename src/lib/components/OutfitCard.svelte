<script>
	// Karte für ein Outfit: Mini-Puppe + Name + kurze Infos.
	//
	// Props:
	// - outfit:   Outfit inklusive "items" (Teile pro Slot, siehe resolveOutfits in db/outfits.js)
	// - href:     Ziel beim Klick (Standard: die Detailseite). null = Karte ohne Link
	// - children: optionaler Inhalt unter dem Namen (z. B. Bewertung im Feed)
	import { SLOTS } from '#lib/constants.js';
	import Mannequin from '#lib/components/Mannequin.svelte';

	let { outfit, href = `/outfits/${outfit._id}`, children } = $props();

	let pieceCount = $derived(SLOTS.filter((slot) => outfit.items?.[slot]).length);
</script>

<!-- Snippet = wiederverwendbares Stück Markup innerhalb der Komponente.
     Die Bühne wird unten zweimal gebraucht: einmal als Link, einmal ohne. -->
{#snippet stage()}
	<div class="doll">
		<Mannequin items={outfit.items} pose={outfit.pose} lazy />
	</div>
	{#if outfit.isPublic}
		<span class="fc-badge fc-badge-ghost public">
			<i class="bi bi-globe2" aria-hidden="true"></i>
			Öffentlich
		</span>
	{/if}
{/snippet}

<article class="fc-card outfit-card">
	{#if href}
		<a class="stage fc-card-link" {href} aria-label="Outfit {outfit.name} öffnen">
			{@render stage()}
		</a>
	{:else}
		<!-- ohne Link, z. B. fremde Outfits im Feed (deren Detailseite ist privat) -->
		<div class="stage">
			{@render stage()}
		</div>
	{/if}

	<div class="body">
		<h3 class="name">{outfit.name}</h3>
		<p class="meta">
			{pieceCount}
			{pieceCount === 1 ? 'Teil' : 'Teile'}
			{#if outfit.ownerName}
				· von {outfit.ownerName}
			{:else if outfit.wornDates?.length}
				· {outfit.wornDates.length}× getragen
			{/if}
		</p>
		{#if children}
			{@render children()}
		{/if}
	</div>
</article>

<style>
	.outfit-card {
		display: flex;
		flex-direction: column;
		overflow: hidden;
		height: 100%;
	}

	.stage {
		position: relative;
		display: block;
		padding: 1rem 1rem 0.5rem;
		border-radius: var(--fc-radius) var(--fc-radius) 0 0;
		background:
			radial-gradient(circle at 50% 35%, rgba(var(--fc-accent-rgb), 0.12), transparent 62%), #1a1a23;
	}

	/* Beim Hover wird nur die Bühne etwas heller – die Karte selbst bleibt ruhig */
	a.stage:hover,
	a.stage:focus-visible {
		transform: none;
		box-shadow: none;
		filter: brightness(1.12);
	}

	.doll {
		max-width: 150px;
		margin: 0 auto;
	}

	.public {
		position: absolute;
		top: 0.6rem;
		left: 0.6rem;
	}

	.body {
		padding: 0.8rem 0.9rem 0.95rem;
	}

	.name {
		margin: 0 0 0.25rem;
		font-size: 1rem;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.meta {
		margin: 0;
		font-size: 0.8rem;
		color: var(--fc-muted);
	}
</style>
