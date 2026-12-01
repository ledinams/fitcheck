<script>
	// Fehlerseite: wird angezeigt, wenn eine Seite nicht existiert (404)
	// oder wenn in einer load-Funktion error(...) aufgerufen wird.
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>Fehler {page.status} – FitCheck</title>
</svelte:head>

<div class="error-page">
	<p class="code" aria-hidden="true">{page.status}</p>
	<h1>{page.status === 404 ? 'Hier hängt nichts' : 'Da ist was gerissen'}</h1>
	<p class="text-secondary lead">
		{page.status === 404
			? 'Diese Seite gibt es nicht (mehr). Vielleicht wurde das Teil oder Outfit gelöscht.'
			: (page.error?.message ?? 'Etwas ist schiefgelaufen. Versuch es gleich nochmals.')}
	</p>
	<div class="d-flex flex-wrap justify-content-center gap-2 mt-4">
		<a class="btn btn-primary" href="/">Zur Startseite</a>
		<a class="btn btn-ghost" href="/closet">Zum Kleiderschrank</a>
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

	.code {
		margin: 0;
		font-family: var(--fc-font-head);
		font-size: clamp(5rem, 26vw, 11rem);
		line-height: 1;
		/* Zahl nur als Umriss – wirkt wie ein Magazin-Titel */
		color: transparent;
		-webkit-text-stroke: 2px var(--fc-accent);
	}

	.lead {
		max-width: 44ch;
	}
</style>
