<script>
	// Detailseite eines Teils: grosses Bild, Infos, Tragehistorie, Bearbeiten und Löschen.
	import { enhance } from '$app/forms';
	import { getCategory } from '#lib/constants.js';
	import { daysSince, formatDate, wornLabel } from '#lib/dates.js';
	import { isForgotten } from '#lib/outfitLogic.js';
	import ConfirmDialog from '#lib/components/ConfirmDialog.svelte';
	import SubmitButton from '#lib/components/SubmitButton.svelte';

	let { data, form } = $props();

	// $derived: Abkürzungen, die sich automatisch aktualisieren, wenn neue Daten kommen
	let item = $derived(data.item);
	let category = $derived(getCategory(item.category));
	// Tragehistorie: neueste zuerst, höchstens 10 Einträge
	let history = $derived([...(item.wornDates ?? [])].reverse().slice(0, 10));

	let showDelete = $state(false); // Dialog offen?
	let deleting = $state(false);
</script>

<svelte:head>
	<title>{item.name} – FitCheck</title>
</svelte:head>

<a class="fc-back" href="/closet">
	<i class="bi bi-arrow-left" aria-hidden="true"></i>
	Zurück zum Schrank
</a>

{#if form?.error}
	<p class="fc-alert mb-3" role="alert">
		<i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>
		{form.error}
	</p>
{/if}

<div class="row g-4 mt-0">
	<div class="col-md-5">
		<div class="image fc-card fc-image-bg">
			<img class:photo={!item.transparent} src="/api/images/{item.imageId}" alt={item.name} />
		</div>
	</div>

	<div class="col-md-7">
		<p class="fc-label mb-2">
			<span aria-hidden="true">{category?.emoji}</span>
			{category?.label}
		</p>
		<h1 class="mb-3">{item.name}</h1>

		<div class="d-flex flex-wrap gap-2 mb-4">
			{#if isForgotten(item)}
				<span class="fc-badge fc-badge-accent">👻 Vergessen – hol es zurück!</span>
			{/if}
			<span class="fc-badge">
				<span class="dot" style="background:{item.color}" aria-hidden="true"></span>
				{item.colorName || 'Farbe'}
			</span>
			{#each item.occasions ?? [] as occasion (occasion)}
				<span class="fc-badge">{occasion}</span>
			{/each}
			{#each item.seasons ?? [] as season (season)}
				<span class="fc-badge">{season}</span>
			{/each}
		</div>

		<!-- Kennzahlen -->
		<dl class="facts">
			<div class="fc-card fact">
				<dt class="fc-label">Getragen</dt>
				<dd>{item.wearCount}×</dd>
			</div>
			<div class="fc-card fact">
				<dt class="fc-label">Zuletzt</dt>
				<dd>{item.lastWornAt ? `vor ${daysSince(item.lastWornAt)} T.` : 'nie'}</dd>
			</div>
			<div class="fc-card fact">
				<dt class="fc-label">Im Schrank seit</dt>
				<dd>{formatDate(item.createdAt)}</dd>
			</div>
		</dl>

		<div class="d-flex flex-wrap gap-2 mb-4">
			<a class="btn btn-primary" href="/closet/{item._id}/edit">
				<i class="bi bi-pencil" aria-hidden="true"></i>
				Bearbeiten
			</a>
			<button type="button" class="btn btn-outline-danger" onclick={() => (showDelete = true)}>
				<i class="bi bi-trash" aria-hidden="true"></i>
				Löschen
			</button>
		</div>

		<section class="fc-card block">
			<h2>Tragehistorie</h2>
			{#if history.length === 0}
				<p class="text-secondary mb-0">
					Noch nie getragen. Nimm das Teil in ein Outfit und tippe dort auf «Heute getragen».
				</p>
			{:else}
				<p class="text-secondary">{wornLabel(item.lastWornAt)} · insgesamt {item.wearCount}×</p>
				<ul class="history">
					{#each history as date, index (index)}
						<li>
							<i class="bi bi-check2-circle text-accent" aria-hidden="true"></i>
							{formatDate(date)}
						</li>
					{/each}
				</ul>
			{/if}
		</section>

		<section class="fc-card block">
			<h2>In diesen Outfits</h2>
			{#if data.outfits.length === 0}
				<p class="text-secondary">Dieses Teil ist noch in keinem Outfit.</p>
				<a class="btn btn-ghost" href="/builder">
					<span aria-hidden="true">🎲</span>
					Outfit würfeln
				</a>
			{:else}
				<ul class="outfit-links">
					{#each data.outfits as outfit (outfit._id)}
						<li>
							<a href="/outfits/{outfit._id}">
								{outfit.name}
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
	title="Teil wirklich löschen?"
	text="«{item.name}» wird endgültig gelöscht und aus allen Outfits entfernt. Das kann nicht rückgängig gemacht werden."
>
	<form
		method="POST"
		action="?/delete"
		use:enhance={() => {
			deleting = true;
			return async ({ update }) => {
				await update();
				deleting = false;
				showDelete = false;
			};
		}}
	>
		<SubmitButton loading={deleting} class="btn-danger">
			<i class="bi bi-trash" aria-hidden="true"></i>
			Ja, löschen
		</SubmitButton>
	</form>
</ConfirmDialog>

<style>
	.image {
		aspect-ratio: 1 / 1;
		overflow: hidden;
	}

	.image img {
		width: 100%;
		height: 100%;
		object-fit: contain;
		padding: 8%;
	}

	.image img.photo {
		object-fit: cover;
		padding: 0;
	}

	.dot {
		width: 11px;
		height: 11px;
		border-radius: 50%;
		border: 1px solid rgba(255, 255, 255, 0.35);
	}

	.facts {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.6rem;
		margin-bottom: 1.5rem;
	}

	.fact {
		padding: 0.8rem 0.9rem;
	}

	.fact dd {
		margin: 0.3rem 0 0;
		font-family: var(--fc-font-head);
		font-size: clamp(1rem, 4vw, 1.4rem);
	}

	.block {
		padding: 1.25rem;
		margin-bottom: 1rem;
	}

	.block h2 {
		font-size: 1.05rem;
		margin-bottom: 0.75rem;
	}

	.history,
	.outfit-links {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.history li {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		padding: 0.35rem 0;
	}

	.outfit-links a {
		display: flex;
		align-items: center;
		justify-content: space-between;
		min-height: 44px;
		padding: 0 0.25rem;
		border-bottom: 1px solid var(--fc-border);
		color: var(--fc-text);
		font-weight: 600;
		text-decoration: none;
	}

	.outfit-links li:last-child a {
		border-bottom: 0;
	}

	.outfit-links a:hover {
		color: var(--fc-accent);
	}
</style>
