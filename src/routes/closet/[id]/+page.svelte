<script>
	// Detailseite eines Teils: grosses Bild, Infos, Tragehistorie, Bearbeiten und Löschen.
	import { enhance } from '$app/forms';
	import { getCategory } from '#lib/constants.js';
	import { daysSince, formatDate, wornLabel } from '#lib/dates.js';
	import { isForgotten } from '#lib/outfitLogic.js';
	import ConfirmDialog from '#lib/components/ConfirmDialog.svelte';
	import GhostIcon from '#lib/components/GhostIcon.svelte';
	import SubmitButton from '#lib/components/SubmitButton.svelte';

	let { data, form } = $props();

	// $derived: Abkürzungen, die sich automatisch aktualisieren, wenn neue Daten kommen
	let item = $derived(data.item);
	let category = $derived(getCategory(item.category));
	// Tragehistorie: neueste zuerst, höchstens 10 Einträge
	let history = $derived([...(item.wornDates ?? [])].reverse().slice(0, 10));
	// Tage seit dem letzten Tragen (null = noch nie getragen)
	let idleDays = $derived(daysSince(item.lastWornAt));

	let showDelete = $state(false); // Dialog offen?
	let deleting = $state(false);
</script>

<svelte:head>
	<title>{item.name} – FitCheck</title>
</svelte:head>

<div class="fc-topbar">
	<a class="fc-back" href="/closet" aria-label="Zurück zum Schrank">
		<i class="bi bi-chevron-left" aria-hidden="true"></i>
		Schrank
	</a>
	<a class="fc-action" href="/closet/{item._id}/edit">Bearbeiten</a>
</div>

{#if form?.error}
	<p class="fc-alert mb-3" role="alert">
		<i class="bi bi-exclamation-circle-fill" aria-hidden="true"></i>
		{form.error}
	</p>
{/if}

<!-- Drei Bereiche: Bild, Kopf (Name) und Rest. Wo sie liegen, bestimmt grid-template-areas im CSS:
     Handy = untereinander, ab Tablet = Bild links, Kopf und Rest rechts. -->
<div class="layout">
	<div class="image fc-image-bg">
		<img class:photo={!item.transparent} src="/api/images/{item.imageId}" alt={item.name} />
	</div>

	<div class="head">
		<h1>{item.name}</h1>
		<p class="fc-sub">
			{category?.label}{#if item.colorName}&nbsp;· {item.colorName}{/if}
		</p>

		<div class="tags">
			{#if isForgotten(item)}
				<span class="fc-badge fc-badge-accent">
					<GhostIcon />
					Vergessen
				</span>
			{/if}
			{#each item.occasions ?? [] as occasion (occasion)}
				<span class="fc-badge">{occasion}</span>
			{/each}
			{#each item.seasons ?? [] as season (season)}
				<span class="fc-badge">{season}</span>
			{/each}
		</div>
	</div>

	<div class="body">
		<!-- Kennzahlen. Im HTML steht zuerst die Bezeichnung (dt), dann der Wert (dd) –
		     das CSS dreht die Reihenfolge um, damit die Zahl oben steht. -->
		<dl class="facts">
			<div>
				<dt class="fc-label">getragen</dt>
				<dd class="fc-number">{item.wearCount}×</dd>
			</div>
			<div>
				<dt class="fc-label">seit zuletzt</dt>
				<dd class="fc-number">
					{idleDays === null ? 'nie' : `${idleDays} ${idleDays === 1 ? 'Tag' : 'Tage'}`}
				</dd>
			</div>
			<div>
				<dt class="fc-label">in Outfits</dt>
				<dd class="fc-number">{data.outfits.length}</dd>
			</div>
		</dl>

		<!-- Hauptaktion: Der Würfel baut ein Outfit um genau dieses Teil herum -->
		<a class="btn btn-primary btn-lg w-100" href="/builder?item={item._id}">
			<i class="bi bi-dice-5" aria-hidden="true"></i>
			Mit diesem Teil würfeln
		</a>

		<section class="block">
			<h2>Tragehistorie</h2>
			{#if history.length === 0}
				<p class="text-secondary mb-0">
					Noch nie getragen. Nimm das Teil in ein Outfit und tippe dort auf «Heute getragen».
				</p>
			{:else}
				<p class="text-secondary">{wornLabel(item.lastWornAt)} · insgesamt {item.wearCount}×</p>
				<ul class="fc-card list">
					{#each history as date, index (index)}
						<li>
							<i class="bi bi-check-lg" aria-hidden="true"></i>
							{formatDate(date)}
						</li>
					{/each}
				</ul>
			{/if}
			<p class="form-text mt-2 mb-0">Im Schrank seit {formatDate(item.createdAt)}.</p>
		</section>

		<section class="block">
			<h2>In diesen Outfits</h2>
			{#if data.outfits.length === 0}
				<p class="text-secondary mb-0">Dieses Teil ist noch in keinem Outfit.</p>
			{:else}
				<ul class="fc-card list">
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

		<!-- Löschen steht bewusst ganz unten und ist nur ein roter Text -->
		<div class="delete">
			<button type="button" class="btn btn-text-danger" onclick={() => (showDelete = true)}>
				Teil löschen
			</button>
		</div>
	</div>
</div>

<!-- Bestätigung vor dem Löschen -->
<ConfirmDialog
	bind:open={showDelete}
	title="Teil löschen?"
	text="«{item.name}» wird aus deinem Schrank und aus allen Outfits entfernt. Das kann nicht rückgängig gemacht werden."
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
		<SubmitButton loading={deleting} class="btn-danger">Löschen</SubmitButton>
	</form>
</ConfirmDialog>

<style>
	.layout {
		display: grid;
		gap: 1.25rem;
		grid-template-areas:
			'image'
			'head'
			'body';
	}

	/* Ab Tablet: Bild links (bleibt beim Scrollen stehen), Text rechts */
	@media (min-width: 768px) {
		.layout {
			grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
			grid-template-rows: auto 1fr;
			grid-template-areas:
				'image head'
				'image body';
			column-gap: 3rem;
		}

		.image {
			position: sticky;
			top: calc(var(--fc-top-nav) + 1.5rem);
			align-self: start;
		}
	}

	.image {
		grid-area: image;
		aspect-ratio: 1 / 1;
		border-radius: var(--fc-radius);
		overflow: hidden;
	}

	.image img {
		width: 100%;
		height: 100%;
		object-fit: contain;
		padding: 12%;
	}

	.image img.photo {
		object-fit: cover;
		padding: 0;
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

	.body {
		grid-area: body;
		min-width: 0;
	}

	/* Zahlenreihe: drei Felder, oben und unten eine Haarlinie, dazwischen Trennstriche */
	.facts {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		margin: 0 0 1.25rem;
		padding: 0.9rem 0;
		border-top: 1px solid var(--fc-border);
		border-bottom: 1px solid var(--fc-border);
		text-align: center;
	}

	.facts div {
		display: flex;
		flex-direction: column-reverse; /* Zahl (dd) oben, Bezeichnung (dt) unten */
		gap: 0.3rem;
	}

	.facts div + div {
		border-left: 1px solid var(--fc-border);
	}

	.facts dd {
		margin: 0;
		font-size: 1.375rem;
	}

	.block {
		margin-top: 2.25rem;
	}

	.block h2 {
		font-size: 1.25rem;
		margin-bottom: 0.6rem;
	}

	/* Liste wie in den iOS-Einstellungen: graue Karte, Zeilen durch Haarlinien getrennt */
	.list {
		list-style: none;
		margin: 0;
		padding: 0 1rem;
	}

	.list li {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		min-height: 48px;
	}

	.list li + li {
		border-top: 1px solid var(--fc-border);
	}

	.list a {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex: 1;
		min-height: 48px;
		color: var(--fc-ink);
		text-decoration: none;
	}

	.list a .bi {
		color: var(--fc-faint);
	}

	.delete {
		margin-top: 2rem;
		text-align: center;
	}
</style>
