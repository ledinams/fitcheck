<script>
	// Unter-Navigation für den Community-Bereich: Feed · Battles · Rangliste.
	// Sie sieht aus wie eine segmentierte Auswahl von iOS (Klassen .fc-segments in app.css),
	// ist aber eine normale Navigation aus drei Links.
	import { page } from '$app/state';

	const TABS = [
		{ href: '/feed', label: 'Feed' },
		{ href: '/battles', label: 'Battles' },
		{ href: '/leaderboard', label: 'Rangliste' }
	];
</script>

<nav class="fc-segments tabs" aria-label="Community">
	{#each TABS as tab (tab.href)}
		{@const active = page.url.pathname.startsWith(tab.href)}
		<a class="fc-segment" href={tab.href} class:active aria-current={active ? 'page' : undefined}>
			{tab.label}
		</a>
	{/each}
</nav>

<style>
	.tabs {
		max-width: 420px;
		margin-bottom: 1.5rem;
	}
</style>
