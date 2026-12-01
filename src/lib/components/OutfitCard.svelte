<script>
	// Karte für ein Outfit: Mini-Puppe auf einer grauen Kachel, darunter Name und kurze Infos.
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
		<!-- Kleiner Kreis mit Weltkugel oben rechts: Dieses Outfit ist öffentlich im Feed.
		     Für Screenreader steht der Text unsichtbar daneben (visually-hidden). -->
		<span class="public" title="Öffentlich im Feed">
			<i class="bi bi-globe2" aria-hidden="true"></i>
			<span class="visually-hidden">Öffentlich im Feed</span>
		</span>
	{/if}
{/snippet}

<article class="outfit-card">
	{#if href}
		<a class="stage fc-image-bg" {href} aria-label="Outfit {outfit.name} öffnen">
			{@render stage()}
		</a>
	{:else}
		<!-- ohne Link, z. B. fremde Outfits im Feed (deren Detailseite ist privat) -->
		<div class="stage fc-image-bg">
			{@render stage()}
		</div>
	{/if}

	<div class="body">
		<h3 class="name">{outfit.name}</h3>
		<p class="meta">
			{pieceCount}
			{pieceCount === 1 ? 'Teil' : 'Teile'}
			{#if outfit.wornDates?.length}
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
		height: 100%;
	}

	.stage {
		position: relative;
		display: block;
		padding: 1.25rem 1rem 0.75rem;
		border-radius: var(--fc-radius);
		transition:
			background 0.2s ease,
			transform 0.2s ease;
	}

	/* Rückmeldung nur bei verlinkten Karten: dunkler beim Hover, kleiner beim Tippen */
	a.stage:hover,
	a.stage:focus-visible {
		background: var(--fc-card-2);
	}

	a.stage:active {
		transform: scale(0.97);
	}

	.doll {
		max-width: 150px;
		margin: 0 auto;
	}

	.public {
		position: absolute;
		top: 0.6rem;
		right: 0.6rem;
		display: grid;
		place-items: center;
		width: 28px;
		height: 28px;
		border-radius: 50%;
		background: var(--fc-surface);
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
		font-size: 0.875rem;
	}

	.body {
		padding: 0.7rem 0.15rem 0;
	}

	.name {
		margin: 0 0 0.1rem;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.meta {
		margin: 0;
		font-size: 0.875rem;
		color: var(--fc-muted);
	}
</style>
