<script>
	// Bestätigungsdialog (z. B. vor dem Löschen).
	// Wir nutzen das HTML-Element <dialog>: showModal() legt es über die Seite,
	// hält den Tastatur-Fokus im Dialog und schliesst mit der Escape-Taste – ohne Extra-Bibliothek.
	//
	// Verwendung:
	//   <ConfirmDialog bind:open={showDelete} title="Teil löschen?" text="...">
	//     <form method="POST" action="?/delete" use:enhance> <button>Ja, löschen</button> </form>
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
			<p class="text-secondary mb-4">{text}</p>
		{/if}
		<div class="actions">
			<button type="button" class="btn btn-ghost" onclick={() => (open = false)}>Abbrechen</button>
			<!-- Hier landet der Bestätigungs-Button der Eltern-Seite -->
			{@render children()}
		</div>
	</div>
</dialog>

<style>
	.fc-dialog {
		width: min(92vw, 420px);
		padding: 0;
		border: 1px solid var(--fc-border-strong);
		border-radius: var(--fc-radius);
		background: var(--fc-card);
		color: var(--fc-text);
		box-shadow: 0 30px 80px rgba(0, 0, 0, 0.7);
	}

	.fc-dialog::backdrop {
		background: rgba(5, 5, 8, 0.72);
		backdrop-filter: blur(4px);
	}

	.inner {
		padding: 1.5rem;
	}

	.title {
		font-size: 1.25rem;
		margin-bottom: 0.75rem;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: flex-end;
		gap: 0.6rem;
	}
</style>
