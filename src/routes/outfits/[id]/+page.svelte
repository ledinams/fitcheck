<script>
	// Outfit-Detail: Outfit gross auf der Puppe, Liste der Teile und die wichtigste
	// Aktion der App – «Heute getragen».
	import { enhance } from '$app/forms';
	import { CATEGORIES } from '#lib/constants.js';
	import { formatDate } from '#lib/dates.js';
	import { isForgotten } from '#lib/outfitLogic.js';
	import ConfirmDialog from '#lib/components/ConfirmDialog.svelte';
	import GhostIcon from '#lib/components/GhostIcon.svelte';
	import Mannequin from '#lib/components/Mannequin.svelte';
	import SubmitButton from '#lib/components/SubmitButton.svelte';

	let { data, form } = $props();

	let outfit = $derived(data.outfit);
	// Nur die Slots, in denen wirklich ein Teil steckt
	let pieces = $derived(
		CATEGORIES.filter((category) => outfit.items[category.id]).map((category) => ({
			category,
			item: outfit.items[category.id]
		}))
	);
	let lastWorn = $derived(outfit.wornDates.at(-1)); // letztes Datum im Array

	let showDelete = $state(false);
	let busy = $state(''); // welche Aktion läuft gerade? ('wear' | 'public' | 'delete' | '')

	// Gemeinsamer enhance-Callback: Lade-Zustand setzen, danach Daten neu laden.
	function withBusy(action) {
		return () => {
			busy = action;
			return async ({ update }) => {
				await update();
				busy = '';
			};
		};
	}
</script>

<svelte:head>
	<title>{outfit.name} – FitCheck</title>
</svelte:head>

<div class="fc-topbar">
	<a class="fc-back" href="/outfits" aria-label="Zurück zu den Outfits">
		<i class="bi bi-chevron-left" aria-hidden="true"></i>
		Outfits
	</a>
	<a class="fc-action" href="/builder?outfit={outfit._id}">Bearbeiten</a>
</div>

<!-- Drei Bereiche: Kopf (Name), Bühne (Puppe) und Rest. Wo sie liegen, bestimmt
     grid-template-areas im CSS: Handy = untereinander, ab Tablet = Puppe links. -->
<div class="layout">
	<div class="head">
		<h1>{outfit.name}</h1>
		<p class="fc-sub">
			{pieces.length}
			{pieces.length === 1 ? 'Teil' : 'Teile'} ·
			{#if lastWorn}
				{outfit.wornDates.length}× getragen, zuletzt am {formatDate(lastWorn)}
			{:else}
				noch nie getragen
			{/if}
		</p>

		<div class="tags">
			{#if outfit.isPublic}
				<span class="fc-badge">
					<i class="bi bi-globe2" aria-hidden="true"></i>
					Öffentlich im Feed
				</span>
				{#if data.rating.count > 0}
					<span class="fc-badge">
						<i class="bi bi-fire flame" aria-hidden="true"></i>
						{data.rating.average.toFixed(1)}
						<span class="text-secondary">({data.rating.count})</span>
					</span>
				{/if}
			{:else}
				<span class="fc-badge">
					<i class="bi bi-lock" aria-hidden="true"></i>
					Privat
				</span>
			{/if}
		</div>
	</div>

	<div class="stage fc-card">
		<div class="doll">
			<Mannequin items={outfit.items} pose={outfit.pose} />
		</div>
	</div>

	<div class="body">
		{#if form?.error}
			<p class="fc-alert mb-3" role="alert">
				<i class="bi bi-exclamation-circle-fill" aria-hidden="true"></i>
				{form.error}
			</p>
		{/if}

		<!-- Hauptaktion: Heute getragen (pro Tag nur einmal möglich) -->
		<form method="POST" action="?/wear" use:enhance={withBusy('wear')}>
			{#if data.wornToday}
				<button type="button" class="btn btn-ghost btn-lg w-100" disabled>
					<i class="bi bi-check-circle-fill" aria-hidden="true"></i>
					Heute schon getragen
				</button>
			{:else}
				<SubmitButton
					loading={busy === 'wear'}
					class="btn-primary btn-lg w-100"
					disabled={busy !== '' || pieces.length === 0}
				>
					<i class="bi bi-check-lg" aria-hidden="true"></i>
					Heute getragen
				</SubmitButton>
			{/if}
		</form>
		<p class="form-text text-center mt-2 mb-0">
			So lernt FitCheck, was du oft trägst – und was der Würfel zurückholen soll.
		</p>

		<!-- Liste der Teile (verlinkt auf die Teil-Detailseite) -->
		<section class="block">
			<h2>Teile in diesem Outfit</h2>
			{#if pieces.length === 0}
				<p class="text-secondary">
					Alle Teile dieses Outfits wurden gelöscht. Bearbeite das Outfit und wähle neue Teile.
				</p>
			{:else}
				<ul class="pieces">
					{#each pieces as { category, item } (category.id)}
						<li>
							<a class="piece" href="/closet/{item._id}">
								<span class="thumb fc-image-bg">
									<img class:photo={!item.transparent} src="/api/images/{item.imageId}" alt="" />
								</span>
								<span class="info">
									<span class="name">
										{item.name}
										{#if isForgotten(item)}
											<span class="ghost" title="Vergessen: lange nicht getragen"><GhostIcon /></span>
										{/if}
									</span>
									<span class="fc-label">{category.label}</span>
								</span>
								<span class="count">{item.wearCount}×</span>
							</a>
						</li>
					{/each}
				</ul>
			{/if}
		</section>

		<!-- Weitere Aktionen -->
		<div class="actions">
			<form method="POST" action="?/togglePublic" use:enhance={withBusy('public')}>
				<SubmitButton loading={busy === 'public'} class="btn-ghost w-100" disabled={busy !== ''}>
					<i class="bi {outfit.isPublic ? 'bi-eye-slash' : 'bi-globe2'}" aria-hidden="true"></i>
					{outfit.isPublic ? 'Privat stellen' : 'Öffentlich teilen'}
				</SubmitButton>
			</form>

			{#if outfit.isPublic}
				<a class="btn btn-ghost" href="/battles/new?outfit={outfit._id}">
					<i class="bi bi-lightning-charge" aria-hidden="true"></i>
					Battle starten
				</a>
			{/if}
		</div>

		<!-- Löschen steht bewusst ganz unten und ist nur ein roter Text -->
		<div class="delete">
			<button type="button" class="btn btn-text-danger" onclick={() => (showDelete = true)}>
				Outfit löschen
			</button>
		</div>
	</div>
</div>

<!-- Bestätigung vor dem Löschen -->
<ConfirmDialog
	bind:open={showDelete}
	title="Outfit löschen?"
	text="«{outfit.name}» wird gelöscht – inklusive Bewertungen und Battles. Deine Teile bleiben im Schrank."
>
	<form
		method="POST"
		action="?/delete"
		use:enhance={() => {
			busy = 'delete';
			return async ({ update }) => {
				await update();
				busy = '';
				showDelete = false;
			};
		}}
	>
		<SubmitButton loading={busy === 'delete'} class="btn-danger">Löschen</SubmitButton>
	</form>
</ConfirmDialog>

<style>
	.layout {
		display: grid;
		gap: 1.25rem;
		grid-template-areas:
			'head'
			'stage'
			'body';
	}

	/* Ab Tablet: Puppe links (bleibt beim Scrollen stehen), Text rechts */
	@media (min-width: 768px) {
		.layout {
			grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
			grid-template-rows: auto 1fr;
			grid-template-areas:
				'stage head'
				'stage body';
			column-gap: 3rem;
		}

		.stage {
			position: sticky;
			top: calc(var(--fc-top-nav) + 1.5rem);
			align-self: start;
		}
	}

	.head {
		grid-area: head;
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin-top: 0.9rem;
	}

	.flame {
		color: var(--fc-accent);
	}

	.stage {
		grid-area: stage;
		padding: 1.25rem 1.5rem;
	}

	/* Auf dem Handy ist die Puppe bewusst etwas kleiner: So bleibt der Button
	   «Heute getragen» ohne Scrollen sichtbar. */
	.doll {
		max-width: 150px;
		margin: 0 auto;
	}

	@media (min-width: 768px) {
		.stage {
			padding: 2rem 1.5rem;
		}

		.doll {
			max-width: 210px;
		}
	}

	.body {
		grid-area: body;
		min-width: 0;
	}

	.block {
		margin-top: 2.25rem;
	}

	.block h2 {
		font-size: 1.25rem;
		margin-bottom: 0.4rem;
	}

	/* Liste der Teile: Zeilen mit Bild, Name und Tragezähler, getrennt durch Haarlinien */
	.pieces {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.pieces li + li {
		border-top: 1px solid var(--fc-border);
	}

	.piece {
		display: flex;
		align-items: center;
		gap: 0.9rem;
		padding: 0.6rem 0;
		color: var(--fc-ink);
		text-decoration: none;
	}

	.piece:hover .name {
		text-decoration: underline;
	}

	.thumb {
		display: block;
		width: 52px;
		height: 52px;
		flex-shrink: 0;
		border-radius: 12px;
		overflow: hidden;
	}

	.thumb img {
		width: 100%;
		height: 100%;
		object-fit: contain;
		padding: 10%;
	}

	.thumb img.photo {
		object-fit: cover;
		padding: 0;
	}

	.info {
		display: flex;
		flex-direction: column;
		flex: 1;
		min-width: 0;
	}

	.name {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		font-weight: 500;
	}

	.ghost {
		display: inline-flex;
		color: var(--fc-accent);
	}

	.count {
		color: var(--fc-muted);
		font-variant-numeric: tabular-nums;
	}

	.actions {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
		gap: 0.6rem;
		margin-top: 1.75rem;
	}

	/* Zwei Buttons nebeneinander auf dem Handy: etwas weniger Innenabstand, kein Zeilenumbruch */
	.actions :global(.btn) {
		--bs-btn-padding-x: 0.75rem;
		font-size: 0.9375rem;
		white-space: nowrap;
	}

	.delete {
		margin-top: 1.25rem;
		text-align: center;
	}
</style>
