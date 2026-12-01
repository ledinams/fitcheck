<script>
	// Start-Seite (Onboarding): Nickname eingeben -> Profil wird angelegt oder geöffnet.
	import { enhance } from '$app/forms';
	import logo from '#lib/assets/favicon.svg';
	import Mannequin from '#lib/components/Mannequin.svelte';
	import SubmitButton from '#lib/components/SubmitButton.svelte';

	// form = Antwort der Form Action (z. B. Fehlermeldung + bisherige Eingaben)
	let { form } = $props();

	let loading = $state(false);
</script>

<svelte:head>
	<title>Willkommen – FitCheck</title>
</svelte:head>

<div class="start">
	<!-- Bühne: die leere Puppe auf einer grauen Kachel (reine Dekoration, darum aria-hidden) -->
	<div class="stage fc-card" aria-hidden="true">
		<div class="doll">
			<Mannequin />
		</div>
	</div>

	<div class="intro">
		<p class="brand">
			<img src={logo} alt="" width="36" height="36" />
			<span>FitCheck</span>
		</p>

		<h1>Dein Schrank.<br />Neu entdeckt.</h1>
		<p class="lead">Würfle Outfits aus deinen eigenen Kleidern und hol vergessene Teile zurück.</p>

		<!-- use:enhance schickt das Formular ohne kompletten Seiten-Reload ab.
		     Die Funktion setzt den Lade-Zustand für den Button. -->
		<form
			method="POST"
			action="?/login"
			class="login"
			use:enhance={() => {
				loading = true;
				return async ({ update }) => {
					await update();
					loading = false;
				};
			}}
		>
			<label for="nickname" class="form-label">Dein Nickname</label>
			<input
				id="nickname"
				name="nickname"
				type="text"
				class="form-control form-control-lg"
				class:is-invalid={form?.error}
				placeholder="z. B. Mia"
				minlength="2"
				maxlength="20"
				autocomplete="nickname"
				required
				value={form?.values?.nickname ?? ''}
				aria-describedby="nickname-help"
			/>

			{#if form?.error}
				<p class="fc-alert mt-3 mb-0" role="alert">
					<i class="bi bi-exclamation-circle-fill" aria-hidden="true"></i>
					{form.error}
				</p>
			{/if}

			<SubmitButton {loading} class="btn-primary btn-lg w-100 mt-3">Weiter</SubmitButton>

			<p id="nickname-help" class="form-text text-center mt-3 mb-0">
				Kein Passwort nötig. Schon ein Profil? Gib einfach wieder denselben Nickname ein.
			</p>
		</form>
	</div>
</div>

<style>
	/* Handy: Bühne oben, Text und Formular darunter */
	.start {
		display: grid;
		gap: 1.75rem;
	}

	/* Ab Tablet: zwei Spalten – links der Text, rechts die Bühne */
	@media (min-width: 768px) {
		.start {
			grid-template-columns: minmax(0, 1fr) minmax(0, 0.85fr);
			align-items: center;
			gap: 3.5rem;
			min-height: calc(100dvh - 9rem);
		}

		.stage {
			order: 2; /* steht im HTML zuerst, soll hier aber rechts erscheinen */
		}
	}

	.stage {
		display: grid;
		place-items: center;
		padding: 1.75rem;
	}

	.doll {
		width: 118px;
	}

	@media (min-width: 768px) {
		.stage {
			padding: 3rem;
		}

		.doll {
			width: min(100%, 210px);
		}
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.65rem;
		margin-bottom: 1.25rem;
		font-size: 1.1875rem;
		font-weight: 600;
		letter-spacing: -0.02em;
	}

	h1 {
		font-size: clamp(2.25rem, 9vw, 3.75rem);
		line-height: 1.05;
		margin-bottom: 0.75rem;
	}

	.lead {
		max-width: 34ch;
		margin-bottom: 0;
		font-size: 1.125rem;
		color: var(--fc-muted);
	}

	.login {
		max-width: 420px;
		margin-top: 1.75rem;
	}
</style>
