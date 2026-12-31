<script>
	// Bestätigungsdialog (z. B. vor dem Löschen), gestaltet wie ein Hinweis von iOS:
	// Titel und Text in der Mitte, darunter zwei gleich breite Text-Knöpfe.
	// Wir nutzen das HTML-Element <dialog>: showModal() legt es über die Seite,
	// hält den Tastatur-Fokus im Dialog und schliesst mit der Escape-Taste, ohne Extra-Bibliothek.
	//
	// Verwendung:
	//   <ConfirmDialog bind:open={showDelete} title="Teil löschen?" text="...">
	//     <form method="POST" action="?/delete" use:enhance> <button>Löschen</button> </form>
	//   </ConfirmDialog>

	// $bindable: Die Eltern-Seite kann "open" mit bind:open an ihren eigenen State koppeln.
	let { open = $bindable(false), title, text = '', children } = $props();

	const uid = $props.id(); // eindeutige ID für aria-labelledby
	let dialog = $state();

	// Wenn sich "open" ändert, öffnen oder schliessen wir das echte <dialog>-Element.
	$effect(() => {
		if (!dialog) return;
		if (open && !dialog.open) dialog.showModal();
		if (!open && dialog.open) dialog.close();
	});

	// Klick auf den abgedunkelten Hintergrund schliesst den Dialog.
	function closeOnBackdrop(event) {
		if (event.target === dialog) open = false;
	}
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
	bind:this={dialog}
	class="fc-dialog"
	aria-labelledby="{uid}-title"
	onclose={() => (open = false)}
	onclick={closeOnBackdrop}
>
	<div class="inner">
		<h2 id="{uid}-title" class="title">{title}</h2>
		{#if text}
			<p class="text">{text}</p>
		{/if}
	</div>
	<div class="actions">
		<button type="button" class="btn" onclick={() => (open = false)}>Abbrechen</button>
		<!-- Hier landet der Bestätigungs-Button der Eltern-Seite -->
		{@render children()}
	</div>
</dialog>

<style>
	.fc-dialog {
		width: min(86vw, 340px);
		padding: 0;
		border: 0;
		border-radius: 22px;
		background: var(--fc-surface);
		color: var(--fc-ink);
		box-shadow: var(--fc-shadow);
		text-align: center;
	}

	.fc-dialog::backdrop {
		background: rgba(0, 0, 0, 0.32);
	}

	.inner {
		padding: 1.5rem 1.5rem 1.25rem;
	}

	.title {
		font-size: 1.1875rem;
		margin-bottom: 0.5rem;
	}

	.text {
		margin: 0;
		font-size: 0.9375rem;
		color: var(--fc-muted);
	}

	/* Zwei gleich breite Knöpfe, durch Haarlinien getrennt (wie bei iOS) */
	.actions {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		border-top: 1px solid var(--fc-border);
	}

	/* :global(...), denn der zweite Button kommt aus der Eltern-Seite und liegt in einem <form> */
	.actions :global(form) {
		display: grid;
		border-left: 1px solid var(--fc-border);
	}

	/* Im Dialog sind alle Buttons flache Text-Knöpfe ohne Fläche und Rundung */
	.actions :global(.btn) {
		--bs-btn-border-radius: 0;
		--bs-btn-border-color: transparent;
		--bs-btn-hover-border-color: transparent;
		--bs-btn-active-border-color: transparent;
		--bs-btn-disabled-border-color: transparent;
		--bs-btn-bg: transparent;
		--bs-btn-hover-bg: var(--fc-card);
		--bs-btn-active-bg: var(--fc-card-2);
		--bs-btn-disabled-bg: transparent;
		--bs-btn-color: var(--fc-ink);
		--bs-btn-hover-color: var(--fc-ink);
		--bs-btn-active-color: var(--fc-ink);
		--bs-btn-font-weight: 400;
		min-height: 52px;
		font-size: 1.0625rem;
	}

	/* Die gefährliche Aktion ist rot und fett. So erkennt man sie sofort */
	.actions :global(.btn-danger) {
		--bs-btn-color: var(--fc-danger);
		--bs-btn-hover-color: var(--fc-danger);
		--bs-btn-active-color: var(--fc-danger);
		--bs-btn-disabled-color: var(--fc-danger);
		--bs-btn-font-weight: 600;
	}
</style>
