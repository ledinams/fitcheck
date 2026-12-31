<script>
	// Root-Layout: Rahmen um JEDE Seite (Kopfzeile, Bottom-Navigation, Toasts).
	import { untrack } from 'svelte';
	import { page } from '$app/state';
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import BottomNav from '#lib/components/BottomNav.svelte';
	import Toast from '#lib/components/Toast.svelte';
	import TopNav from '#lib/components/TopNav.svelte';
	import { showToast } from '#lib/toast.svelte.js';

	// data kommt aus +layout.server.js, children ist die aktuelle Seite.
	let { data, children } = $props();

	// Feedback 1: Flash-Meldung nach einem Redirect (z. B. «Outfit gespeichert»).
	// $effect läuft, sobald sich data.flash ändert. untrack() verhindert, dass der
	// Effekt auch auf Änderungen der Toast-Liste selbst reagiert (sonst Endlosschleife).
	$effect(() => {
		const flash = data.flash;
		if (flash) untrack(() => showToast(flash.text, flash.type));
	});

	// Feedback 2: Erfolgsmeldung einer Form Action auf der gleichen Seite.
	// Gibt eine Action { message: '...' } zurück, erscheint automatisch ein Toast.
	$effect(() => {
		const message = page.form?.message;
		if (message) untrack(() => showToast(message, 'success'));
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<!-- Erster Tab-Stopp: Wer mit der Tastatur navigiert, überspringt damit das Menü.
     Der Link ist unsichtbar, bis er den Fokus bekommt. -->
<a class="fc-skip-link" href="#inhalt">Zum Inhalt springen</a>

{#if data.user}
	<TopNav user={data.user} />
{/if}

<!-- fc-wrap = Inhaltsbreite und Rand, fc-page = Abstand oben/unten (siehe app.css) -->
<main id="inhalt" tabindex="-1" class="fc-wrap fc-page">
	{@render children()}
</main>

{#if data.user}
	<BottomNav />
{/if}

<Toast />
