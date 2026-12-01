<script>
	// Battle starten: 1. eigenes öffentliches Outfit wählen, 2. Gegner wählen (oder Zufall).
	import { enhance } from '$app/forms';
	import EmptyState from '#lib/components/EmptyState.svelte';
	import Mannequin from '#lib/components/Mannequin.svelte';
	import SubmitButton from '#lib/components/SubmitButton.svelte';

	let { data, form } = $props();

	let loading = $state(false);

	// Vorauswahl: nach einem Fehler die letzte Wahl, sonst das Outfit aus der URL, sonst das erste.
	let startA = $derived(
		form?.values?.outfitA ||
			(data.mine.some((outfit) => outfit._id === data.preselected) ? data.preselected : data.mine[0]?._id)
	);
	let startB = $derived(form?.values?.outfitB ?? '');
</script>

<svelte:head>
	<title>Battle starten – FitCheck</title>
</svelte:head>

<div class="fc-topbar">
	<a class="fc-back" href="/battles" aria-label="Zurück zu den Battles">
		<i class="bi bi-chevron-left" aria-hidden="true"></i>
		Battles
	</a>
</div>

<h1>Battle starten</h1>
<p class="fc-sub mb-4">Zwei Outfits, die Community stimmt ab.</p>

{#if data.mine.length === 0}
	<!-- Leerzustand: ohne öffentliches Outfit kein Battle -->
	<EmptyState
		icon="vs"
		title="Du brauchst ein öffentliches Outfit"
		text="Öffne eines deiner Outfits und tippe auf «Öffentlich teilen». Danach kannst du damit ins Battle."
		href="/outfits"
		cta="Zu deinen Outfits"
	/>
{:else if data.opponents.length === 0}
	<EmptyState
		icon="vs"
		title="Noch keine Gegner im Feed"
		text="Sobald andere ihre Outfits öffentlich teilen, kannst du sie herausfordern."
		href="/feed"
		cta="Zum Feed"
	/>
{:else}
	<form
		method="POST"
		action="?/create"
		use:enhance={() => {
			loading = true;
			return async ({ update }) => {
				await update({ reset: false });
				loading = false;
			};
		}}
	>
		<!-- Schritt 1 -->
		<fieldset class="step">
			<legend>
				<span class="number" aria-hidden="true">1</span>
				Dein Outfit
			</legend>
			<div class="choices">
				{#each data.mine as outfit (outfit._id)}
					<!-- Die ganze Karte ist ein <label> um einen Radio-Button: ein Tipp wählt das Outfit -->
					<label class="choice">
						<input type="radio" name="outfitA" value={outfit._id} checked={outfit._id === startA} required />
						<span class="tile fc-image-bg">
							<span class="doll"><Mannequin items={outfit.items} pose={outfit.pose} lazy /></span>
						</span>
						<span class="name">{outfit.name}</span>
					</label>
				{/each}
			</div>
		</fieldset>

		<!-- Schritt 2 -->
		<fieldset class="step">
			<legend>
				<span class="number" aria-hidden="true">2</span>
				Dein Gegner
			</legend>
			<div class="choices">
				{#each data.opponents as outfit (outfit._id)}
					<label class="choice">
						<input type="radio" name="outfitB" value={outfit._id} checked={outfit._id === startB} />
						<span class="tile fc-image-bg">
							<span class="doll"><Mannequin items={outfit.items} pose={outfit.pose} lazy /></span>
						</span>
						<span class="name">{outfit.name}</span>
						<span class="owner">von {outfit.ownerName}</span>
					</label>
				{/each}
			</div>
		</fieldset>

		{#if form?.error}
			<p class="fc-alert mb-3" role="alert">
				<i class="bi bi-exclamation-circle-fill" aria-hidden="true"></i>
				{form.error}
			</p>
		{/if}

		<div class="actions">
			<!-- name="random": Der Server wählt den Gegner zufällig aus -->
			<SubmitButton {loading} class="btn-ghost btn-lg" name="random" value="1">
				<i class="bi bi-dice-5" aria-hidden="true"></i>
				Zufälliger Gegner
			</SubmitButton>
			<SubmitButton {loading} class="btn-primary btn-lg">Battle starten</SubmitButton>
		</div>
		<p class="form-text text-end mt-2">Das Battle endet nach 10 Stimmen oder 48 Stunden.</p>
	</form>
{/if}

<style>
	.step {
		margin-bottom: 2.25rem;
	}

	.step legend {
		float: none;
		display: flex;
		align-items: center;
		gap: 0.6rem;
		margin-bottom: 1rem;
		font-size: 1.25rem;
		font-weight: 700;
		letter-spacing: -0.02em;
	}

	/* Nummer des Schritts im schwarzen Kreis */
	.number {
		display: grid;
		place-items: center;
		width: 30px;
		height: 30px;
		border-radius: 50%;
		background: var(--fc-ink);
		color: #ffffff;
		font-size: 0.9375rem;
		font-weight: 600;
	}

	.choices {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
		gap: 1rem 0.75rem;
	}

	.choice {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		cursor: pointer;
	}

	.tile {
		display: block;
		width: 100%;
		padding: 1rem 0.75rem 0.6rem;
		border: 2px solid transparent;
		border-radius: 20px;
		transition:
			border-color 0.15s ease,
			background 0.15s ease;
	}

	.choice:hover .tile {
		background: var(--fc-card-2);
	}

	/* gewählte Karte: schwarzer Rahmen */
	.choice:has(input:checked) .tile {
		border-color: var(--fc-ink);
	}

	.choice:has(input:focus-visible) .tile {
		outline: 2px solid var(--fc-ink);
		outline-offset: 2px;
	}

	/* Der echte Radio-Button ist unsichtbar, bleibt aber per Tastatur bedienbar */
	.choice input {
		position: absolute;
		opacity: 0;
		pointer-events: none;
	}

	.doll {
		display: block;
		width: 100%;
		max-width: 92px;
		margin: 0 auto;
	}

	.name {
		max-width: 100%;
		margin-top: 0.5rem;
		font-size: 0.9375rem;
		font-weight: 600;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.owner {
		font-size: 0.8125rem;
		color: var(--fc-muted);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: flex-end;
		gap: 0.6rem;
	}

	/* Handy: Buttons untereinander über die ganze Breite, «Battle starten» zuoberst */
	@media (max-width: 575.98px) {
		.actions {
			flex-direction: column-reverse;
		}
	}
</style>
