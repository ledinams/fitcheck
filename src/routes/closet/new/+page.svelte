<script>
	// Teil hinzufügen. Das eigentliche Formular steckt in der Komponente ItemForm,
	// weil «Bearbeiten» genau dieselben Felder braucht.
	import AddItemTabs from '#lib/components/AddItemTabs.svelte';
	import ItemForm from '#lib/components/ItemForm.svelte';

	let { data, form } = $props();

	// Nach «Speichern & nächstes Teil» soll das Formular wieder leer sein.
	// {#key formVersion} baut die Komponente neu auf, sobald sich die Zahl ändert.
	let formVersion = $state(0);

	function startNextItem() {
		formVersion++;
		window.scrollTo({ top: 0, behavior: 'smooth' }); // oben geht es mit dem nächsten Foto weiter
	}
</script>

<svelte:head>
	<title>Teil hinzufügen · FitCheck</title>
</svelte:head>

<div class="fc-topbar">
	<a class="fc-back" href="/closet" aria-label="Zurück zum Schrank">
		<i class="bi bi-chevron-left" aria-hidden="true"></i>
		Schrank
	</a>
</div>

<h1>Neues Teil</h1>
<p class="fc-sub">Foto, Name, Kategorie, fertig. Alles andere ist freiwillig.</p>
<AddItemTabs />

{#key formVersion}
	<ItemForm
		action="?/create"
		values={form?.values ?? { category: data.category }}
		error={form?.error ?? ''}
		submitLabel="Teil speichern"
		allowMore
		onsaved={startNextItem}
	/>
{/key}
