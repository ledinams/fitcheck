<script>
	// Outfit-Detail: Outfit gross auf der Puppe, Liste der Teile und die wichtigste
	// Aktion der App – «Heute getragen».
	import { enhance } from '$app/forms';
	import { CATEGORIES } from '#lib/constants.js';
	import { formatDate, wornLabel } from '#lib/dates.js';
	import ConfirmDialog from '#lib/components/ConfirmDialog.svelte';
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

<a class="fc-back" href="/outfits">
	<i class="bi bi-arrow-left" aria-hidden="true"></i>
	Zurück zu den Outfits
</a>

<div class="row g-4 mt-0">
	<div class="col-md-5">
		<div class="stage fc-card">
			<div class="doll">
				<Mannequin items={outfit.items} pose={outfit.pose} />
			</div>
		</div>
	</div>

	<div class="col-md-7">
		<div class="d-flex flex-wrap gap-2 mb-2">
			{#if outfit.isPublic}
				<span class="fc-badge fc-badge-accent">
					<i class="bi bi-globe2" aria-hidden="true"></i>
					Öffentlich im Feed
				</span>
				{#if data.rating.count > 0}
					<span class="fc-badge">
						🔥 {data.rating.average.toFixed(1)} ({data.rating.count})
					</span>
				{/if}
			{:else}
				<span class="fc-badge">
					<i class="bi bi-lock" aria-hidden="true"></i>
					Privat
				</span>
			{/if}
		</div>

		<h1 class="mb-2">{outfit.name}</h1>
		<p class="text-secondary mb-4">
			{#if lastWorn}
				{outfit.wornDates.length}× getragen · zuletzt am {formatDate(lastWorn)}
			{:else}
				Noch nie getragen
			{/if}
		</p>

		{#if form?.error}
			<p class="fc-alert mb-3" role="alert">
				<i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>
				{form.error}
			</p>
		{/if}

		<!-- Hauptaktion: Heute getragen (pro Tag nur einmal möglich) -->
		<form method="POST" action="?/wear" use:enhance={withBusy('wear')}>
			{#if data.wornToday}
				<button type="button" class="btn btn-ghost btn-lg w-100 worn" disabled>
					<i class="bi bi-check-circle-fill text-accent" aria-hidden="true"></i>
					Heute schon getragen
				</button>
			{:else}
				<SubmitButton loading={busy === 'wear'} class="btn-primary btn-lg w-100" disabled={busy !== '' || pieces.length === 0}>
					<span aria-hidden="true">✅</span>
					Heute getragen
				</SubmitButton>
			{/if}
		</form>
		<p class="form-text mt-2 mb-4">
			So lernt FitCheck, was du oft trägst – und was der Würfel zurückholen soll.
		</p>

		<!-- Weitere Aktionen -->
		<div class="actions">
			<a class="btn btn-ghost" href="/builder?outfit={outfit._id}">
				<i class="bi bi-pencil" aria-hidden="true"></i>
				Bearbeiten
			</a>

			<form method="POST" action="?/togglePublic" use:enhance={withBusy('public')}>
				<SubmitButton loading={busy === 'public'} class="btn-ghost w-100" disabled={busy !== ''}>
					<i class="bi {outfit.isPublic ? 'bi-eye-slash' : 'bi-globe2'}" aria-hidden="true"></i>
					{outfit.isPublic ? 'Privat stellen' : 'Öffentlich teilen'}
				</SubmitButton>
			</form>

			{#if outfit.isPublic}
				<a class="btn btn-pink" href="/battles/new?outfit={outfit._id}">
					<i class="bi bi-lightning-charge-fill" aria-hidden="true"></i>
					Battle starten
				</a>
			{/if}

			<button type="button" class="btn btn-outline-danger" onclick={() => (showDelete = true)}>
				<i class="bi bi-trash" aria-hidden="true"></i>
				Löschen
			</button>
		</div>

		<!-- Liste der Teile (verlinkt auf die Teil-Detailseite) -->
		<section class="mt-4">
			<h2 class="mb-3">Teile in diesem Outfit</h2>
			{#if pieces.length === 0}
				<p class="text-secondary">
					Alle Teile dieses Outfits wurden gelöscht. Bearbeite das Outfit und wähle neue Teile.
				</p>
			{:else}
				<ul class="pieces">
					{#each pieces as { category, item } (category.id)}
						<li>
							<a class="fc-card fc-card-link piece" href="/closet/{item._id}">
								<span class="thumb fc-image-bg">
									<img class:photo={!item.transparent} src="/api/images/{item.imageId}" alt="" />
								</span>
								<span class="info">
									<span class="fc-label">{category.label}</span>
									<span class="name">{item.name}</span>
									<span class="meta">{wornLabel(item.lastWornAt)} · {item.wearCount}×</span>
								</span>
								<i class="bi bi-chevron-right" aria-hidden="true"></i>
							</a>
						</li>
					{/each}
				</ul>
			{/if}
		</section>
	</div>
</div>

<!-- Bestätigung vor dem Löschen -->
<ConfirmDialog
	bind:open={showDelete}
	title="Outfit wirklich löschen?"
	text="«{outfit.name}» wird endgültig gelöscht – inklusive Bewertungen und Battles. Deine Teile bleiben im Schrank."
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
		<SubmitButton loading={busy === 'delete'} class="btn-danger">
			<i class="bi bi-trash" aria-hidden="true"></i>
			Ja, löschen
		</SubmitButton>
	</form>
</ConfirmDialog>

<style>
	.stage {
		padding: 1.5rem;
		background:
			radial-gradient(circle at 50% 32%, rgba(var(--fc-accent-rgb), 0.15), transparent 62%),
			var(--fc-card);
	}

	.doll {
		max-width: 260px;
		margin: 0 auto;
	}

	.worn {
		opacity: 1;
	}

	.actions {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.6rem;
	}

	.pieces {
		display: grid;
		gap: 0.6rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.piece {
		display: flex;
		align-items: center;
		gap: 0.9rem;
		padding: 0.6rem 0.9rem 0.6rem 0.6rem;
	}

	.piece:hover {
		transform: translateY(-2px);
	}

	.thumb {
		display: block;
		width: 64px;
		height: 64px;
		flex-shrink: 0;
		border-radius: 12px;
		overflow: hidden;
	}

	.thumb img {
		width: 100%;
		height: 100%;
		object-fit: contain;
		padding: 8%;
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
		font-weight: 700;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.meta {
		font-size: 0.8rem;
		color: var(--fc-muted);
	}
</style>
