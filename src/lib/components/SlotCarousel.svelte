<script>
	// Karussell für EINEN Slot (z. B. «Oberteil»): horizontal scrollbare Reihe mit allen
	// Teilen dieser Kategorie zur manuellen Auswahl – plus Schloss für den Shuffle.
	import { untrack } from 'svelte';
	import { isForgotten, matchesFilter } from '#lib/outfitLogic.js';

	let {
		category, // { id, label, emoji }
		items, // alle Teile dieses Slots
		selectedId = $bindable(null), // gewähltes Teil (ID) oder null = leer
		locked = $bindable(false), // Schloss: bleibt beim Shuffle gleich
		filter = {}, // { occasion, season } – Teile, die nicht passen, werden abgedunkelt
		spinning = false // läuft gerade die Shuffle-Animation?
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

<section class="slot fc-card" class:locked id="slot-{category.id}" aria-labelledby="slot-title-{category.id}">
	<div class="head">
		<h2 id="slot-title-{category.id}" class="title">
			<span aria-hidden="true">{category.emoji}</span>
			{category.label}
			<span class="count">{items.length}</span>
		</h2>

		{#if items.length > 0}
			<!-- Schloss: aria-pressed teilt Screenreadern den Zustand mit -->
			<button
				type="button"
				class="lock"
				aria-pressed={locked}
				aria-label={locked
					? `${category.label} entsperren`
					: `${category.label} sperren – bleibt beim Würfeln gleich`}
				onclick={() => (locked = !locked)}
			>
				<i class="bi {locked ? 'bi-lock-fill' : 'bi-unlock'}" aria-hidden="true"></i>
				<span>{locked ? 'Gesperrt' : 'Sperren'}</span>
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
							<span class="ghost" title="Vergessen: lange nicht getragen">👻</span>
						{/if}
					</span>
					<span class="name">{item.name}</span>
				</button>
			{/each}
		</div>
	{/if}
</section>

<style>
	.slot {
		padding: 0.9rem 0 0.9rem 1rem;
		scroll-margin-top: 90px; /* Abstand zur Kopfzeile beim Hinspringen */
		transition: border-color 0.2s ease;
	}

	.slot.locked {
		border-color: rgba(var(--fc-accent-rgb), 0.55);
	}

	.head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding-right: 1rem;
		margin-bottom: 0.5rem;
	}

	.title {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin: 0;
		font-size: 0.95rem;
	}

	.count {
		font-family: var(--fc-font-body);
		font-size: 0.75rem;
		font-weight: 700;
		color: var(--fc-muted);
	}

	.lock {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		min-height: 44px;
		padding: 0 0.9rem;
		border: 1px solid var(--fc-border-strong);
		border-radius: 999px;
		background: transparent;
		color: var(--fc-muted);
		font-size: 0.82rem;
		font-weight: 700;
	}

	.lock:hover {
		color: var(--fc-text);
	}

	.lock[aria-pressed='true'] {
		background: var(--fc-accent);
		border-color: var(--fc-accent);
		color: #0b0b0f;
	}

	.none {
		margin: 0;
		padding: 0.5rem 1rem 0.25rem 0;
		color: var(--fc-muted);
		font-size: 0.92rem;
	}

	.track {
		position: relative; /* Bezugspunkt für offsetLeft der Karten */
		display: flex;
		gap: 0.6rem;
		overflow-x: auto;
		padding: 0.35rem 1rem 0.5rem 0.2rem;
		scroll-snap-type: x proximity;
		scrollbar-width: thin;
		scrollbar-color: rgba(255, 255, 255, 0.2) transparent;
	}

	.pick {
		flex: 0 0 auto;
		width: 92px;
		padding: 0;
		border: 0;
		background: transparent;
		color: var(--fc-text);
		text-align: center;
		scroll-snap-align: center;
		transition: opacity 0.15s ease;
	}

	.thumb {
		position: relative;
		display: block;
		width: 92px;
		height: 92px;
		border-radius: 16px;
		border: 2px solid transparent;
		overflow: hidden;
		transition:
			border-color 0.15s ease,
			transform 0.15s ease;
	}

	.empty .thumb {
		display: grid;
		place-items: center;
		border: 2px dashed var(--fc-border-strong);
		color: var(--fc-muted);
		font-size: 1.5rem;
	}

	.thumb img {
		width: 100%;
		height: 100%;
		object-fit: contain;
		padding: 9%;
	}

	.thumb img.photo {
		object-fit: cover;
		padding: 0;
	}

	.pick:hover .thumb {
		border-color: var(--fc-border-strong);
	}

	/* gewähltes Teil: Lime-Rahmen + leicht grösser */
	.pick.selected .thumb {
		border-color: var(--fc-accent);
		border-style: solid;
		transform: scale(1.04);
		box-shadow: 0 0 0 4px rgba(var(--fc-accent-rgb), 0.16);
	}

	.pick.selected .name {
		color: var(--fc-accent);
	}

	/* passt nicht zum Filter (Anlass/Saison): abgedunkelt, aber weiterhin wählbar */
	.pick.dimmed:not(.selected) {
		opacity: 0.35;
	}

	.ghost {
		position: absolute;
		top: 4px;
		right: 5px;
		font-size: 0.85rem;
	}

	.name {
		display: block;
		margin-top: 0.4rem;
		font-size: 0.74rem;
		font-weight: 600;
		color: var(--fc-muted);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
</style>
