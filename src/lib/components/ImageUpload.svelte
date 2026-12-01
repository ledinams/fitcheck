<script>
	// Foto-Upload mit Vorschau.
	// - Handy: «Foto aufnehmen» (Kamera) oder «Aus Mediathek wählen»
	// - Desktop: Datei wählen oder per Drag & Drop hineinziehen
	// Das Bild wird sofort im Browser verkleinert (siehe imageTools.js). Die fertige
	// Datei geben wir über bind:file an das Formular zurück.
	import { compressImage } from '#lib/imageTools.js';
	import { rgbToHex } from '#lib/colors.js';

	let {
		file = $bindable(null), // verkleinertes Bild (Blob) – wird vom Formular mitgeschickt
		transparent = $bindable(false), // true = freigestelltes Bild (PNG)
		currentUrl = '', // beim Bearbeiten: Adresse des bisherigen Fotos
		oncolor // Rückmeldung: erkannte Farbe des Teils als Hex-Code
	} = $props();

	let previewUrl = $state(''); // Vorschau des neuen Fotos
	let processing = $state(false);
	let dragging = $state(false);
	let error = $state('');
	let info = $state('');

	async function handleFile(selected) {
		error = '';
		if (!selected) return;

		if (!selected.type.startsWith('image/')) {
			error = 'Das ist kein Bild. Bitte wähle ein Foto (z. B. JPG oder PNG).';
			return;
		}

		processing = true;
		try {
			const result = await compressImage(selected);
			file = result.blob;
			transparent = result.transparent;

			if (previewUrl) URL.revokeObjectURL(previewUrl); // alte Vorschau freigeben
			previewUrl = URL.createObjectURL(result.blob);

			const kiloBytes = Math.max(1, Math.round(result.blob.size / 1024));
			info = result.transparent
				? `Freigestelltes Bild erkannt – bleibt transparent (${kiloBytes} KB).`
				: `Foto verkleinert auf ${kiloBytes} KB.`;

			oncolor?.(rgbToHex(...result.color));
		} catch {
			error = 'Dieses Bild konnte nicht gelesen werden. Versuch es mit einem anderen Foto.';
		}
		processing = false;
	}

	function onInputChange(event) {
		handleFile(event.currentTarget.files[0]);
		event.currentTarget.value = ''; // damit dasselbe Foto nochmals gewählt werden kann
	}

	function onDrop(event) {
		event.preventDefault();
		dragging = false;
		handleFile(event.dataTransfer?.files[0]);
	}

	function onDragOver(event) {
		event.preventDefault(); // ohne das würde der Browser die Datei einfach öffnen
		dragging = true;
	}
</script>

<div
	class="upload fc-card"
	class:dragging
	role="group"
	aria-label="Foto des Teils"
	ondragover={onDragOver}
	ondragleave={() => (dragging = false)}
	ondrop={onDrop}
>
	<div class="preview fc-image-bg">
		{#if processing}
			<div class="state" role="status">
				<span class="spinner-border" aria-hidden="true"></span>
				<span>Bild wird verkleinert …</span>
			</div>
		{:else if previewUrl || currentUrl}
			<img src={previewUrl || currentUrl} alt="Vorschau deines Fotos" />
		{:else}
			<div class="state">
				<i class="bi bi-image" aria-hidden="true"></i>
				<span class="d-none d-lg-inline">Foto hierher ziehen oder unten auswählen</span>
				<span class="d-lg-none">Noch kein Foto</span>
			</div>
		{/if}
	</div>

	<div class="buttons">
		<!-- capture="environment" öffnet auf dem Handy direkt die Rück-Kamera.
		     Der Knopf ist nur auf Touch-Geräten sichtbar (siehe CSS). -->
		<label class="btn btn-ghost camera">
			<i class="bi bi-camera" aria-hidden="true"></i>
			Foto aufnehmen
			<input type="file" accept="image/*" capture="environment" onchange={onInputChange} />
		</label>

		<label class="btn btn-ghost">
			<i class="bi bi-images" aria-hidden="true"></i>
			{previewUrl || currentUrl ? 'Anderes Foto wählen' : 'Foto auswählen'}
			<input type="file" accept="image/*" onchange={onInputChange} />
		</label>
	</div>

	{#if info && !error}
		<p class="info" role="status">
			<i class="bi bi-check-circle-fill" aria-hidden="true"></i>
			{info}
		</p>
	{/if}

	{#if error}
		<p class="fc-alert mb-0" role="alert">
			<i class="bi bi-exclamation-circle-fill" aria-hidden="true"></i>
			{error}
		</p>
	{/if}
</div>

<style>
	/* Graue Kachel für das Foto. Beim Drag & Drop bekommt sie einen gestrichelten Rahmen. */
	.upload {
		display: grid;
		gap: 0.75rem;
		padding: 0.75rem;
		outline: 2px dashed transparent;
		outline-offset: -2px;
		transition:
			outline-color 0.15s ease,
			background 0.15s ease;
	}

	/* Rückmeldung beim Drag & Drop */
	.upload.dragging {
		outline-color: var(--fc-ink);
		background: var(--fc-card-2);
	}

	.preview {
		position: relative;
		display: grid;
		place-items: center;
		aspect-ratio: 4 / 3;
		border-radius: var(--fc-radius-sm);
		overflow: hidden;
	}

	/* Das Bild füllt die Vorschau-Fläche komplett aus und wird darin eingepasst (contain) */
	.preview img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: contain;
		padding: 0.75rem;
	}

	.state {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.6rem;
		padding: 1rem;
		color: var(--fc-muted);
		text-align: center;
		font-size: 0.9375rem;
	}

	.state .bi {
		font-size: 2.2rem;
		color: var(--fc-faint);
	}

	.buttons {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.buttons .btn {
		flex: 1 1 180px;
		cursor: pointer;
	}

	/* Das echte Datei-Feld ist unsichtbar; geklickt wird das <label> darum herum. */
	.buttons input {
		position: absolute;
		width: 1px;
		height: 1px;
		opacity: 0;
		pointer-events: none;
	}

	.buttons .btn:has(input:focus-visible) {
		outline: 2px solid var(--fc-ink);
		outline-offset: 2px;
	}

	/* «Foto aufnehmen» nur auf Geräten mit Touch-Bedienung zeigen */
	.camera {
		display: none;
	}

	@media (pointer: coarse) {
		.camera {
			display: inline-flex;
		}
	}

	.info {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin: 0;
		padding: 0 0.25rem;
		font-size: 0.875rem;
		color: var(--fc-muted);
	}
</style>
