<script>
	// Unter-Navigation für den Community-Bereich: Feed · Battles · Rangliste.
	// Auf dem Handy erreicht man so alle drei Seiten über den Punkt «Battles» der Bottom-Navigation.
	import { page } from '$app/state';

	const TABS = [
		{ href: '/feed', label: 'Feed', icon: 'bi-fire' },
		{ href: '/battles', label: 'Battles', icon: 'bi-lightning-charge-fill' },
		{ href: '/leaderboard', label: 'Rangliste', icon: 'bi-trophy-fill' }
	];
</script>

<nav class="tabs" aria-label="Community">
	{#each TABS as tab (tab.href)}
		{@const active = page.url.pathname.startsWith(tab.href)}
		<a href={tab.href} class:active aria-current={active ? 'page' : undefined}>
			<i class="bi {tab.icon}" aria-hidden="true"></i>
			{tab.label}
		</a>
	{/each}
</nav>

<style>
	.tabs {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.3rem;
		padding: 0.3rem;
		margin-bottom: 1.5rem;
		border: 1px solid var(--fc-border);
		border-radius: 999px;
		background: var(--fc-card);
		max-width: 460px;
	}

	a {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.45rem;
		min-height: 44px;
		border-radius: 999px;
		color: var(--fc-muted);
		font-weight: 700;
		font-size: 0.92rem;
		text-decoration: none;
	}

	a:hover {
		color: var(--fc-text);
	}

	/* aktiver Tab: Pink (Akzentfarbe des Community-Bereichs) */
	a.active {
		background: var(--fc-pink);
		color: #ffffff;
	}
</style>
