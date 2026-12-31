<script>
	// Umschalter beim Erfassen: ein einzelnes Teil oder viele auf einmal (Issue #6).
	// Aussehen wie die segmentierte Auswahl (Klassen .fc-segments in app.css), aber es sind zwei Links.
	import { page } from '$app/state';

	const TABS = [
		{ href: '/closet/new', label: 'Ein Teil' },
		{ href: '/closet/new/batch', label: 'Mehrere Teile' }
	];
</script>

<nav class="fc-segments add-tabs" aria-label="Wie viele Teile erfassen?">
	{#each TABS as tab (tab.href)}
		{@const active = page.url.pathname === tab.href}
		<a class="fc-segment" href={tab.href} class:active aria-current={active ? 'page' : undefined}>
			{tab.label}
		</a>
	{/each}
</nav>

<style>
	.add-tabs {
		max-width: 420px;
		margin: 1rem 0 1.5rem;
	}

	/* 44 px hoch: gutes Touch-Ziel */
	.add-tabs .fc-segment {
		min-height: 44px;
	}
</style>
