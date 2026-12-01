<script>
	// Zeigt alle Meldungen aus dem globalen Toast-Store an (siehe toast.svelte.js).
	// Die Komponente wird EINMAL im Layout eingebunden und gilt für die ganze App.
	import { fly } from 'svelte/transition';
	import { toasts, removeToast } from '#lib/toast.svelte.js';

	const ICONS = {
		success: 'bi-check-circle-fill',
		error: 'bi-exclamation-triangle-fill',
		info: 'bi-info-circle-fill'
	};
</script>

<!-- aria-live: Screenreader lesen neue Meldungen automatisch vor -->
<div class="toast-stack" aria-live="polite">
	{#each toasts as toast (toast.id)}
		<div class="fc-toast {toast.type}" role="status" transition:fly={{ y: 24, duration: 250 }}>
			<i class="bi {ICONS[toast.type] ?? ICONS.info}" aria-hidden="true"></i>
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
		bottom: calc(var(--fc-bottom-nav) + 1.25rem + env(safe-area-inset-bottom));
		transform: translateX(-50%);
		z-index: 1080;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		width: min(92vw, 440px);
		pointer-events: none; /* Klicks gehen durch die leere Fläche hindurch */
	}

	@media (min-width: 992px) {
		.toast-stack {
			bottom: 1.5rem;
		}
	}

	.fc-toast {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		padding: 0.8rem 0.6rem 0.8rem 1rem;
		border-radius: 16px;
		border: 1px solid var(--fc-border-strong);
		background: rgba(30, 30, 40, 0.94);
		backdrop-filter: blur(12px);
		box-shadow: 0 16px 40px rgba(0, 0, 0, 0.55);
		font-weight: 600;
		pointer-events: auto;
	}

	.fc-toast .text {
		flex: 1;
	}

	.fc-toast.success > .bi {
		color: var(--fc-accent);
	}

	.fc-toast.error > .bi {
		color: var(--fc-danger);
	}

	.fc-toast.error {
		border-color: rgba(255, 90, 95, 0.5);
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
		color: var(--fc-muted);
	}

	.close:hover {
		color: var(--fc-text);
		background: rgba(255, 255, 255, 0.08);
	}
</style>
