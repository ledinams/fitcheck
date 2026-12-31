<script>
	// Zeigt alle Meldungen aus dem globalen Toast-Store an (siehe toast.svelte.js).
	// Die Komponente wird EINMAL im Layout eingebunden und gilt für die ganze App.
	import { fly } from 'svelte/transition';
	import { toasts, removeToast } from '#lib/toast.svelte.js';

	const ICONS = {
		success: 'bi-check-lg',
		error: 'bi-exclamation-lg',
		info: 'bi-info-lg'
	};
</script>

<!-- aria-live: Screenreader lesen neue Meldungen automatisch vor -->
<div class="toast-stack" aria-live="polite">
	{#each toasts as toast (toast.id)}
		<div class="fc-toast {toast.type}" role="status" transition:fly={{ y: 24, duration: 250 }}>
			<!-- farbiger Kreis mit Symbol: Orange = Erfolg, Rot = Fehler, Grau = Hinweis -->
			<span class="badge-icon" aria-hidden="true">
				<i class="bi {ICONS[toast.type] ?? ICONS.info}"></i>
			</span>
			<span class="text">{toast.text}</span>
			<button
				type="button"
				class="close"
				aria-label="Meldung schliessen"
				onclick={() => removeToast(toast.id)}
			>
				<i class="bi bi-x-lg" aria-hidden="true"></i>
			</button>
		</div>
	{/each}
</div>

<style>
	.toast-stack {
		position: fixed;
		left: 50%;
		/* auf dem Handy über der Bottom-Navigation */
		bottom: calc(var(--fc-bottom-nav) + var(--fc-badge) + 1rem + env(safe-area-inset-bottom));
		transform: translateX(-50%);
		z-index: 1080;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		width: min(calc(100vw - 2.5rem), 440px);
		pointer-events: none; /* Klicks gehen durch die leere Fläche hindurch */
	}

	@media (min-width: 992px) {
		.toast-stack {
			bottom: 1.5rem;
		}
	}

	/* Dunkle Karte mit weisser Schrift: Sie fällt auf der hellen Seite sofort auf */
	.fc-toast {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		padding: 0.7rem 0.4rem 0.7rem 0.9rem;
		border-radius: 18px;
		background: #1c1c1e;
		color: #ffffff;
		box-shadow: var(--fc-shadow);
		font-size: 0.9375rem;
		font-weight: 500;
		line-height: 1.35;
		pointer-events: auto;
	}

	.fc-toast .text {
		flex: 1;
	}

	.badge-icon {
		display: grid;
		place-items: center;
		width: 30px;
		height: 30px;
		flex-shrink: 0;
		border-radius: 50%;
		background: #48484a;
		color: #ffffff;
		font-size: 1.05rem;
	}

	.fc-toast.success .badge-icon {
		background: var(--fc-accent);
	}

	.fc-toast.error .badge-icon {
		background: var(--fc-danger);
	}

	.close {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		flex-shrink: 0;
		border: 0;
		border-radius: 50%;
		background: transparent;
		color: #aeaeb2;
	}

	.close:hover {
		color: #ffffff;
		background: rgba(255, 255, 255, 0.1);
	}

	.close:focus-visible {
		outline-color: #ffffff;
	}
</style>
