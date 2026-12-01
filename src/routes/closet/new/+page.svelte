<script>
	// Teil hinzufügen. Das eigentliche Formular steckt in der Komponente ItemForm,
	// weil «Bearbeiten» genau dieselben Felder braucht.
	import ItemForm from '#lib/components/ItemForm.svelte';

	let { data, form } = $props();

	// Nach «Speichern & nächstes Teil» soll das Formular wieder leer sein.
	// {#key formVersion} baut die Komponente neu auf, sobald sich die Zahl ändert.
	let formVersion = $state(0);
</script>

<svelte:head>
	<title>Teil hinzufügen – FitCheck</title>
</svelte:head>

<a class="fc-back" href="/closet">
	<i class="bi bi-arrow-left" aria-hidden="true"></i>
	Zurück zum Schrank
</a>

<h1 class="mb-2">Teil hinzufügen</h1>
<p class="text-secondary mb-4">Foto, Name, Kategorie – fertig. Alles andere ist freiwillig.</p>

{#key formVersion}
	<ItemForm
		action="?/create"
		values={form?.values ?? { category: data.category }}
		error={form?.error ?? ''}
		submitLabel="Teil speichern"
		allowMore
		onsaved={() => formVersion++}
	/>
{/key}
