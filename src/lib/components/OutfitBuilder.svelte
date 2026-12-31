<script>
	// Outfit-Builder: Puppe + Würfel (Slot-Machine) + Karussells + Speichern.
	// Die eigentliche Zufalls-Logik steckt in outfitLogic.js (reine Funktionen) –
	// hier geht es nur um die Bedienung und die Animation.
	import { onMount } from 'svelte';
	import { enhance } from '$app/forms';
	import { CATEGORIES, OCCASIONS, POSES, SEASONS, SLOTS, emptySlots } from '#lib/constants.js';
	import { groupBySlot, matchesFilter, shuffleOutfit } from '#lib/outfitLogic.js';
	import { showToast } from '#lib/toast.svelte.js';
	import GhostIcon from '#lib/components/GhostIcon.svelte';
	import Mannequin from '#lib/components/Mannequin.svelte';
	import SlotCarousel from '#lib/components/SlotCarousel.svelte';
	import SubmitButton from '#lib/components/SubmitButton.svelte';

	let {
		items, // alle Teile des Users
		outfit = null, // bestehendes Outfit (beim Bearbeiten) oder null
		outfitCount = 0, // Anzahl gespeicherter Outfits (für den Namensvorschlag)
		autoShuffle = false, // direkt beim Öffnen würfeln (CTA vom Dashboard)
		startItemId = null, // mit diesem Teil starten (Button «Mit diesem Teil würfeln»)
		error = '' // Fehlermeldung der Form Action
	} = $props();

	const SPIN_MS = 600; // Dauer der Slot-Machine-Animation
	const TICK_MS = 75; // so oft wechseln die Teile während der Animation

	// --- Startwerte (kommen einmalig aus den Props) ---
	// Beim Bearbeiten ist die Auswahl das bestehende Outfit, sonst ist jeder Slot leer.
	// svelte-ignore state_referenced_locally
	const startSlots = { ...emptySlots(), ...(outfit?.slots ?? {}) };
	const startLocked = { kopf: false, oberteil: false, jacke: false, hose: false, schuhe: false, accessoire: false };

	// Start mit einem bestimmten Teil: Es wird gesetzt und sein Slot gesperrt –
	// der Würfel ergänzt dann nur noch den Rest des Outfits.
	// svelte-ignore state_referenced_locally
	const startItem = items.find((item) => item._id === startItemId);
	if (startItem) {
		startSlots[startItem.category] = startItem._id;
		startLocked[startItem.category] = true;
	}

	// --- State (alles, was sich durch Bedienung ändert) ---
	let selected = $state(startSlots); // Auswahl pro Slot (Item-ID)
	let locked = $state(startLocked); // «Behalten» pro Slot
	// svelte-ignore state_referenced_locally
	let pose = $state(outfit?.pose ?? 'standard');
	let occasion = $state(''); // Filter Anlass ('' = alle)
	let season = $state(''); // Filter Saison
	let weighted = $state(true); // «Vergessene Teile zurückholen» – standardmässig AN
	let spinning = $state(false);
	let saving = $state(''); // welcher Speichern-Button läuft gerade? ('save' | 'wear' | '')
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

	// Namen der Teile, die beim Würfeln behalten werden (für den Hinweis unter dem Würfel-Button).
	// Auch ein leerer Slot lässt sich festhalten, z. B. «Kopf (leer)» = nie eine Mütze würfeln.
	let keptNames = $derived(
		CATEGORIES.filter((category) => locked[category.id]).map(
			(category) => selectedItems[category.id]?.name ?? `${category.label} (leer)`
		)
	);

	// Speichern geht nur mit mindestens einem Teil und nicht während der Animation
	let saveDisabled = $derived(saving !== '' || selectedCount === 0 || spinning);

	// Beschriftung des Würfel-Buttons
	let rollLabel = $derived.by(() => {
		if (spinning) return 'Würfelt …';
		if (selectedCount === 0) return 'Würfeln';
		return 'Nochmal würfeln';
	});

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

	// Antippen auf der Puppe: Ein Teil wird behalten oder wieder freigegeben (so haben es die
	// Testpersonen erwartet, Issue #1). Bei einem leeren Slot geht es zum passenden Karussell.
	function onSlotClick(slot) {
		if (spinning) return;
		if (selectedItems[slot]) {
			locked[slot] = !locked[slot];
		} else {
			jumpToSlot(slot);
		}
	}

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
	<!-- Linke Spalte. Die Reihenfolge hier ist die Reihenfolge auf dem Handy: Puppe, Würfel-Button,
	     Einstellungen, Speichern. Auf dem Desktop legt das CSS (grid-template-areas) die
	     Einstellungen rechts neben die Puppe. -->
	<div class="stage-col">
		<div class="stage fc-card">
			<div class="doll" class:spinning>
				<Mannequin items={selectedItems} {pose} {locked} interactive onslotclick={onSlotClick} />
			</div>
		</div>

		<!-- Würfel-Button: schwarz, solange noch nichts gewählt ist. Danach wird das Speichern
		     zur Hauptaktion und der Würfel-Button tritt in Grau zurück. -->
		<button
			type="button"
			class="btn btn-lg roll"
			class:btn-primary={selectedCount === 0}
			class:btn-ghost={selectedCount > 0}
			onclick={shuffle}
			disabled={spinning}
		>
			<i class="bi bi-dice-5 dice" class:rolling={spinning} aria-hidden="true"></i>
			{rollLabel}
		</button>
		<!-- aria-live: Screenreader lesen vor, sobald sich ändert, was behalten wird -->
		<p class="hint" aria-live="polite">
			{#if keptNames.length > 0}
				<i class="bi bi-lock-fill" aria-hidden="true"></i>
				Du behältst: {keptNames.join(', ')}
			{:else if selectedCount > 0}
				Tippe ein Teil auf der Puppe an, um es beim nächsten Wurf zu behalten.
			{:else}
				Der Würfel stellt dir ein Outfit aus deinen Teilen zusammen.
			{/if}
		</p>

		<!-- Einstellungen für den Würfel -->
		<div class="controls fc-card">
			<div>
				<p id="pose-label" class="fc-label">Pose</p>
				<!-- Segmentierte Auswahl (siehe .fc-segments in app.css) -->
				<div class="fc-segments" role="group" aria-labelledby="pose-label">
					{#each POSES as option (option.id)}
						<button
							type="button"
							class="fc-segment"
							class:active={pose === option.id}
							aria-pressed={pose === option.id}
							onclick={() => (pose = option.id)}
						>
							{option.short}
						</button>
					{/each}
				</div>
			</div>

			<div class="filters">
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
			</div>

			<!-- Zeile wie in den iOS-Einstellungen: links der Text, rechts der Schalter -->
			<div class="weighted">
				<label for="weighted">
					<span class="ghost"><GhostIcon /></span>
					Vergessene Teile zurückholen
					<span id="weighted-help" class="help">
						{weighted ? 'Lange nicht Getragenes kommt öfter.' : 'Alle Teile gleich wahrscheinlich.'}
					</span>
				</label>
				<span class="form-switch">
					<input
						id="weighted"
						type="checkbox"
						class="form-check-input"
						role="switch"
						bind:checked={weighted}
						aria-describedby="weighted-help"
					/>
				</span>
			</div>
		</div>

		<!-- Speichern -->
		<form
			method="POST"
			action={saveAction}
			class="save"
			use:enhance={({ submitter }) => {
				saving = submitter?.value === 'wear' ? 'wear' : 'save';
				return async ({ update }) => {
					await update({ reset: false });
					saving = '';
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
					<i class="bi bi-exclamation-circle-fill" aria-hidden="true"></i>
					{error}
				</p>
			{/if}

			<!-- Zwei klar benannte Wege (Issue #3): Im Test war unklar, ob «Speichern» schon als getragen
			     zählt. name/value landen in den Formulardaten, so weiss der Server, was gewünscht ist.
			     «Nur speichern» steht im HTML zuerst, damit die Enter-Taste nichts als getragen einträgt. -->
			<div class="save-actions">
				{#if outfit}
					<a class="btn btn-ghost btn-lg" href="/outfits/{outfit._id}">Abbrechen</a>
					<SubmitButton loading={saving === 'save'} class="btn-primary btn-lg grow" disabled={saveDisabled}>
						Änderungen speichern
					</SubmitButton>
				{:else}
					<SubmitButton loading={saving === 'save'} class="btn-ghost btn-lg" disabled={saveDisabled}>
						Nur speichern
					</SubmitButton>
					<SubmitButton
						loading={saving === 'wear'}
						class="btn-primary btn-lg grow"
						disabled={saveDisabled}
						name="then"
						value="wear"
					>
						Speichern und heute tragen
					</SubmitButton>
				{/if}
			</div>
			{#if selectedCount === 0}
				<p class="form-text mb-0 mt-2">Wähle mindestens ein Teil aus – oder tippe auf «Würfeln».</p>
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
		gap: 1.75rem;
	}

	/* Desktop: zwei Spalten */
	@media (min-width: 992px) {
		.builder {
			grid-template-columns: minmax(0, 430px) minmax(0, 1fr);
			align-items: start;
			gap: 3rem;
		}
	}

	/* Die linke Spalte bleibt beim Scrollen stehen – aber nur, wenn der Bildschirm hoch genug
	   ist. Auf niedrigen Bildschirmen wäre der Speichern-Button sonst nicht erreichbar. */
	@media (min-width: 992px) and (min-height: 800px) {
		.stage-col {
			position: sticky;
			top: calc(var(--fc-top-nav) + 1.5rem);
		}
	}

	/* Die linke Spalte ist ein Raster mit benannten Bereichen.
	   Handy: alles untereinander, der Würfel-Button direkt unter der Puppe. */
	.stage-col {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		grid-template-areas:
			'stage'
			'roll'
			'hint'
			'controls'
			'save';
	}

	/* Desktop: Einstellungen rechts neben der Puppe, der Rest über die ganze Breite */
	@media (min-width: 992px) {
		.stage-col {
			grid-template-columns: minmax(0, 44%) minmax(0, 1fr);
			column-gap: 0.75rem;
			grid-template-areas:
				'stage controls'
				'roll roll'
				'hint hint'
				'save save';
		}
	}

	.stage {
		grid-area: stage;
		display: grid;
		place-items: center;
		padding: 1.5rem 1rem;
	}

	.doll {
		width: 100%;
		max-width: 168px;
	}

	/* kleines «Wackeln» der Puppe während des Würfelns */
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
		grid-area: controls;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 0.9rem;
		min-width: 0;
		padding: 1rem;
	}

	.controls .fc-label {
		display: block;
		margin: 0 0 0.3rem 0.15rem;
	}

	.controls .form-select {
		min-height: 44px;
		font-size: 0.9375rem;
	}

	/* Die Posen-Knöpfe sind hier etwas kleiner beschriftet, damit «Standard» in die schmale Spalte passt */
	.controls .fc-segment {
		padding: 0 0.25rem;
		font-size: 0.875rem;
	}

	@media (min-width: 992px) {
		.controls .fc-segment {
			font-size: 0.8125rem;
		}
	}

	/* Handy: Anlass und Saison nebeneinander. Desktop: untereinander (die Spalte ist schmal). */
	.filters {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.6rem;
	}

	@media (min-width: 992px) {
		.filters {
			grid-template-columns: minmax(0, 1fr);
			gap: 0.9rem;
		}
	}

	.weighted {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
	}

	.weighted label {
		font-size: 0.9375rem;
		font-weight: 600;
		line-height: 1.25;
		cursor: pointer;
	}

	/* Dasselbe Gespenst wie auf den Teilen: So wird klar, welche Teile gemeint sind */
	.ghost {
		display: inline-flex;
		vertical-align: -0.12em;
		color: var(--fc-accent);
	}

	.help {
		display: block;
		margin-top: 0.15rem;
		font-size: 0.8125rem;
		font-weight: 400;
		color: var(--fc-muted);
	}

	/* Bootstrap rückt den Schalter normalerweise nach links ein – hier steht er frei rechts */
	.weighted .form-switch {
		padding: 0;
		flex-shrink: 0;
	}

	.weighted .form-check-input {
		float: none;
		margin: 0;
		display: block;
	}

	.roll {
		grid-area: roll;
		width: 100%;
		margin-top: 0.75rem;
	}

	.dice {
		display: inline-block;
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
		grid-area: hint;
		margin: 0.6rem 0 1.25rem;
		font-size: 0.875rem;
		color: var(--fc-muted);
		text-align: center;
	}

	.save {
		grid-area: save;
		margin-top: 1.5rem;
	}

	/* Auf dem Desktop stehen die Einstellungen schon oben neben der Puppe –
	   darum braucht das Speichern-Formular dort keinen Abstand nach oben. */
	@media (min-width: 992px) {
		.save {
			margin-top: 0;
		}
	}

	/* Handy: untereinander, die Hauptaktion zuoberst (darum "reverse"). */
	.save-actions {
		display: flex;
		flex-direction: column-reverse;
		gap: 0.5rem;
		margin-top: 0.75rem;
	}

	/* Ab Tablet: nebeneinander, die Hauptaktion rechts und breiter */
	@media (min-width: 576px) {
		.save-actions {
			flex-direction: row;
		}

		.save-actions :global(.btn) {
			--bs-btn-padding-x: 1rem;
			white-space: nowrap;
		}

		.save-actions :global(.grow) {
			flex-grow: 1;
		}
	}

	.slots-col {
		display: grid;
		/* minmax(0, 1fr): Die Spalte darf nicht breiter werden als der Bildschirm –
		   die Karussells scrollen dann in sich selbst. */
		grid-template-columns: minmax(0, 1fr);
		min-width: 0;
	}
</style>
