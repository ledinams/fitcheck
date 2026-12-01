<script>
	// Formular für ein Teil – wird für «Teil hinzufügen» UND «Teil bearbeiten» verwendet.
	// Pflichtfelder sind nur Foto, Name und Kategorie: Erfassen muss schnell gehen.
	import { enhance } from '$app/forms';
	import { nearestColorName } from '#lib/colors.js';
	import { CATEGORIES, OCCASIONS, SEASONS } from '#lib/constants.js';
	import ImageUpload from '#lib/components/ImageUpload.svelte';
	import SubmitButton from '#lib/components/SubmitButton.svelte';

	let {
		action, // Ziel der Form Action, z. B. "?/create"
		values = {}, // Startwerte (beim Bearbeiten) bzw. die Eingaben nach einem Fehler
		error = '', // Fehlermeldung vom Server
		currentImageUrl = '', // bisheriges Foto (nur beim Bearbeiten)
		submitLabel = 'Speichern',
		allowMore = false, // zweiter Button «Speichern & nächstes Teil»
		cancelHref = '/closet',
		onsaved // wird nach erfolgreichem Speichern ohne Redirect aufgerufen
	} = $props();

	let imageFile = $state(null); // verkleinertes Foto aus ImageUpload
	let transparent = $state(false);
	let saving = $state(false);
	let clientError = $state('');

	// Startwerte nur EINMAL übernehmen – danach gehört der Wert dem Formular.
	// svelte-ignore state_referenced_locally
	let color = $state(values.color ?? '#888888');
	// svelte-ignore state_referenced_locally
	let colorName = $state(values.colorName ?? '');
	// Hat der User den Farbnamen selbst getippt? Dann überschreiben wir ihn nicht mehr.
	// svelte-ignore state_referenced_locally
	let colorNameTyped = Boolean(values.colorName);
	// Wurde die Farbe von Hand gewählt? Dann gewinnt sie gegen die automatische Erkennung.
	// svelte-ignore state_referenced_locally
	let colorPicked = Boolean(values.color);

	// Farbe setzen und – falls nicht selbst getippt – den passenden Namen vorschlagen.
	function applyColor(hex) {
		color = hex;
		if (!colorNameTyped) colorName = nearestColorName(hex);
	}

	// ImageUpload meldet die erkannte Farbe des Fotos.
	function onImageColor(hex) {
		if (!colorPicked) applyColor(hex);
	}
</script>

<form
	method="POST"
	{action}
	enctype="multipart/form-data"
	novalidate
	use:enhance={({ formData, cancel }) => {
		clientError = '';

		// Schnelle Prüfung im Browser (spart einen Server-Request). Der Server prüft trotzdem nochmals.
		if (!imageFile && !currentImageUrl) {
			clientError = 'Bitte füge zuerst ein Foto hinzu.';
			cancel();
			return;
		}
		if (!formData.get('name')?.toString().trim()) {
			clientError = 'Gib deinem Teil einen Namen.';
			cancel();
			return;
		}
		if (!formData.get('category')) {
			clientError = 'Wähle eine Kategorie aus.';
			cancel();
			return;
		}

		// Das verkleinerte Foto von Hand ans Formular hängen.
		if (imageFile) {
			formData.set('image', imageFile, transparent ? 'teil.png' : 'teil.jpg');
			formData.set('transparent', transparent ? '1' : '0');
		}

		saving = true;
		return async ({ result, update }) => {
			await update({ reset: false });
			saving = false;
			if (result.type === 'success') onsaved?.();
		};
	}}
>
	<div class="row g-4">
		<div class="col-lg-5">
			<p class="form-label">Foto <span class="text-accent">*</span></p>
			<ImageUpload bind:file={imageFile} bind:transparent currentUrl={currentImageUrl} oncolor={onImageColor} />
			<p class="tip">
				<i class="bi bi-lightbulb" aria-hidden="true"></i>
				Tipp: Auf dem iPhone kannst du das Kleidungsstück im Foto lange drücken und freistellen – dann
				sieht es auf der Puppe aus wie angezogen.
			</p>
		</div>

		<div class="col-lg-7">
			<div class="mb-4">
				<label for="item-name" class="form-label">Name <span class="text-accent">*</span></label>
				<input
					id="item-name"
					name="name"
					type="text"
					class="form-control"
					placeholder="z. B. Schwarzer Hoodie"
					maxlength="60"
					required
					value={values.name ?? ''}
				/>
			</div>

			<fieldset class="mb-4">
				<legend class="form-label">Kategorie <span class="text-accent">*</span></legend>
				<div class="fc-chips">
					{#each CATEGORIES as category (category.id)}
						<label class="fc-chip">
							<input
								type="radio"
								name="category"
								value={category.id}
								checked={values.category === category.id}
								required
							/>
							<span aria-hidden="true">{category.emoji}</span>
							{category.label}
						</label>
					{/each}
				</div>
			</fieldset>

			<div class="optional">
				<p class="fc-label mb-3">Optional – hilft dem Würfel beim Filtern</p>

				<div class="mb-4">
					<label for="item-color" class="form-label">Farbe</label>
					<div class="color-row">
						<input
							id="item-color"
							name="color"
							type="color"
							class="form-control form-control-color"
							value={color}
							oninput={(event) => {
								colorPicked = true;
								applyColor(event.currentTarget.value);
							}}
							aria-describedby="color-help"
						/>
						<input
							name="colorName"
							type="text"
							class="form-control"
							placeholder="Name der Farbe"
							maxlength="30"
							aria-label="Name der Farbe"
							bind:value={colorName}
							oninput={() => (colorNameTyped = true)}
						/>
					</div>
					<p id="color-help" class="form-text mb-0">
						Die Farbe wird aus dem Foto vorgeschlagen – du kannst sie anpassen.
					</p>
				</div>

				<fieldset class="mb-4">
					<legend class="form-label">Anlass</legend>
					<div class="fc-chips">
						{#each OCCASIONS as occasion (occasion)}
							<label class="fc-chip">
								<input
									type="checkbox"
									name="occasions"
									value={occasion}
									checked={values.occasions?.includes(occasion)}
								/>
								{occasion}
							</label>
						{/each}
					</div>
				</fieldset>

				<fieldset>
					<legend class="form-label">Saison</legend>
					<div class="fc-chips">
						{#each SEASONS as season (season)}
							<label class="fc-chip">
								<input
									type="checkbox"
									name="seasons"
									value={season}
									checked={values.seasons?.includes(season)}
								/>
								{season}
							</label>
						{/each}
					</div>
				</fieldset>
			</div>
		</div>
	</div>

	{#if clientError || error}
		<p class="fc-alert mt-4 mb-0" role="alert">
			<i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>
			{clientError || error}
		</p>
	{/if}

	<div class="actions">
		<a class="btn btn-ghost" href={cancelHref}>Abbrechen</a>
		{#if allowMore}
			<!-- name/value landen in den Formulardaten: So weiss der Server, welcher Button gedrückt wurde -->
			<SubmitButton loading={saving} class="btn-ghost" name="then" value="more">
				Speichern & nächstes Teil
			</SubmitButton>
		{/if}
		<SubmitButton loading={saving} class="btn-primary">
			<i class="bi bi-check-lg" aria-hidden="true"></i>
			{submitLabel}
		</SubmitButton>
	</div>
</form>

<style>
	.tip {
		display: flex;
		gap: 0.5rem;
		margin: 0.75rem 0 0;
		font-size: 0.88rem;
		color: var(--fc-muted);
	}

	.tip .bi {
		color: var(--fc-accent);
	}

	fieldset legend {
		float: none; /* Bootstrap lässt legend sonst schweben */
		font-size: 1rem;
	}

	.optional {
		padding: 1.25rem;
		border: 1px solid var(--fc-border);
		border-radius: var(--fc-radius);
		background: rgba(255, 255, 255, 0.02);
	}

	.color-row {
		display: flex;
		gap: 0.6rem;
	}

	.form-control-color {
		width: 64px;
		min-width: 64px;
		height: 48px;
		padding: 0.3rem;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: flex-end;
		gap: 0.6rem;
		margin-top: 1.5rem;
	}

	/* Handy: Buttons untereinander und über die ganze Breite */
	@media (max-width: 575.98px) {
		.actions {
			flex-direction: column-reverse;
		}
	}
</style>
