<script>
	// Bottom-Navigation für das Handy (mobile-first): fünf Punkte, «Würfeln» in der Mitte
	// hervorgehoben, weil es die wichtigste Aktion der App ist. Ab 992 px ausgeblendet.
	import { page } from '$app/state';

	const ITEMS = [
		{ href: '/', label: 'Home', icon: 'bi-house-door-fill', match: ['/'] },
		{ href: '/closet', label: 'Schrank', icon: 'bi-grid-fill', match: ['/closet'] },
		{ href: '/builder', label: 'Würfeln', center: true, match: ['/builder'] },
		{ href: '/outfits', label: 'Outfits', icon: 'bi-person-standing', match: ['/outfits'] },
		// «Battles» steht für den ganzen Community-Bereich (Feed, Battles, Rangliste)
		{
			href: '/battles',
			label: 'Battles',
			icon: 'bi-lightning-charge-fill',
			match: ['/battles', '/feed', '/leaderboard']
		}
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
			{#if item.center}
				<span class="dice" aria-hidden="true">🎲</span>
			{:else}
				<i class="bi {item.icon}" aria-hidden="true"></i>
			{/if}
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
		align-items: end;
		height: calc(var(--fc-bottom-nav) + env(safe-area-inset-bottom));
		padding: 0 0.25rem env(safe-area-inset-bottom);
		/* Glassmorphism */
		background: rgba(14, 14, 19, 0.78);
		backdrop-filter: blur(18px);
		-webkit-backdrop-filter: blur(18px);
		border-top: 1px solid var(--fc-border);
	}

	.item {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.2rem;
		height: var(--fc-bottom-nav);
		color: var(--fc-muted);
		font-size: 0.7rem;
		font-weight: 700;
		text-decoration: none;
	}

	.item .bi {
		font-size: 1.35rem;
		line-height: 1;
	}

	/* aktiver Menüpunkt klar markiert: Lime + kleiner Punkt */
	.item.active {
		color: var(--fc-accent);
	}

	.item.active:not(.center) .label::after {
		content: '';
		display: block;
		width: 5px;
		height: 5px;
		margin: 3px auto 0;
		border-radius: 50%;
		background: var(--fc-accent);
	}

	/* Mitte: grosser Lime-Kreis, der oben aus der Leiste herausragt */
	.center {
		justify-content: flex-start;
		color: var(--fc-text);
	}

	.dice {
		display: grid;
		place-items: center;
		width: 58px;
		height: 58px;
		margin-top: -20px;
		border-radius: 50%;
		background: var(--fc-accent);
		border: 4px solid var(--fc-bg);
		font-size: 1.6rem;
		line-height: 1;
		box-shadow: 0 8px 24px rgba(var(--fc-accent-rgb), 0.35);
		transition: transform 0.2s ease;
	}

	.center:active .dice {
		transform: scale(0.94) rotate(-12deg);
	}

	.center.active .dice {
		box-shadow:
			0 0 0 2px var(--fc-accent),
			0 8px 24px rgba(var(--fc-accent-rgb), 0.45);
	}
</style>
