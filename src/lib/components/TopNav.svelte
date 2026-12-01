<script>
	// Kopfzeile der App.
	// - Desktop (ab 992 px): Logo + alle Menüpunkte + Profil-Menü
	// - Handy: nur Logo + Profil-Menü (die Hauptnavigation ist dann die BottomNav)
	import { enhance } from '$app/forms';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import logo from '#lib/assets/favicon.svg';

	let { user } = $props();

	const LINKS = [
		{ href: '/', label: 'Home' },
		{ href: '/closet', label: 'Schrank' },
		{ href: '/builder', label: 'Würfeln' },
		{ href: '/outfits', label: 'Outfits' },
		{ href: '/feed', label: 'Feed' },
		{ href: '/battles', label: 'Battles' },
		{ href: '/leaderboard', label: 'Rangliste' },
		{ href: '/stats', label: 'Statistik' }
	];

	// Diese Punkte fehlen in der Bottom-Navigation, darum stehen sie auf dem Handy im Profil-Menü.
	const MORE_LINKS = [
		{ href: '/feed', label: 'Feed', icon: 'bi-fire' },
		{ href: '/leaderboard', label: 'Rangliste', icon: 'bi-trophy' },
		{ href: '/stats', label: 'Statistik', icon: 'bi-bar-chart' }
	];

	let menuOpen = $state(false);
	let menuArea = $state(); // Referenz auf das Menü-Element (bind:this)

	// Ist dieser Menüpunkt aktiv? «/» nur exakt, alle anderen auch für Unterseiten (/closet/new ...).
	function isActive(href) {
		const path = page.url.pathname;
		return href === '/' ? path === '/' : path.startsWith(href);
	}

	// Menü schliessen, sobald die Seite gewechselt hat.
	afterNavigate(() => (menuOpen = false));

	// Klick irgendwo ausserhalb des Menüs schliesst es ebenfalls.
	function closeOnOutsideClick(event) {
		if (menuOpen && menuArea && !menuArea.contains(event.target)) menuOpen = false;
	}

	function closeOnEscape(event) {
		if (event.key === 'Escape') menuOpen = false;
	}
</script>

<svelte:window onclick={closeOnOutsideClick} onkeydown={closeOnEscape} />

<header class="fc-header">
	<div class="container bar">
		<a class="brand" href="/" aria-label="FitCheck – zur Startseite">
			<img src={logo} alt="" width="30" height="30" />
			<span>FitCheck</span>
		</a>

		<nav class="links d-none d-lg-flex" aria-label="Hauptnavigation">
			{#each LINKS as link (link.href)}
				<a
					href={link.href}
					class:active={isActive(link.href)}
					aria-current={isActive(link.href) ? 'page' : undefined}
				>
					{link.label}
				</a>
			{/each}
		</nav>

		<div class="menu-area" bind:this={menuArea}>
			<button
				type="button"
				class="user-button"
				aria-expanded={menuOpen}
				aria-controls="user-menu"
				aria-label="Profil-Menü von {user.nickname}"
				onclick={() => (menuOpen = !menuOpen)}
			>
				<span class="avatar" aria-hidden="true">{user.nickname.charAt(0).toUpperCase()}</span>
				<span class="name">{user.nickname}</span>
				<i class="bi bi-chevron-down" aria-hidden="true"></i>
			</button>

			{#if menuOpen}
				<div id="user-menu" class="user-menu">
					<p class="fc-label mb-1">Dein Profil</p>
					<p class="fw-bold mb-2">{user.nickname}</p>

					<div class="d-lg-none more">
						{#each MORE_LINKS as link (link.href)}
							<a href={link.href} class="menu-item">
								<i class="bi {link.icon}" aria-hidden="true"></i>
								{link.label}
							</a>
						{/each}
					</div>

					<!-- «Profil wechseln» löscht das Cookie (Action "logout" auf der Start-Seite) -->
					<form method="POST" action="/start?/logout" use:enhance>
						<button type="submit" class="menu-item">
							<i class="bi bi-box-arrow-right" aria-hidden="true"></i>
							Profil wechseln
						</button>
					</form>
				</div>
			{/if}
		</div>
	</div>
</header>

<style>
	/* Glassmorphism: halbtransparent + Weichzeichner */
	.fc-header {
		position: sticky;
		top: 0;
		z-index: 1030;
		background: rgba(11, 11, 15, 0.72);
		backdrop-filter: blur(16px);
		-webkit-backdrop-filter: blur(16px);
		border-bottom: 1px solid var(--fc-border);
	}

	.bar {
		display: flex;
		align-items: center;
		gap: 1.5rem;
		min-height: 64px;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		min-height: 44px;
		color: var(--fc-text);
		text-decoration: none;
		font-family: var(--fc-font-head);
		font-size: 1.15rem;
		text-transform: uppercase;
		letter-spacing: 0.02em;
	}

	.links {
		gap: 0.25rem;
	}

	.links a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 0 0.8rem;
		border-radius: 999px;
		color: var(--fc-muted);
		font-weight: 600;
		font-size: 0.95rem;
		text-decoration: none;
		transition: color 0.15s ease;
	}

	.links a:hover {
		color: var(--fc-text);
	}

	/* aktiver Menüpunkt: Lime-Text + Unterstrich */
	.links a.active {
		color: var(--fc-accent);
		box-shadow: inset 0 -2px 0 var(--fc-accent);
		border-radius: 0;
	}

	.menu-area {
		position: relative;
		margin-left: auto;
	}

	.user-button {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 44px;
		padding: 0 0.75rem 0 0.35rem;
		border: 1px solid var(--fc-border-strong);
		border-radius: 999px;
		background: rgba(255, 255, 255, 0.04);
		color: var(--fc-text);
		font-weight: 600;
	}

	.user-button:hover {
		border-color: rgba(var(--fc-accent-rgb), 0.6);
	}

	.avatar {
		display: grid;
		place-items: center;
		width: 32px;
		height: 32px;
		border-radius: 50%;
		background: var(--fc-accent);
		color: #0b0b0f;
		font-weight: 800;
	}

	.name {
		max-width: 9rem;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	/* Schmaler Desktop (992–1199 px): Menü etwas enger, damit alle acht Punkte Platz haben */
	@media (min-width: 992px) and (max-width: 1199.98px) {
		.bar {
			gap: 0.75rem;
		}

		.links a {
			padding: 0 0.5rem;
			font-size: 0.88rem;
		}

		.name {
			display: none;
		}
	}

	.user-menu {
		position: absolute;
		right: 0;
		top: calc(100% + 0.5rem);
		width: 230px;
		padding: 1rem;
		border: 1px solid var(--fc-border-strong);
		border-radius: var(--fc-radius);
		background: #1b1b24;
		box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
	}

	.more {
		padding-bottom: 0.4rem;
		margin-bottom: 0.4rem;
		border-bottom: 1px solid var(--fc-border);
	}

	.menu-item {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		width: 100%;
		min-height: 44px;
		padding: 0 0.6rem;
		border: 0;
		border-radius: 10px;
		background: transparent;
		color: var(--fc-text);
		font-weight: 600;
		text-align: left;
		text-decoration: none;
	}

	.menu-item:hover {
		background: rgba(255, 255, 255, 0.07);
	}
</style>
