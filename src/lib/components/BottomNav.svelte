<script>
	// Bottom-Navigation für das Handy (mobile-first): fünf Punkte, «Würfeln» in der Mitte
	// hervorgehoben, weil es die wichtigste Aktion der App ist. Ab 992 px ausgeblendet.
	import { page } from '$app/state';
	import HangerIcon from '#lib/components/HangerIcon.svelte';

	// "match": Bei diesen Adressen gilt der Punkt als aktiv.
	const ITEMS = [
		{ href: '/', label: 'Home', icon: 'bi-house-door', match: ['/'] },
		{ href: '/closet', label: 'Schrank', icon: 'hanger', match: ['/closet'] },
		{ href: '/builder', label: 'Würfeln', icon: 'bi-dice-5', center: true, match: ['/builder'] },
		{ href: '/outfits', label: 'Outfits', icon: 'bi-person-standing', match: ['/outfits'] },
		// «Community» steht für Feed, Battles und Rangliste (Wechsel über die Tabs auf der Seite)
		{ href: '/feed', label: 'Community', icon: 'bi-people', match: ['/feed', '/battles', '/leaderboard'] }
	];

	function isActive(item) {
		const path = page.url.pathname;
		return item.match.some((prefix) => (prefix === '/' ? path === '/' : path.startsWith(prefix)));
	}
</script>

<nav class="bottom-nav d-lg-none" aria-label="Hauptnavigation">
	{#each ITEMS as item (item.href)}
		<a
			href={item.href}
			class="item"
			class:center={item.center}
			class:active={isActive(item)}
			aria-current={isActive(item) ? 'page' : undefined}
		>
			<span class="icon" aria-hidden="true">
				{#if item.icon === 'hanger'}
					<!-- Den Kleiderbügel gibt es nicht bei Bootstrap Icons, er ist selbst gezeichnet -->
					<HangerIcon />
				{:else}
					<i class="bi {item.icon}"></i>
				{/if}
			</span>
			<span class="label">{item.label}</span>
		</a>
	{/each}
</nav>

<style>
	.bottom-nav {
		position: fixed;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: 1030;
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		height: calc(var(--fc-bottom-nav) + var(--fc-badge) + env(safe-area-inset-bottom));
		padding: 0 0.25rem calc(var(--fc-badge) + env(safe-area-inset-bottom));
		/* Milchglas-Effekt wie in der Kopfzeile */
		background: rgba(255, 255, 255, 0.86);
		backdrop-filter: saturate(180%) blur(20px);
		-webkit-backdrop-filter: saturate(180%) blur(20px);
		border-top: 1px solid var(--fc-border);
	}

	.item {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.15rem;
		height: var(--fc-bottom-nav);
		color: var(--fc-muted);
		font-size: 0.6875rem;
		font-weight: 500;
		text-decoration: none;
	}

	/* Alle Icons sitzen in einem gleich grossen Feld. So stehen die Beschriftungen auf einer Linie */
	.icon {
		display: grid;
		place-items: center;
		width: 36px;
		height: 32px;
		font-size: 1.4rem;
		line-height: 1;
	}

	/* aktiver Punkt: schwarz und fetter (statt einer zusätzlichen Farbe) */
	.item.active {
		color: var(--fc-ink);
		font-weight: 700;
	}

	/* Mitte: schwarzes, abgerundetes Quadrat mit Würfel, die Hauptaktion der App */
	.center .icon {
		border-radius: 11px;
		background: var(--fc-ink);
		color: #ffffff;
		font-size: 1.15rem;
		transition: transform 0.15s ease;
	}

	.center:active .icon {
		transform: scale(0.92);
	}
</style>
