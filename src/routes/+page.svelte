<script>
	// Dashboard (Startseite): Begrüssung, grosser «Outfit würfeln»-Button, Kennzahlen.
	// Neue User ohne Teile sehen stattdessen ein Onboarding in 3 Schritten.
	import ItemCard from '#lib/components/ItemCard.svelte';

	let { data } = $props();

	let stats = $derived(data.stats);
	let isNew = $derived(stats.itemCount === 0);

	const STEPS = [
		{
			title: 'Teile hochladen',
			text: 'Fotografiere deine Kleider. Foto, Name, Kategorie – mehr braucht es nicht.'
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

<!-- Hero -->
<section class="hero fc-card">
	<p class="fc-label mb-2">Dein Fit für heute</p>
	<h1>Was ziehst du heute an, <span class="text-accent">{data.user.nickname}</span>?</h1>

	{#if isNew}
		<p class="lead text-secondary">
			Dein Schrank ist noch leer. Lade dein erstes Teil hoch – in drei Schritten bist du startklar.
		</p>
		<a class="btn btn-primary btn-lg cta" href="/closet/new">
			<i class="bi bi-plus-lg" aria-hidden="true"></i>
			Erstes Teil hinzufügen
		</a>
	{:else}
		<p class="lead text-secondary">
			Lass den Würfel entscheiden – er bevorzugt Teile, die du lange nicht getragen hast.
		</p>
		<div class="d-flex flex-wrap gap-2">
			<a class="btn btn-primary btn-lg cta" href="/builder?shuffle=1">
				<span aria-hidden="true">🎲</span>
				Outfit würfeln
			</a>
			<a class="btn btn-ghost btn-lg" href="/closet/new">
				<i class="bi bi-plus-lg" aria-hidden="true"></i>
				Teil hinzufügen
			</a>
		</div>
	{/if}
</section>

{#if isNew}
	<!-- Leerzustand für neue User: Onboarding in 3 Schritten -->
	<section class="mt-4" aria-labelledby="steps-title">
		<h2 id="steps-title" class="mb-3">So funktioniert's</h2>
		<ol class="steps">
			{#each STEPS as step, index (step.title)}
				<li class="fc-card step">
					<span class="number" aria-hidden="true">{index + 1}</span>
					<h3>{step.title}</h3>
					<p class="text-secondary mb-0">{step.text}</p>
				</li>
			{/each}
		</ol>
	</section>
{:else}
	<!-- Kennzahlen als Kacheln (jede Kachel führt zur passenden Seite) -->
	<section class="mt-4" aria-labelledby="stats-title">
		<h2 id="stats-title" class="visually-hidden">Dein Schrank in Zahlen</h2>
		<div class="tiles">
			<a class="fc-card fc-card-link tile" href="/closet">
				<span class="fc-label">Teile</span>
				<span class="value">{stats.itemCount}</span>
				<span class="more">Zum Schrank <i class="bi bi-arrow-right" aria-hidden="true"></i></span>
			</a>
			<a class="fc-card fc-card-link tile" href="/outfits">
				<span class="fc-label">Outfits</span>
				<span class="value">{stats.outfitCount}</span>
				<span class="more">Ansehen <i class="bi bi-arrow-right" aria-hidden="true"></i></span>
			</a>
			<a class="fc-card fc-card-link tile" href="/closet?sort=forgotten">
				<span class="fc-label">👻 Vergessene Teile</span>
				<span class="value">{stats.forgottenCount}</span>
				<span class="more">Zurückholen <i class="bi bi-arrow-right" aria-hidden="true"></i></span>
			</a>
			<a class="fc-card fc-card-link tile" href="/stats">
				<span class="fc-label">Nutzungsquote</span>
				<span class="value">{stats.usageRate}<small>%</small></span>
				<!-- einfacher Fortschrittsbalken aus CSS -->
				<span class="bar" aria-hidden="true"><span style="width:{stats.usageRate}%"></span></span>
				<span class="more">in den letzten 30 Tagen getragen</span>
			</a>
		</div>
	</section>

	<!-- Vergessene Teile -->
	<section class="mt-5" aria-labelledby="forgotten-title">
		<div class="fc-section-head">
			<h2 id="forgotten-title">Lange nicht getragen</h2>
			{#if data.forgotten.length > 0}
				<a href="/closet?sort=forgotten">Alle ansehen</a>
			{/if}
		</div>

		{#if data.forgotten.length === 0}
			<p class="fc-card all-good">
				<span aria-hidden="true">🙌</span>
				Stark – kein Teil hängt seit über 30 Tagen ungetragen im Schrank.
			</p>
		{:else}
			<div class="fc-grid">
				{#each data.forgotten as item (item._id)}
					<ItemCard {item} />
				{/each}
			</div>
		{/if}
	</section>

	<!-- Community -->
	<section class="mt-5" aria-labelledby="community-title">
		<h2 id="community-title" class="mb-3">Community</h2>
		<div class="community">
			<a class="fc-card fc-card-link promo" href="/feed">
				<span class="emoji" aria-hidden="true">🔥</span>
				<span>
					<strong>Feed</strong>
					<span class="text-secondary d-block">Outfits anderer ansehen und bewerten</span>
				</span>
			</a>
			<a class="fc-card fc-card-link promo pink" href="/battles">
				<span class="emoji" aria-hidden="true">⚡</span>
				<span>
					<strong>Fit-Battles</strong>
					<span class="text-secondary d-block">Zwei Outfits, eine Stimme – wer gewinnt?</span>
				</span>
			</a>
		</div>
	</section>
{/if}

<style>
	.hero {
		padding: clamp(1.5rem, 5vw, 3rem);
		background:
			radial-gradient(70% 90% at 100% 0%, rgba(var(--fc-accent-rgb), 0.16), transparent 60%),
			var(--fc-card);
	}

	.hero h1 {
		font-size: clamp(2rem, 7.5vw, 4rem);
		margin-bottom: 1rem;
		max-width: 16ch;
	}

	.lead {
		max-width: 48ch;
		margin-bottom: 1.5rem;
	}

	.cta {
		box-shadow: 0 10px 30px rgba(var(--fc-accent-rgb), 0.25);
	}

	/* Onboarding */
	.steps {
		display: grid;
		gap: 0.75rem;
		list-style: none;
		margin: 0;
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

	.number {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		margin-bottom: 0.9rem;
		border-radius: 50%;
		background: var(--fc-accent);
		color: #0b0b0f;
		font-family: var(--fc-font-head);
		font-size: 1.2rem;
	}

	/* Kacheln */
	.tiles {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	@media (min-width: 992px) {
		.tiles {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	.tile {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		padding: 1.1rem;
	}

	.value {
		font-family: var(--fc-font-head);
		font-size: clamp(2.2rem, 8vw, 3.2rem);
		line-height: 1;
	}

	.value small {
		font-size: 0.5em;
		margin-left: 0.1em;
		color: var(--fc-muted);
	}

	.more {
		margin-top: auto;
		padding-top: 0.4rem;
		font-size: 0.8rem;
		color: var(--fc-muted);
	}

	.bar {
		display: block;
		height: 6px;
		border-radius: 999px;
		background: rgba(255, 255, 255, 0.1);
		overflow: hidden;
	}

	.bar span {
		display: block;
		height: 100%;
		border-radius: 999px;
		background: var(--fc-accent);
	}

	.all-good {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 1.1rem 1.25rem;
		margin: 0;
	}

	/* Community */
	.community {
		display: grid;
		gap: 0.75rem;
	}

	@media (min-width: 768px) {
		.community {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	.promo {
		display: flex;
		align-items: center;
		gap: 1rem;
		padding: 1.1rem 1.25rem;
	}

	.promo.pink:hover {
		border-color: rgba(var(--fc-pink-rgb), 0.6);
	}

	.emoji {
		font-size: 1.8rem;
	}
</style>
