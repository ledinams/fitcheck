<script>
	// Fehlerseite: wird angezeigt, wenn eine Seite nicht existiert (404)
	// oder wenn in einer load-Funktion error(...) aufgerufen wird.
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>Fehler {page.status} · FitCheck</title>
</svelte:head>

<div class="error-page">
	<p class="code fc-number" aria-hidden="true">{page.status}</p>
	<h1>{page.status === 404 ? 'Hier hängt nichts.' : 'Da ist etwas gerissen.'}</h1>
	<p class="lead">
		{page.status === 404
			? 'Diese Seite gibt es nicht (mehr). Vielleicht wurde das Teil oder Outfit gelöscht.'
			: (page.error?.message ?? 'Etwas ist schiefgelaufen. Versuch es gleich nochmals.')}
	</p>
	<div class="d-flex flex-wrap justify-content-center gap-2 mt-4">
		<a class="btn btn-primary" href="/">Zur Startseite</a>
		<a class="btn btn-ghost" href="/closet">Zum Schrank</a>
	</div>
</div>

<style>
	.error-page {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		padding: 3rem 0;
	}

	/* Die Fehlernummer steht riesig und grau da, der Titel darunter ist die Aussage.
	   Dieses Grau hat auf Weiss einen Kontrast von 3.3 : 1 (nötig für grosse Schrift: 3 : 1). */
	.code {
		margin: 0 0 0.5rem;
		font-size: clamp(5rem, 26vw, 10rem);
		color: #8e8e93;
	}

	.lead {
		max-width: 44ch;
		margin-top: 0.75rem;
		color: var(--fc-muted);
	}
</style>
