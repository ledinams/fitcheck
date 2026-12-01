<script>
	// Teil bearbeiten: gleiches Formular wie beim Hinzufügen, aber vorausgefüllt.
	import ItemForm from '#lib/components/ItemForm.svelte';

	let { data, form } = $props();
</script>

<svelte:head>
	<title>{data.item.name} bearbeiten – FitCheck</title>
</svelte:head>

<div class="fc-topbar">
	<a class="fc-back" href="/closet/{data.item._id}" aria-label="Zurück zum Teil {data.item.name}">
		<i class="bi bi-chevron-left" aria-hidden="true"></i>
		{data.item.name}
	</a>
</div>

<h1 class="mb-4">Teil bearbeiten</h1>

<!-- Nach einem Fehler zeigt das Formular die letzten Eingaben (form.values), sonst die gespeicherten Daten -->
<ItemForm
	action="?/update"
	values={form?.values ?? data.item}
	error={form?.error ?? ''}
	currentImageUrl="/api/images/{data.item.imageId}"
	submitLabel="Änderungen speichern"
	cancelHref="/closet/{data.item._id}"
/>
