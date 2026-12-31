<script>
	// Tipp für ein gutes Foto. Er steht genau dort, wo später das Foto erscheint: Unter dem
	// Upload haben ihn im Usability-Test beide Testpersonen überlesen (Issue #5).
	// Er gilt für alle Geräte, nicht nur für das iPhone.
</script>

<div class="photo-tip">
	<p class="title">
		<i class="bi bi-lightbulb" aria-hidden="true"></i>
		Für ein gutes Bild auf der Puppe
	</p>
	<ul>
		<li>Leg es flach auf einen <strong>hellen, leeren Hintergrund</strong> und fotografiere von oben.</li>
		<li>
			Noch schöner wird es <strong>freigestellt</strong>: Auf dem iPhone und vielen Samsung-Handys das
			Teil im Foto gedrückt halten und als Bild sichern.
		</li>
	</ul>
</div>

<style>
	.photo-tip {
		max-width: 27rem;
		font-size: 0.9375rem;
	}

	.title {
		display: flex;
		gap: 0.5rem;
		margin: 0 0 0.4rem;
		font-weight: 600;
	}

	.title .bi {
		color: var(--fc-accent);
	}

	ul {
		margin: 0;
		padding-left: 1.1rem;
		color: var(--fc-muted);
	}

	li + li {
		margin-top: 0.3rem;
	}

	strong {
		color: var(--fc-ink);
		font-weight: 600;
	}
</style>
