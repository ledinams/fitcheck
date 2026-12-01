<script>
	// Outfit-Builder: Puppe + Shuffle (Slot-Machine) + Karussells + Speichern.
	// Die eigentliche Zufalls-Logik steckt in outfitLogic.js (reine Funktionen) –
	// hier geht es nur um die Bedienung und die Animation.
	import { onMount } from 'svelte';
	import { enhance } from '$app/forms';
	import { CATEGORIES, OCCASIONS, POSES, SEASONS, SLOTS, emptySlots } from '#lib/constants.js';
	import { groupBySlot, matchesFilter, shuffleOutfit } from '#lib/outfitLogic.js';
	import { showToast } from '#lib/toast.svelte.js';
	import Mannequin from '#lib/components/Mannequin.svelte';
	import SlotCarousel from '#lib/components/SlotCarousel.svelte';
	import SubmitButton from '#lib/components/SubmitButton.svelte';

	let {
		items, // alle Teile des Users
		outfit = null, // bestehendes Outfit (beim Bearbeiten) oder null
		outfitCount = 0, // Anzahl gespeicherter Outfits (für den Namensvorschlag)
		autoShuffle = false, // direkt beim Öffnen würfeln (CTA vom Dashboard)
		error = '' // Fehlermeldung der Form Action
	} = $props();

	const SPIN_MS = 600; // Dauer der Slot-Machine-Animation
	const TICK_MS = 75; // so oft wechseln die Teile während der Animation

	// --- State (alles, was sich durch Bedienung ändert) ---
	// Startwerte kommen einmalig aus den Props (beim Bearbeiten: das bestehende Outfit).
	// svelte-ignore state_referenced_locally
	let selected = $state({ ...emptySlots(), ...(outfit?.slots ?? {}) }); // Auswahl pro Slot (Item-ID)
	let locked = $state({ kopf: false, oberteil: false, jacke: false, hose: false, schuhe: false, accessoire: false });
	// svelte-ignore state_referenced_locally
	let pose = $state(outfit?.pose ?? 'standard');
	let occasion = $state(''); // Filter Anlass ('' = alle)
	let season = $state(''); // Filter Saison
	let weighted = $state(true); // «Vergessene Teile zurückholen» – standardmässig AN
	let spinning = $state(false);
	let saving = $state(false);
	// Selbst getippter Name. null = es gilt der automatische Vorschlag.
	// svelte-ignore state_referenced_locally
	let customName = $state(outfit?.name ?? null);

	// --- Abgeleitete Werte ($derived rechnet automatisch neu) ---
	let itemsBySlot = $derived(groupBySlot(items));
	let filter = $derived({ occasion, season });

	// Für die Puppe: aus den gewählten IDs die ganzen Teile machen
	let selectedItems = $derived.by(() => {
		const result = {};
		for (const slot of SLOTS) {
			result[slot] = itemsBySlot[slot].find((item) => item._id === selected[slot]) ?? null;
		}
		return result;
	});

	let selectedCount = $derived(SLOTS.filter((slot) => selectedItems[slot]).length);
	let lockedCount = $derived(SLOTS.filter((slot) => locked[slot]).length);

	// Namensvorschlag, z. B. «Party Fit #3»
	let suggestion = $derived(`${occasion || 'Mein'} Fit #${outfitCount + 1}`);
	let name = $derived(customName ?? suggestion);

	// Ziel der Speichern-Action. Beim Bearbeiten bleibt die Outfit-ID in der URL.
	let saveAction = $derived(outfit ? `?/save&outfit=${outfit._id}` : '?/save');

	/** Würfelt ein Outfit – mit kurzer Slot-Machine-Animation. */
	function shuffle() {
		if (spinning) return;

		// 1. Das Ergebnis steht sofort fest (reine Funktion aus outfitLogic.js).
		const result = shuffleOutfit(itemsBySlot, locked, { current: selected, occasion, season, weighted });

		const nothingFound = SLOTS.every((slot) => locked[slot] || result[slot] === null);
		if (nothingFound) {
			showToast('Für diesen Filter gibt es keine passenden Teile. Wähle einen anderen Anlass.', 'info');
			return;
		}

		// 2. Wer «Bewegung reduzieren» eingestellt hat, sieht das Ergebnis ohne Animation.
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			selected = result;
			return;
		}

		// 3. Animation: Alle paar Millisekunden zeigt jeder freie Slot ein zufälliges Teil ...
		spinning = true;
		const timer = setInterval(() => {
			for (const slot of SLOTS) {
				if (locked[slot]) continue;
				const pool = itemsBySlot[slot].filter((item) => matchesFilter(item, filter));
				if (pool.length > 0) {
					selected[slot] = pool[Math.floor(Math.random() * pool.length)]._id;
				}
			}
		}, TICK_MS);

		// 4. ... und nach 600 ms stoppen die «Walzen» auf dem Ergebnis.
		setTimeout(() => {
			clearInterval(timer);
			selected = result;
			spinning = false;
		}, SPIN_MS);
	}

	// Klick auf einen Slot der Puppe: zum passenden Karussell springen.
	function jumpToSlot(slot) {
		const section = document.getElementById('slot-' + slot);
		section?.scrollIntoView({ behavior: 'smooth', block: 'center' });
		// Fokus auf das gewählte (oder erste) Teil – hilft bei Tastatur-Bedienung
		section?.querySelector('.pick.selected, .pick')?.focus({ preventScroll: true });
	}

	// onMount läuft einmal im Browser, nachdem die Komponente angezeigt wurde.
	onMount(() => {
		if (autoShuffle && !outfit && items.length > 0) shuffle();
	});
</script>

<div class="builder">
	<!-- Linke Spalte: Puppe, Filter, Shuffle, Speichern -->
	<div class="stage-col">
		<div class="stage fc-card">
			<div class="doll" class:spinning>
				<Mannequin items={selectedItems} {pose} interactive onslotclick={jumpToSlot} />
			</div>

			<div class="controls">
				<fieldset>
					<legend class="fc-label">Pose</legend>
					<div class="poses">
						{#each POSES as option (option.id)}
							<button
								type="button"
								class="pose"
								class:active={pose === option.id}
								aria-pressed={pose === option.id}
								onclick={() => (pose = option.id)}
							>
								{option.short}
							</button>
						{/each}
					</div>
				</fieldset>

				<div>
					<label for="filter-occasion" class="fc-label">Anlass</label>
					<select id="filter-occasion" class="form-select" bind:value={occasion}>
						<option value="">Alle Anlässe</option>
						{#each OCCASIONS as option (option)}
							<option value={option}>{option}</option>
						{/each}
					</select>
				</div>

				<div>
					<label for="filter-season" class="fc-label">Saison</label>
					<select id="filter-season" class="form-select" bind:value={season}>
						<option value="">Alle Saisons</option>
						{#each SEASONS as option (option)}
							<option value={option}>{option}</option>
						{/each}
					</select>
				</div>

				<div class="form-check form-switch weighted">
					<input
						id="weighted"
						type="checkbox"
						class="form-check-input"
						role="switch"
						bind:checked={weighted}
						aria-describedby="weighted-help"
					/>
					<label for="weighted" class="form-check-label">Vergessene Teile zurückholen</label>
					<p id="weighted-help" class="help">
						{weighted ? 'Lange nicht Getragenes kommt öfter.' : 'Alle Teile gleich wahrscheinlich.'}
					</p>
				</div>
			</div>
		</div>

		<button type="button" class="btn btn-primary btn-lg shuffle" onclick={shuffle} disabled={spinning}>
			<span class="dice" class:rolling={spinning} aria-hidden="true">🎲</span>
			{spinning ? 'Würfelt …' : 'Shuffle'}
		</button>
		<p class="hint" aria-live="polite">
			{#if lockedCount > 0}
				<i class="bi bi-lock-fill" aria-hidden="true"></i>
				{lockedCount}
				{lockedCount === 1 ? 'Slot bleibt' : 'Slots bleiben'} beim Würfeln gleich.
			{:else}
				Tipp: Sperre ein Teil mit dem Schloss, dann bleibt es beim Würfeln.
			{/if}
		</p>

		<!-- Speichern -->
		<form
			method="POST"
			action={saveAction}
			class="save fc-card"
			use:enhance={() => {
				saving = true;
				return async ({ update }) => {
					await update({ reset: false });
					saving = false;
				};
			}}
		>
			<!-- Die Auswahl steckt in versteckten Feldern, damit sie mit dem Formular mitgeschickt wird -->
			{#each SLOTS as slot (slot)}
				<input type="hidden" name={slot} value={selected[slot] ?? ''} />
			{/each}
			<input type="hidden" name="pose" value={pose} />

			<label for="outfit-name" class="form-label">Name des Outfits</label>
			<input
				id="outfit-name"
				name="name"
				type="text"
				class="form-control"
				maxlength="40"
				required
				value={name}
				oninput={(event) => (customName = event.currentTarget.value)}
			/>

			{#if error}
				<p class="fc-alert mt-3 mb-0" role="alert">
					<i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>
					{error}
				</p>
			{/if}

			<div class="save-actions">
				{#if outfit}
					<a class="btn btn-ghost" href="/outfits/{outfit._id}">Abbrechen</a>
				{/if}
				<SubmitButton loading={saving} class="btn-primary flex-grow-1" disabled={saving || selectedCount === 0 || spinning}>
					<i class="bi bi-bookmark-check" aria-hidden="true"></i>
					{outfit ? 'Änderungen speichern' : 'Outfit speichern'}
				</SubmitButton>
			</div>
			{#if selectedCount === 0}
				<p class="form-text mb-0 mt-2">Wähle mindestens ein Teil aus – oder drück auf Shuffle.</p>
			{/if}
		</form>
	</div>

	<!-- Rechte Spalte: pro Slot ein Karussell zur manuellen Auswahl -->
	<div class="slots-col">
		{#each CATEGORIES as category (category.id)}
			<SlotCarousel
				{category}
				items={itemsBySlot[category.id]}
				bind:selectedId={selected[category.id]}
				bind:locked={locked[category.id]}
				{filter}
				{spinning}
			/>
		{/each}
	</div>
</div>

<style>
	.builder {
		display: grid;
		gap: 1.25rem;
	}

	/* Desktop: zwei Spalten, die linke bleibt beim Scrollen stehen */
	@media (min-width: 992px) {
		.builder {
			grid-template-columns: minmax(0, 440px) minmax(0, 1fr);
			align-items: start;
			gap: 2rem;
		}

		.stage-col {
			position: sticky;
			top: 84px;
		}
	}

	.stage {
		display: grid;
		grid-template-columns: minmax(0, 46%) minmax(0, 1fr);
		gap: 1rem;
		padding: 1rem;
		background:
			radial-gradient(circle at 25% 30%, rgba(var(--fc-accent-rgb), 0.13), transparent 60%),
			var(--fc-card);
	}

	.doll {
		max-width: 200px;
		width: 100%;
		margin: 0 auto;
		align-self: center; /* Puppe vertikal mittig neben den Einstellungen */
	}

	/* kleines «Wackeln» der Puppe während des Shuffles */
	.doll.spinning {
		animation: wobble 0.2s ease-in-out infinite;
	}

	@keyframes wobble {
		0%,
		100% {
			transform: translateY(0);
		}
		50% {
			transform: translateY(-3px);
		}
	}

	.controls {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		min-width: 0;
	}

	.controls .fc-label {
		display: block;
		margin-bottom: 0.35rem;
	}

	fieldset legend {
		float: none;
	}

	.controls .form-select {
		min-height: 44px;
		font-size: 0.92rem;
	}

	.poses {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}

	.pose {
		min-height: 44px;
		padding: 0 0.7rem;
		border: 1px solid var(--fc-border-strong);
		border-radius: 999px;
		background: transparent;
		color: var(--fc-text);
		font-size: 0.82rem;
		font-weight: 700;
	}

	.pose.active {
		background: var(--fc-accent);
		border-color: var(--fc-accent);
		color: #0b0b0f;
	}

	.weighted {
		padding-left: 3.4em;
	}

	.weighted .form-check-input {
		margin-left: -3.4em;
	}

	.weighted label {
		font-weight: 700;
		font-size: 0.9rem;
		line-height: 1.25;
		cursor: pointer;
	}

	.help {
		margin: 0.2rem 0 0;
		font-size: 0.78rem;
		color: var(--fc-muted);
	}

	.shuffle {
		width: 100%;
		margin-top: 1rem;
		font-family: var(--fc-font-head);
		font-size: 1.25rem;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		min-height: 60px;
		box-shadow: 0 10px 30px rgba(var(--fc-accent-rgb), 0.25);
	}

	.dice {
		display: inline-block;
		font-size: 1.5rem;
	}

	.dice.rolling {
		animation: roll 0.3s linear infinite;
	}

	@keyframes roll {
		to {
			transform: rotate(360deg);
		}
	}

	.hint {
		margin: 0.6rem 0 1rem;
		font-size: 0.82rem;
		color: var(--fc-muted);
		text-align: center;
	}

	.save {
		padding: 1rem;
	}

	.save-actions {
		display: flex;
		gap: 0.5rem;
		margin-top: 0.75rem;
	}

	.slots-col {
		display: grid;
		/* minmax(0, 1fr): Die Spalte darf nicht breiter werden als der Bildschirm –
		   die Karussells scrollen dann in sich selbst. */
		grid-template-columns: minmax(0, 1fr);
		gap: 0.75rem;
		min-width: 0;
	}
</style>
