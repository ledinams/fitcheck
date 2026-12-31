<script>
	// Dashboard (Startseite): Begrüssung, grosse Karte mit «Outfit würfeln», Kennzahlen.
	// Neue User ohne Teile sehen stattdessen ein Onboarding in 3 Schritten.
	import ForgottenHint from '#lib/components/ForgottenHint.svelte';
	import ItemCard from '#lib/components/ItemCard.svelte';
	import Mannequin from '#lib/components/Mannequin.svelte';

	let { data } = $props();

	let stats = $derived(data.stats);
	let isNew = $derived(stats.itemCount === 0);

	const STEPS = [
		{
			title: 'Teile hochladen',
			text: 'Fotografiere deine Kleider. Foto, Name, Kategorie, mehr braucht es nicht. Bis zu 20 Fotos gehen auf einmal.'
		},
		{
			title: 'Würfeln',
			text: 'Der Würfel stellt dir Outfits zusammen und holt vergessene Teile zurück.'
		},
		{
			title: 'Heute getragen',
			text: 'Ein Tipp genügt – so lernt FitCheck, was du oft und was du nie trägst.'
		}
	];
</script>

<svelte:head>
	<title>FitCheck – Was ziehst du heute an?</title>
</svelte:head>

<!-- Begrüssung: Datum klein darüber, rechts das «+» für ein neues Teil -->
<div class="fc-section-head">
	<div>
		<p class="date">{data.today}</p>
		<h1>Hallo, {data.user.nickname}</h1>
	</div>
	<a class="fc-round-btn fc-round-btn-soft" href="/closet/new" aria-label="Teil hinzufügen">
		<i class="bi bi-plus-lg" aria-hidden="true"></i>
	</a>
</div>

<!-- Die wichtigste Aktion der App: gross, oben, mit genau einem schwarzen Button -->
<section class="hero fc-card" aria-labelledby="hero-title">
	<!-- Die Puppe ist hier nur Dekoration (sie trägt das zuletzt gespeicherte Outfit) -->
	<div class="doll" aria-hidden="true">
		<Mannequin items={data.latestOutfit?.items ?? {}} pose={data.latestOutfit?.pose ?? 'standard'} />
	</div>

	<div class="hero-text">
		{#if isNew}
			<h2 id="hero-title">Dein Schrank ist noch leer.</h2>
			<p>Lade dein erstes Teil hoch – in drei Schritten bist du startklar.</p>
			<a class="btn btn-primary btn-lg" href="/closet/new">
				<i class="bi bi-plus-lg" aria-hidden="true"></i>
				Erstes Teil hinzufügen
			</a>
			<a class="fc-action batch-link" href="/closet/new/batch">Mehrere Teile auf einmal</a>
		{:else}
			<h2 id="hero-title">Lass den Würfel entscheiden.</h2>
			<p>Er bevorzugt Teile, die du lange nicht getragen hast.</p>
			<a class="btn btn-primary btn-lg" href="/builder?shuffle=1">
				<i class="bi bi-dice-5" aria-hidden="true"></i>
				Outfit würfeln
			</a>
		{/if}
	</div>
</section>

{#if isNew}
	<!-- Leerzustand für neue User: Onboarding in 3 Schritten -->
	<section class="block" aria-labelledby="steps-title">
		<h2 id="steps-title">So funktioniert's</h2>
		<ol class="steps">
			{#each STEPS as step, index (step.title)}
				<li class="fc-card step">
					<span class="step-number" aria-hidden="true">{index + 1}</span>
					<h3>{step.title}</h3>
					<p class="text-secondary mb-0">{step.text}</p>
				</li>
			{/each}
		</ol>
	</section>
{:else}
	<!-- Kennzahlen in einer Zeile (jede Zahl führt zur passenden Seite) -->
	<section aria-labelledby="stats-title">
		<h2 id="stats-title" class="visually-hidden">Dein Schrank in Zahlen</h2>
		<div class="overview fc-card-outline">
			<div class="numbers">
				<a href="/closet">
					<span class="fc-number">{stats.itemCount}</span>
					<span class="fc-label">Teile</span>
				</a>
				<a href="/outfits">
					<span class="fc-number">{stats.outfitCount}</span>
					<span class="fc-label">Outfits</span>
				</a>
				<!-- Vergessene Teile sind der einzige Wert in der Akzentfarbe: Hier gibt es etwas zu tun -->
				<a href="/closet?filter=vergessen">
					<span class="fc-number" class:text-accent={stats.forgottenCount > 0}>{stats.forgottenCount}</span>
					<span class="fc-label">Vergessen</span>
				</a>
				<a href="/stats">
					<span class="fc-number">{stats.usageRate} %</span>
					<span class="fc-label">Nutzung</span>
				</a>
			</div>

			<!-- Sichtbarer Weg zur Statistik (Issue #2): Auf dem Handy war sie nur im Profil-Menü versteckt.
			     Ein sechster Punkt in der Bottom-Navigation wäre zu viel, darum steht der Link hier. -->
			<a class="stats-link" href="/stats">
				<i class="bi bi-bar-chart" aria-hidden="true"></i>
				Statistik ansehen
				<i class="bi bi-chevron-right chevron" aria-hidden="true"></i>
			</a>
		</div>
	</section>

	<!-- Vergessene Teile -->
	<section class="block" aria-labelledby="forgotten-title">
		<div class="fc-section-head tight">
			<h2 id="forgotten-title">Lange nicht getragen</h2>
			{#if data.forgotten.length > 0}
				<a class="fc-action" href="/closet?filter=vergessen">Alle ansehen</a>
			{/if}
		</div>

		{#if data.forgotten.length === 0}
			<p class="fc-card all-good">
				<i class="bi bi-check-circle-fill" aria-hidden="true"></i>
				Stark – kein Teil hängt seit über 30 Tagen ungetragen im Schrank.
			</p>
		{:else}
			<ForgottenHint />
			<div class="fc-grid">
				{#each data.forgotten as item (item._id)}
					<ItemCard {item} />
				{/each}
			</div>
		{/if}
	</section>

	<!-- Community -->
	<section class="block" aria-labelledby="community-title">
		<h2 id="community-title" class="mb-3">Community</h2>
		<div class="links">
			<a class="fc-card fc-card-link link-row" href="/feed">
				<span class="icon-circle" aria-hidden="true"><i class="bi bi-fire"></i></span>
				<span class="link-text">
					<strong>Feed</strong>
					<span>Outfits anderer ansehen und bewerten</span>
				</span>
				<i class="bi bi-chevron-right chevron" aria-hidden="true"></i>
			</a>
			<a class="fc-card fc-card-link link-row" href="/battles">
				<span class="icon-circle" aria-hidden="true"><i class="bi bi-lightning-charge-fill"></i></span>
				<span class="link-text">
					<strong>Fit-Battles</strong>
					<span>Zwei Outfits, eine Stimme – wer gewinnt?</span>
				</span>
				<i class="bi bi-chevron-right chevron" aria-hidden="true"></i>
			</a>
		</div>
	</section>
{/if}

<style>
	/* Datum über der Begrüssung: klein, grau, in Grossbuchstaben (wie in der iOS-App «Fitness») */
	.date {
		margin: 0 0 0.2rem;
		font-size: 0.8125rem;
		font-weight: 600;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--fc-muted);
	}

	/* Grosse Karte: Handy = Puppe oben, Text darunter (alles in der Mitte) */
	.hero {
		display: grid;
		justify-items: center;
		gap: 1.25rem;
		padding: 1.75rem 1.25rem 1.25rem;
		margin-bottom: 0.75rem;
		text-align: center;
	}

	.doll {
		width: 128px;
	}

	.hero-text {
		width: 100%;
	}

	.hero h2 {
		margin-bottom: 0.35rem;
	}

	.hero p {
		margin-bottom: 1.25rem;
		color: var(--fc-muted);
	}

	.hero .btn {
		width: 100%;
	}

	.batch-link {
		margin: 0.35rem 0.75rem 0;
	}

	/* Ab Tablet: Puppe links, Text rechts, Button nur so breit wie nötig */
	@media (min-width: 768px) {
		.hero {
			grid-template-columns: minmax(0, 0.8fr) minmax(0, 1fr);
			align-items: center;
			gap: 2rem;
			padding: 3rem;
			text-align: left;
		}

		.doll {
			width: min(100%, 190px);
		}

		.hero h2 {
			font-size: 2.25rem;
		}

		.hero p {
			font-size: 1.1875rem;
			margin-bottom: 1.75rem;
		}

		.hero .btn {
			width: auto;
		}
	}

	/* Karte mit den Kennzahlen: oben die Zahlen, unten der Link zur Statistik */
	.overview {
		overflow: hidden; /* der Hover-Hintergrund des Links bleibt innerhalb der Rundung */
	}

	/* Zahlenreihe: vier gleich breite Felder, getrennt durch feine Linien */
	.numbers {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		padding: 0.9rem 0;
	}

	.stats-link {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		min-height: 48px;
		border-top: 1px solid var(--fc-border);
		color: var(--fc-ink);
		font-size: 0.9375rem;
		font-weight: 600;
		text-decoration: none;
	}

	.stats-link:hover {
		background: var(--fc-card);
	}

	.stats-link:focus-visible {
		outline-offset: -3px; /* sonst schneidet overflow: hidden den Fokus-Rahmen ab */
		border-radius: 0 0 var(--fc-radius) var(--fc-radius);
	}

	.numbers a {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.3rem;
		padding: 0.2rem 0.25rem;
		color: var(--fc-ink);
		text-decoration: none;
	}

	.numbers a + a {
		border-left: 1px solid var(--fc-border);
	}

	.numbers a:hover .fc-label {
		color: var(--fc-ink);
	}

	.numbers .fc-number {
		font-size: clamp(1.3rem, 5.4vw, 2rem);
	}

	/* Unter «Lange nicht getragen» folgt direkt die Erklärung, darum weniger Abstand */
	.tight {
		margin-bottom: 0.25rem;
	}

	/* Abstand zwischen den Abschnitten */
	.block {
		margin-top: 2.75rem;
	}

	.all-good {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 1.1rem 1.25rem;
		margin: 0;
	}

	/* Community: zwei Zeilen wie in einer iOS-Liste (Symbol, Text, Pfeil) */
	.links {
		display: grid;
		gap: 0.75rem;
	}

	@media (min-width: 768px) {
		.links {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	.link-row {
		display: flex;
		align-items: center;
		gap: 0.9rem;
		padding: 0.9rem 1rem;
	}

	.icon-circle {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		flex-shrink: 0;
		border-radius: 50%;
		background: var(--fc-surface);
		color: var(--fc-accent);
		font-size: 1.15rem;
	}

	.link-text {
		display: flex;
		flex-direction: column;
		flex: 1;
		min-width: 0;
	}

	.link-text span {
		font-size: 0.875rem;
		color: var(--fc-muted);
	}

	.chevron {
		color: var(--fc-faint);
	}

	/* Onboarding */
	.steps {
		display: grid;
		gap: 0.75rem;
		list-style: none;
		margin: 1rem 0 0;
		padding: 0;
	}

	@media (min-width: 768px) {
		.steps {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}

	.step {
		padding: 1.25rem;
	}

	.step h3 {
		margin-bottom: 0.3rem;
	}

	.step-number {
		display: grid;
		place-items: center;
		width: 36px;
		height: 36px;
		margin-bottom: 0.9rem;
		border-radius: 50%;
		background: var(--fc-ink);
		color: #ffffff;
		font-weight: 600;
	}
</style>
