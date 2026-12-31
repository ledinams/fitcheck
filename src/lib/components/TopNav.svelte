<script>
	// Kopfzeile der App: schmal, halbtransparent, bleibt beim Scrollen oben stehen.
	// - Desktop (ab 992 px): Logo + Menüpunkte + Profil-Menü
	// - Handy: nur Logo + Profil-Menü (die Hauptnavigation ist dann die BottomNav)
	import { enhance } from '$app/forms';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import logo from '#lib/assets/favicon.svg';

	let { user } = $props();

	// Dieselben fünf Bereiche wie in der Bottom-Navigation, dazu «Statistik».
	// "match": Bei diesen Adressen gilt der Menüpunkt als aktiv
	// (Community steht für Feed, Battles und Rangliste).
	const LINKS = [
		{ href: '/', label: 'Home', match: ['/'] },
		{ href: '/closet', label: 'Schrank', match: ['/closet'] },
		{ href: '/builder', label: 'Würfeln', match: ['/builder'] },
		{ href: '/outfits', label: 'Outfits', match: ['/outfits'] },
		{ href: '/feed', label: 'Community', match: ['/feed', '/battles', '/leaderboard'] },
		{ href: '/stats', label: 'Statistik', match: ['/stats'] }
	];

	let menuOpen = $state(false);
	let menuArea = $state(); // Referenz auf das Menü-Element (bind:this)

	// Ist dieser Menüpunkt aktiv? «/» nur exakt, alle anderen auch für Unterseiten (/closet/new ...).
	function isActive(link) {
		const path = page.url.pathname;
		return link.match.some((prefix) => (prefix === '/' ? path === '/' : path.startsWith(prefix)));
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
	<div class="fc-wrap bar">
		<a class="brand" href="/" aria-label="FitCheck, zur Startseite">
			<img src={logo} alt="" width="28" height="28" />
			<span>FitCheck</span>
		</a>

		<nav class="links d-none d-lg-flex" aria-label="Hauptnavigation">
			{#each LINKS as link (link.href)}
				<a
					href={link.href}
					class:active={isActive(link)}
					aria-current={isActive(link) ? 'page' : undefined}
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
				onclick={() => (menuOpen = !menuOpen)}
			>
				<span class="fc-avatar" aria-hidden="true">{user.nickname.charAt(0).toUpperCase()}</span>
				<span class="visually-hidden">Profil-Menü</span>
				<!-- Name und Pfeil nur auf dem Desktop, auf dem Handy reicht der Kreis -->
				<span class="name d-none d-lg-inline">{user.nickname}</span>
				<i class="bi bi-chevron-down d-none d-lg-inline" aria-hidden="true"></i>
			</button>

			{#if menuOpen}
				<div id="user-menu" class="user-menu">
					<p class="fc-label mb-0">Dein Profil</p>
					<p class="who">{user.nickname}</p>

					<!-- «Statistik» fehlt in der Bottom-Navigation, darum steht sie auf dem Handy hier -->
					<a href="/stats" class="menu-item d-lg-none">
						<i class="bi bi-bar-chart" aria-hidden="true"></i>
						Statistik
					</a>

					<!-- «Profil wechseln» löscht das Cookie (Action "logout" auf der Start-Seite) -->
					<form method="POST" action="/start?/logout" use:enhance>
						<button type="submit" class="menu-item">
							<i class="bi bi-arrow-left-right" aria-hidden="true"></i>
							Profil wechseln
						</button>
					</form>
				</div>
			{/if}
		</div>
	</div>
</header>

<style>
	/* Milchglas-Effekt wie bei Apple: halbtransparentes Weiss + Weichzeichner.
	   Die Schreibweise mit -webkit- (für ältere Safari) ergänzt der Build selbst. Steht sie von Hand
	   daneben, lässt er die normale Zeile weg, und Chrome zeichnet nichts mehr weich. */
	.fc-header {
		position: sticky;
		top: 0;
		z-index: 1030;
		background: rgba(255, 255, 255, 0.82);
		backdrop-filter: saturate(180%) blur(20px);
		border-bottom: 1px solid var(--fc-border);
	}

	.bar {
		display: flex;
		align-items: center;
		gap: 1.75rem;
		min-height: var(--fc-top-nav);
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		min-height: 44px;
		color: var(--fc-ink);
		font-size: 1.0625rem;
		font-weight: 600;
		letter-spacing: -0.02em;
		text-decoration: none;
	}

	.links {
		gap: 0.25rem;
	}

	.links a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 0 0.7rem;
		color: var(--fc-muted);
		font-size: 0.9375rem;
		font-weight: 500;
		text-decoration: none;
		transition: color 0.15s ease;
	}

	.links a:hover {
		color: var(--fc-ink);
	}

	/* aktiver Menüpunkt: schwarz und etwas fetter */
	.links a.active {
		color: var(--fc-ink);
		font-weight: 600;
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
		padding: 0;
		border: 0;
		background: transparent;
		color: var(--fc-ink);
		font-size: 0.9375rem;
		font-weight: 500;
	}

	.user-button .bi {
		font-size: 0.75rem;
		color: var(--fc-muted);
	}

	.name {
		max-width: 9rem;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	/* Aufklapp-Menü: weisse Fläche, die mit einem weichen Schatten über der Seite schwebt */
	.user-menu {
		position: absolute;
		right: 0;
		top: calc(100% + 0.4rem);
		width: 230px;
		padding: 0.9rem 0.5rem 0.5rem;
		border-radius: 18px;
		background: var(--fc-surface);
		box-shadow:
			var(--fc-shadow),
			0 0 0 1px var(--fc-border);
	}

	.user-menu .fc-label,
	.who {
		padding: 0 0.6rem;
	}

	.who {
		margin: 0 0 0.5rem;
		font-weight: 600;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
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
		color: var(--fc-ink);
		font-size: 0.9375rem;
		font-weight: 500;
		text-align: left;
		text-decoration: none;
	}

	.menu-item:hover {
		background: var(--fc-card);
	}
</style>
