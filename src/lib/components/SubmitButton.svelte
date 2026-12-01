<script>
	// Absende-Button mit Lade-Zustand: Während das Formular gesendet wird, zeigt er
	// einen Spinner und ist gesperrt (verhindert Doppelklicks = doppelte Einträge).
	//
	// "class: className" – class ist in JavaScript ein reserviertes Wort, darum wird umbenannt.
	// "...rest" reicht alle weiteren Attribute (name, value, formaction ...) an den Button durch.
	let { loading = false, class: className = 'btn-primary', children, ...rest } = $props();
</script>

<button type="submit" class="btn {className}" disabled={loading} aria-busy={loading} {...rest}>
	{#if loading}
		<span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
	{/if}
	{@render children()}
</button>
