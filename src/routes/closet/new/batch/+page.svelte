<script>
	// Mehrere Teile auf einmal erfassen (Issue #6: «Ein ganzer Schrank ist viel Aufwand»).
	// 1. Viele Fotos wählen. 2. Pro Foto die Kategorie antippen, Name und Farbe schlägt die App vor.
	// 3. Alles mit einem Knopf speichern.
	//
	// Jedes Teil geht einzeln zum Server, über dieselbe Form Action wie das normale Formular.
	// So bleiben die Requests klein (Netlify-Limit), und die Prüfung steht nur an einer Stelle.
	import { onDestroy } from 'svelte';
	import { deserialize } from '$app/forms';
	import { goto } from '$app/navigation';
	import { nearestColorName, rgbToHex } from '#lib/colors.js';
	import { CATEGORIES } from '#lib/constants.js';
	import { compressImage } from '#lib/imageTools.js';
	import { suggestName } from '#lib/itemNames.js';
	import { showToast } from '#lib/toast.svelte.js';
	import AddItemTabs from '#lib/components/AddItemTabs.svelte';
	import FileButton from '#lib/components/FileButton.svelte';
	import PhotoTip from '#lib/components/PhotoTip.svelte';

	let { data } = $props();

	const MAX_PHOTOS = 20; // pro Durchgang, damit das Handy nicht zu viele Bilder im Speicher hält

	// Entwürfe: ein Eintrag pro Foto, das noch nicht gespeichert ist
	let drafts = $state([]);
	let progress = $state(''); // läuft gerade etwas? z. B. «Foto 2 von 8 wird vorbereitet …»
	let message = $state(''); // Hinweis oder Fehler zur ganzen Liste
	let nextId = 1;

	// Namen, die schon vergeben sind. Beim Speichern kommen die neuen Teile dazu.
	// svelte-ignore state_referenced_locally
	const takenNames = [...data.names];

	let missingCategory = $derived(drafts.filter((draft) => !draft.category).length);

	/** Verkleinert die gewählten Fotos nacheinander und legt für jedes einen Entwurf an. */
	async function addPhotos(files) {
		message = '';
		const free = MAX_PHOTOS - drafts.length;
		const selected = files.slice(0, free);
		let unreadable = 0;

		for (const [index, file] of selected.entries()) {
			progress = `Foto ${index + 1} von ${selected.length} wird vorbereitet …`;
			try {
				const { blob, transparent, color } = await compressImage(file);
				const hex = rgbToHex(...color);
				drafts.push({
					id: nextId++,
					blob,
					transparent,
					previewUrl: URL.createObjectURL(blob),
					color: hex,
					colorName: nearestColorName(hex),
					category: '',
					name: '',
					nameTyped: false, // true = der User hat den Namen selbst geschrieben
					error: ''
				});
			} catch {
				unreadable++;
			}
		}
		progress = '';

		if (unreadable === 1) {
			message = 'Eine Datei konnte nicht als Bild gelesen werden.';
		} else if (unreadable > 1) {
			message = `${unreadable} Dateien konnten nicht als Bild gelesen werden.`;
		} else if (files.length > free) {
			message = `Es gehen höchstens ${MAX_PHOTOS} Fotos auf einmal. Speichere diese zuerst, dann kommen die nächsten.`;
		}
	}

	function setCategory(draft, category) {
		draft.category = category;
		draft.error = '';
		if (draft.nameTyped) return;

		// Namen vorschlagen, der weder im Schrank noch in dieser Liste vorkommt
		const others = drafts.filter((other) => other !== draft).map((other) => other.name);
		draft.name = suggestName(category, draft.colorName, [...takenNames, ...others]);
	}

	function removeDraft(draft) {
		URL.revokeObjectURL(draft.previewUrl); // Speicher der Vorschau freigeben
		drafts = drafts.filter((other) => other.id !== draft.id);
	}

	/** Was fehlt bei diesem Entwurf noch? ('' = alles da) */
	function findProblem(draft) {
		if (!draft.category) return 'Wähle eine Kategorie.';
		if (!draft.name.trim()) return 'Gib dem Teil einen Namen.';
		return '';
	}

	/** Schickt ein Teil zum Server. Gibt den Fehlertext zurück ('' = gespeichert). */
	async function saveDraft(draft) {
		const body = new FormData();
		body.set('name', draft.name);
		body.set('category', draft.category);
		body.set('color', draft.color);
		body.set('colorName', draft.colorName);
		body.set('image', draft.blob, draft.transparent ? 'teil.png' : 'teil.jpg');
		body.set('transparent', draft.transparent ? '1' : '0');
		body.set('then', 'more'); // nicht in den Schrank weiterleiten, es folgen noch Teile

		try {
			const response = await fetch('/closet/new?/create', {
				method: 'POST',
				headers: { accept: 'application/json', 'x-sveltekit-action': 'true' },
				body
			});
			const result = deserialize(await response.text());
			if (result.type === 'success') return '';
			return result.data?.error ?? 'Dieses Teil konnte nicht gespeichert werden.';
		} catch {
			return 'Keine Verbindung. Bitte versuch es nochmals.';
		}
	}

	async function saveAll(event) {
		event.preventDefault();
		message = '';

		// Fehlt etwas? Dann zum ersten solchen Teil springen und noch nichts speichern.
		for (const draft of drafts) draft.error = findProblem(draft);
		const firstProblem = drafts.find((draft) => draft.error);
		if (firstProblem) {
			document.getElementById(`draft-${firstProblem.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
			return;
		}

		// Nacheinander speichern. Gespeicherte verschwinden aus der Liste, fehlerhafte bleiben stehen.
		const total = drafts.length;
		let saved = 0;
		for (const [index, draft] of [...drafts].entries()) {
			progress = `Teil ${index + 1} von ${total} wird gespeichert …`;
			draft.error = await saveDraft(draft);
			if (!draft.error) {
				takenNames.push(draft.name);
				removeDraft(draft);
				saved++;
			}
		}
		progress = '';

		if (drafts.length === 0) {
			showToast(saved === 1 ? '1 Teil hängt jetzt in deinem Schrank.' : `${saved} Teile hängen jetzt in deinem Schrank.`);
			await goto('/closet');
		} else {
			message = `${saved} von ${total} Teilen gespeichert. Bei den übrigen steht, was fehlt.`;
		}
	}

	// Drag & Drop mit der Maus
	function onDrop(event) {
		event.preventDefault();
		const files = [...(event.dataTransfer?.files ?? [])];
		if (files.length > 0 && !progress) addPhotos(files);
	}

	// Beim Verlassen der Seite den Speicher der Vorschaubilder freigeben
	onDestroy(() => drafts.forEach((draft) => URL.revokeObjectURL(draft.previewUrl)));
</script>

<svelte:head>
	<title>Mehrere Teile hinzufügen · FitCheck</title>
</svelte:head>

<div class="fc-topbar">
	<a class="fc-back" href="/closet" aria-label="Zurück zum Schrank">
		<i class="bi bi-chevron-left" aria-hidden="true"></i>
		Schrank
	</a>
</div>

<h1>Neue Teile</h1>
<p class="fc-sub">Viele Fotos auf einmal wählen, dann nur noch die Kategorie antippen.</p>
<AddItemTabs />

<div role="group" aria-label="Fotos" ondragover={(event) => event.preventDefault()} ondrop={onDrop}>
	{#if drafts.length === 0 && !progress}
		<div class="start fc-card">
			<div class="tip-box fc-image-bg"><PhotoTip /></div>
			<div class="photo-buttons">
				<FileButton icon="bi-images" class="btn-primary btn-lg" multiple onfiles={addPhotos}>Fotos auswählen</FileButton>
				<FileButton icon="bi-camera" camera onfiles={addPhotos}>Foto aufnehmen</FileButton>
			</div>
			<p class="limit">Bis zu {MAX_PHOTOS} Fotos auf einmal. Anlass und Saison kannst du später ergänzen.</p>
		</div>
	{/if}

	<form onsubmit={saveAll}>
		<ul class="drafts">
			{#each drafts as draft, index (draft.id)}
				<li id="draft-{draft.id}" class="draft fc-card" class:has-error={draft.error}>
					<img class="fc-image-bg" src={draft.previewUrl} alt="Foto {index + 1}" />

					<div class="fields">
						<div class="name-row">
							<input
								type="text"
								class="form-control"
								placeholder="Name"
								maxlength="60"
								aria-label="Name von Foto {index + 1}"
								disabled={Boolean(progress)}
								bind:value={draft.name}
								oninput={() => (draft.nameTyped = draft.name.trim() !== '')}
							/>
							<button
								type="button"
								class="remove"
								aria-label="Foto {index + 1} entfernen"
								disabled={Boolean(progress)}
								onclick={() => removeDraft(draft)}
							>
								<i class="bi bi-x-lg" aria-hidden="true"></i>
							</button>
						</div>

						<fieldset class="fc-chips" disabled={Boolean(progress)}>
							<legend class="visually-hidden">Kategorie von Foto {index + 1}</legend>
							{#each CATEGORIES as category (category.id)}
								<label class="fc-chip">
									<input
										type="radio"
										name="category-{draft.id}"
										value={category.id}
										checked={draft.category === category.id}
										onchange={() => setCategory(draft, category.id)}
									/>
									{category.label}
								</label>
							{/each}
						</fieldset>

						{#if draft.error}
							<p class="draft-error" role="alert">{draft.error}</p>
						{/if}
					</div>
				</li>
			{/each}
		</ul>

		{#if message}
			<p class="fc-alert mb-3" role="alert">
				<i class="bi bi-exclamation-circle-fill" aria-hidden="true"></i>
				{message}
			</p>
		{/if}

		{#if progress}
			<p class="progress-line fc-card" role="status">
				<span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
				{progress}
			</p>
		{:else if drafts.length > 0}
			<div class="actions">
				<button type="submit" class="btn btn-primary btn-lg">
					<i class="bi bi-check-lg" aria-hidden="true"></i>
					{drafts.length === 1 ? '1 Teil speichern' : `${drafts.length} Teile speichern`}
				</button>
				{#if drafts.length < MAX_PHOTOS}
					<FileButton icon="bi-plus-lg" multiple onfiles={addPhotos}>Weitere Fotos</FileButton>
				{/if}
				<p class="open-count" role="status">
					{#if missingCategory > 0}
						Noch {missingCategory} {missingCategory === 1 ? 'Foto' : 'Fotos'} ohne Kategorie
					{:else}
						Alles bereit
					{/if}
				</p>
			</div>
		{/if}
	</form>
</div>

<style>
	/* Start: Tipp und Knöpfe, solange noch kein Foto gewählt ist */
	.start {
		display: grid;
		gap: 0.75rem;
		max-width: 560px;
		padding: 0.75rem;
	}

	.tip-box {
		padding: 1rem;
		border-radius: var(--fc-radius-sm);
	}

	.photo-buttons {
		display: grid;
		gap: 0.5rem;
	}

	.limit {
		margin: 0.25rem 0.25rem 0.35rem;
		font-size: 0.875rem;
		color: var(--fc-muted);
	}

	/* Liste der Entwürfe: Handy eine Spalte, breite Bildschirme zwei */
	.drafts {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 440px), 1fr));
		gap: 0.75rem;
		margin: 0 0 1rem;
		padding: 0;
		list-style: none;
	}

	.draft {
		display: grid;
		grid-template-columns: 96px minmax(0, 1fr);
		gap: 0.9rem;
		align-items: start;
		padding: 0.75rem;
		outline: 2px solid transparent;
	}

	.draft.has-error {
		outline-color: var(--fc-danger);
	}

	.draft img {
		width: 96px;
		height: 128px;
		object-fit: contain;
		border-radius: var(--fc-radius-sm);
	}

	.name-row {
		display: flex;
		gap: 0.4rem;
		margin-bottom: 0.75rem;
	}

	/* Runder Knopf mit × (44 px) */
	.remove {
		flex: none;
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border: 0;
		border-radius: 50%;
		background: transparent;
		color: var(--fc-muted);
	}

	.remove:hover:not(:disabled) {
		background: var(--fc-card-2);
		color: var(--fc-ink);
	}

	fieldset {
		min-width: 0;
		margin: 0;
	}

	.draft-error {
		margin: 0.6rem 0 0;
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--fc-danger-text);
	}

	.progress-line {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		min-height: 56px;
		margin: 0;
		padding: 0 1rem;
	}

	.actions {
		display: grid;
		gap: 0.6rem;
	}

	.open-count {
		margin: 0;
		font-size: 0.9375rem;
		color: var(--fc-muted);
		text-align: center;
	}

	@media (min-width: 576px) {
		.actions {
			display: flex;
			flex-wrap: wrap;
			align-items: center;
		}
	}
</style>
