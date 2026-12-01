<script>
	// Seite eines Battles. Der eigentliche VS-Screen steckt in der Komponente BattleVs.
	import BattleVs from '#lib/components/BattleVs.svelte';

	let { data, form } = $props();
</script>

<svelte:head>
	<title>{data.battle.outfitA.name} vs. {data.battle.outfitB.name} – FitCheck</title>
</svelte:head>

<a class="fc-back" href="/battles">
	<i class="bi bi-arrow-left" aria-hidden="true"></i>
	Zurück zu den Battles
</a>

<p class="fc-label text-pink mb-1">Fit-Battle</p>
<h1 class="mb-4">Wer trägt's härter?</h1>

{#if form?.error}
	<p class="fc-alert mb-3" role="alert">
		<i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>
		{form.error}
	</p>
{/if}

<div class="wrap">
	<BattleVs battle={data.battle} />
</div>

<div class="d-flex flex-wrap justify-content-center gap-2 mt-4">
	<a class="btn btn-ghost" href="/battles">Weitere Battles</a>
	<a class="btn btn-ghost" href="/leaderboard">
		<i class="bi bi-trophy" aria-hidden="true"></i>
		Rangliste
	</a>
</div>

<style>
	.wrap {
		max-width: 720px;
		margin: 0 auto;
	}
</style>
