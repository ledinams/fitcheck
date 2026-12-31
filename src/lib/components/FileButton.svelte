<script>
	// Knopf, der die Foto-Auswahl oder direkt die Kamera öffnet.
	// Das echte Datei-Feld ist unsichtbar, geklickt wird das <label> darum herum.
	// So bleibt der Knopf mit Tastatur und Screenreader bedienbar.
	//
	// - camera:   true = öffnet auf dem Handy die Rück-Kamera (nur auf Touch-Geräten sichtbar)
	// - multiple: true = mehrere Fotos auf einmal wählen
	// - onfiles:  bekommt die gewählten Dateien als Liste
	let { icon, camera = false, multiple = false, class: className = 'btn-ghost', onfiles, children } = $props();

	function onchange(event) {
		const files = [...event.currentTarget.files];
		event.currentTarget.value = ''; // damit dasselbe Foto nochmals gewählt werden kann
		if (files.length > 0) onfiles(files);
	}
</script>

<label class="btn {className}" class:only-touch={camera}>
	<i class="bi {icon}" aria-hidden="true"></i>
	{@render children()}
	<input type="file" accept="image/*" {multiple} capture={camera ? 'environment' : undefined} {onchange} />
</label>

<style>
	label {
		cursor: pointer;
	}

	input {
		position: absolute;
		width: 1px;
		height: 1px;
		opacity: 0;
		pointer-events: none;
	}

	label:has(input:focus-visible) {
		outline: 2px solid var(--fc-ink);
		outline-offset: 2px;
	}

	/* «Foto aufnehmen» nur auf Geräten mit Touch-Bedienung zeigen */
	.only-touch {
		display: none;
	}

	@media (pointer: coarse) {
		.only-touch {
			display: inline-flex;
		}
	}
</style>
