<script>
	// Unter-Navigation für den Community-Bereich: Feed · Battles · Rangliste.
	// Gross, mit Icon und einem schwarzen aktiven Tab: Im Usability-Test wurde «Battles» in der
	// kleineren, hellgrauen Variante zuerst übersehen (Issue #7).
	import { page } from '$app/state';

	const TABS = [
		{ href: '/feed', label: 'Feed', icon: 'bi-fire' },
		{ href: '/battles', label: 'Battles', icon: 'bi-lightning-charge-fill' },
		{ href: '/leaderboard', label: 'Rangliste', icon: 'bi-trophy-fill' }
	];
</script>

<nav class="community-tabs" aria-label="Community">
	{#each TABS as tab (tab.href)}
		{@const active = page.url.pathname.startsWith(tab.href)}
		<a href={tab.href} class:active aria-current={active ? 'page' : undefined}>
			<i class="bi {tab.icon}" aria-hidden="true"></i>
			{tab.label}
		</a>
	{/each}
</nav>

<style>
	.community-tabs {
		display: flex;
		gap: 0.4rem;
		max-width: 520px;
		margin-bottom: 1.5rem;
	}

	/* flex-grow: Die Tabs füllen die Zeile, ein längeres Wort bekommt mehr Platz */
	.community-tabs a {
		flex: 1 1 auto;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.4rem;
		min-height: 52px;
		padding: 0 0.6rem;
		border-radius: var(--fc-radius-sm);
		background: var(--fc-card);
		color: var(--fc-ink);
		font-weight: 600;
		text-decoration: none;
	}

	.community-tabs a:hover {
		background: var(--fc-card-2);
	}

	.community-tabs a.active {
		background: var(--fc-ink);
		color: #ffffff;
	}

	/* Sehr schmale Handys: nur der Text, sonst wird es zu eng */
	@media (max-width: 359.98px) {
		.community-tabs .bi {
			display: none;
		}
	}
</style>
