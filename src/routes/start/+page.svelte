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
	<div class="intro">
		<p class="brand">
			<img src={logo} alt="" width="36" height="36" />
			<span>FitCheck</span>
		</p>

		<h1>Wie heisst du?</h1>
		<p class="lead text-secondary">
			Dein digitaler Kleiderschrank: Teile hochladen, Outfit würfeln, vergessene Teile zurückholen.
			Ohne Passwort, in 10 Sekunden startklar.
		</p>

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
					<i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>
					{form.error}
				</p>
			{/if}

			<SubmitButton {loading} class="btn-primary btn-lg w-100 mt-3">
				Los geht's
				<i class="bi bi-arrow-right" aria-hidden="true"></i>
			</SubmitButton>

			<p id="nickname-help" class="form-text mt-3 mb-0">
				Schon ein Profil? Gib einfach wieder denselben Nickname ein.
			</p>
		</form>
	</div>

	<!-- Deko: die leere Puppe (nur auf grossen Bildschirmen) -->
	<div class="stage d-none d-md-block" aria-hidden="true">
		<Mannequin />
	</div>
</div>

<style>
	.start {
		display: grid;
		align-items: center;
		gap: 3rem;
		min-height: calc(100dvh - 8rem);
	}

	@media (min-width: 768px) {
		.start {
			grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
		}
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.7rem;
		margin-bottom: 2rem;
		font-family: var(--fc-font-head);
		font-size: 1.4rem;
		text-transform: uppercase;
	}

	h1 {
		font-size: clamp(2.6rem, 11vw, 5rem);
		margin-bottom: 1rem;
	}

	.lead {
		max-width: 46ch;
	}

	.login {
		max-width: 420px;
		margin-top: 2rem;
	}

	.stage {
		width: 100%;
		max-width: 260px;
		margin: 0 auto;
		padding: 1.5rem;
		border-radius: 32px;
		border: 1px solid var(--fc-border);
		background:
			radial-gradient(circle at 50% 30%, rgba(var(--fc-accent-rgb), 0.16), transparent 65%),
			var(--fc-card);
	}
</style>
