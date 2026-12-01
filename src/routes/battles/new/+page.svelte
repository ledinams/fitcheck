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

<a class="fc-back" href="/battles">
	<i class="bi bi-arrow-left" aria-hidden="true"></i>
	Zurück zu den Battles
</a>

<p class="fc-label text-pink mb-1">Fit-Battle</p>
<h1 class="mb-4">Battle starten</h1>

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
						<span class="doll"><Mannequin items={outfit.items} pose={outfit.pose} lazy /></span>
						<span class="name">{outfit.name}</span>
					</label>
				{/each}
			</div>
		</fieldset>

		<!-- Schritt 2 -->
		<fieldset class="step">
			<legend>
				<span class="number pink" aria-hidden="true">2</span>
				Dein Gegner
			</legend>
			<div class="choices">
				{#each data.opponents as outfit (outfit._id)}
					<label class="choice pink">
						<input type="radio" name="outfitB" value={outfit._id} checked={outfit._id === startB} />
						<span class="doll"><Mannequin items={outfit.items} pose={outfit.pose} lazy /></span>
						<span class="name">{outfit.name}</span>
						<span class="owner">von {outfit.ownerName}</span>
					</label>
				{/each}
			</div>
		</fieldset>

		{#if form?.error}
			<p class="fc-alert mb-3" role="alert">
				<i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>
				{form.error}
			</p>
		{/if}

		<div class="actions">
			<!-- name="random": Der Server wählt den Gegner zufällig aus -->
			<SubmitButton {loading} class="btn-ghost" name="random" value="1">
				<span aria-hidden="true">🎲</span>
				Zufälliger Gegner
			</SubmitButton>
			<SubmitButton {loading} class="btn-pink btn-lg">
				<i class="bi bi-lightning-charge-fill" aria-hidden="true"></i>
				Battle starten
			</SubmitButton>
		</div>
		<p class="form-text text-end mt-2">Das Battle endet nach 10 Stimmen oder 48 Stunden.</p>
	</form>
{/if}

<style>
	.step {
		margin-bottom: 2rem;
	}

	.step legend {
		float: none;
		display: flex;
		align-items: center;
		gap: 0.7rem;
		margin-bottom: 1rem;
		font-family: var(--fc-font-head);
		font-size: 1.2rem;
		text-transform: uppercase;
	}

	.number {
		display: grid;
		place-items: center;
		width: 36px;
		height: 36px;
		border-radius: 50%;
		background: var(--fc-accent);
		color: #0b0b0f;
		font-size: 1rem;
	}

	.number.pink {
		background: var(--fc-pink);
		color: #ffffff;
	}

	.choices {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
		gap: 0.75rem;
	}

	.choice {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 0.9rem 0.6rem 0.8rem;
		border: 2px solid var(--fc-border);
		border-radius: var(--fc-radius);
		background: var(--fc-card);
		text-align: center;
		cursor: pointer;
		transition:
			border-color 0.15s ease,
			transform 0.15s ease;
	}

	.choice:hover {
		transform: translateY(-3px);
	}

	/* gewählte Karte: farbiger Rahmen (Lime für mich, Pink für den Gegner) */
	.choice:has(input:checked) {
		border-color: var(--fc-accent);
		box-shadow: 0 0 0 4px rgba(var(--fc-accent-rgb), 0.15);
	}

	.choice.pink:has(input:checked) {
		border-color: var(--fc-pink);
		box-shadow: 0 0 0 4px rgba(var(--fc-pink-rgb), 0.18);
	}

	.choice:has(input:focus-visible) {
		outline: 2px solid var(--fc-accent);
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
		max-width: 100px;
	}

	.name {
		max-width: 100%;
		margin-top: 0.4rem;
		font-weight: 700;
		font-size: 0.9rem;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.owner {
		font-size: 0.76rem;
		color: var(--fc-muted);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: flex-end;
		gap: 0.6rem;
	}
</style>
