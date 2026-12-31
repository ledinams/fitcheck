<script>
	// Karussell für EINEN Slot (z. B. «Oberteil»): horizontal scrollbare Reihe mit allen
	// Teilen dieser Kategorie zur manuellen Auswahl, dazu der Knopf «Behalten» für den Würfel.
	import { untrack } from 'svelte';
	import { isForgotten, matchesFilter } from '#lib/outfitLogic.js';
	import GhostIcon from '#lib/components/GhostIcon.svelte';

	let {
		category, // { id, label }
		items, // alle Teile dieses Slots
		selectedId = $bindable(null), // gewähltes Teil (ID) oder null = leer
		locked = $bindable(false), // «Behalten»: bleibt beim Würfeln gleich
		filter = {}, // { occasion, season } – Teile, die nicht passen, werden blasser
		spinning = false // läuft gerade die Würfel-Animation?
	} = $props();

	let track = $state(); // das scrollende Element (bind:this)

	// Sobald sich die Auswahl ändert, scrollt das Karussell die gewählte Karte in die Mitte.
	// Wir setzen scrollLeft selbst (statt scrollIntoView), damit die Seite nicht vertikal springt.
	$effect(() => {
		const id = selectedId;
		if (!track) return;

		const card = id ? track.querySelector(`[data-id="${id}"]`) : track.firstElementChild;
		if (!card) return;

		const left = card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
		// Während der Slot-Machine-Animation ohne weiches Scrollen (sonst kommt es nicht nach).
		const behavior = untrack(() => spinning) ? 'auto' : 'smooth';
		track.scrollTo({ left, behavior });
	});

	function select(id) {
		if (spinning) return;
		selectedId = id;
	}
</script>

<section class="slot" id="slot-{category.id}" aria-labelledby="slot-title-{category.id}">
	<div class="head">
		<h2 id="slot-title-{category.id}" class="title">
			{category.label}
			<span class="count">{items.length}</span>
		</h2>

		{#if items.length > 0}
			<!-- «Behalten» als Symbol UND Text: Im Usability-Test wurde das Schloss allein nicht als
			     Knopf erkannt (Issue #1). aria-pressed teilt Screenreadern den Zustand mit. -->
			<button type="button" class="keep" aria-pressed={locked} onclick={() => (locked = !locked)}>
				<i class="bi {locked ? 'bi-lock-fill' : 'bi-unlock'}" aria-hidden="true"></i>
				<span class="visually-hidden">{category.label}</span>
				Behalten
			</button>
		{/if}
	</div>

	{#if items.length === 0}
		<!-- Leerzustand: in dieser Kategorie gibt es noch kein Teil -->
		<p class="none">
			Noch kein Teil in «{category.label}».
			<a href="/closet/new?category={category.id}">Teil hinzufügen</a>
		</p>
	{:else}
		<div class="track" bind:this={track} role="group" aria-label="{category.label} auswählen">
			<!-- Erste Karte: Slot leer lassen -->
			<button
				type="button"
				class="pick empty"
				class:selected={selectedId === null}
				aria-pressed={selectedId === null}
				onclick={() => select(null)}
			>
				<span class="thumb"><i class="bi bi-slash-circle" aria-hidden="true"></i></span>
				<span class="name">Leer lassen</span>
			</button>

			{#each items as item (item._id)}
				<button
					type="button"
					class="pick"
					class:selected={selectedId === item._id}
					class:dimmed={!matchesFilter(item, filter)}
					data-id={item._id}
					aria-pressed={selectedId === item._id}
					onclick={() => select(item._id)}
				>
					<span class="thumb fc-image-bg">
						<img
							class:photo={!item.transparent}
							src="/api/images/{item.imageId}"
							alt=""
							loading="lazy"
							draggable="false"
						/>
						{#if isForgotten(item)}
							<span class="ghost" title="Vergessen: lange nicht getragen"><GhostIcon /></span>
						{/if}
					</span>
					<span class="name">{item.name}</span>
				</button>
			{/each}
		</div>
	{/if}
</section>

<style>
	/* Die Slots stehen untereinander und sind nur durch eine Haarlinie getrennt (keine Karten) */
	.slot {
		padding: 0.75rem 0 0.25rem;
		border-top: 1px solid var(--fc-border);
		scroll-margin-top: 90px; /* Abstand zur Kopfzeile beim Hinspringen */
	}

	.head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
	}

	.title {
		display: flex;
		align-items: baseline;
		gap: 0.5rem;
		margin: 0;
		font-size: 1.0625rem;
		font-weight: 600;
		letter-spacing: -0.012em;
	}

	.count {
		font-size: 0.8125rem;
		font-weight: 500;
		color: var(--fc-muted);
	}

	/* Knopf «Behalten»: sieht aus wie ein Chip. Aktiv = schwarz mit geschlossenem Schloss. */
	.keep {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		min-height: 44px;
		padding: 0 1rem;
		border: 0;
		border-radius: 999px;
		background: var(--fc-card);
		color: var(--fc-ink);
		font-size: 0.9375rem;
		font-weight: 500;
		transition:
			background 0.15s ease,
			color 0.15s ease;
	}

	.keep:hover {
		background: var(--fc-card-2);
	}

	.keep[aria-pressed='true'] {
		background: var(--fc-ink);
		color: #ffffff;
	}

	.none {
		margin: 0;
		padding: 0.25rem 0 0.75rem;
		color: var(--fc-muted);
		font-size: 0.9375rem;
	}

	.track {
		position: relative; /* Bezugspunkt für offsetLeft der Karten */
		display: flex;
		gap: 0.6rem;
		overflow-x: auto;
		padding: 0.4rem 0.25rem 0.75rem;
		scroll-snap-type: x proximity;
		scrollbar-width: thin;
		scrollbar-color: var(--fc-faint) transparent;
	}

	.pick {
		flex: 0 0 auto;
		width: 88px;
		padding: 0;
		border: 0;
		background: transparent;
		color: var(--fc-ink);
		text-align: center;
		scroll-snap-align: center;
		transition: opacity 0.15s ease;
	}

	.thumb {
		position: relative;
		display: block;
		width: 88px;
		height: 88px;
		border-radius: 18px;
		border: 2px solid transparent;
		overflow: hidden;
		transition: border-color 0.15s ease;
	}

	.empty .thumb {
		display: grid;
		place-items: center;
		border: 1.5px dashed var(--fc-border-strong);
		color: var(--fc-muted);
		font-size: 1.3rem;
	}

	.thumb img {
		width: 100%;
		height: 100%;
		object-fit: contain;
		padding: 10%;
	}

	.thumb img.photo {
		object-fit: cover;
		padding: 0;
	}

	.pick:hover .thumb {
		border-color: var(--fc-border-strong);
	}

	/* gewähltes Teil: schwarzer Rahmen, Name schwarz und fetter */
	.pick.selected .thumb {
		border: 2px solid var(--fc-ink);
	}

	.pick.selected .name {
		color: var(--fc-ink);
		font-weight: 600;
	}

	/* passt nicht zum Filter (Anlass/Saison): blasser, aber weiterhin wählbar */
	.pick.dimmed:not(.selected) {
		opacity: 0.35;
	}

	/* kleines Gespenst oben rechts: dieses Teil wurde lange nicht getragen */
	.ghost {
		position: absolute;
		top: 5px;
		right: 5px;
		display: grid;
		place-items: center;
		width: 22px;
		height: 22px;
		border-radius: 50%;
		background: var(--fc-surface);
		color: var(--fc-accent);
		font-size: 0.8rem;
		box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
	}

	.name {
		display: block;
		margin-top: 0.4rem;
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--fc-muted);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
</style>
