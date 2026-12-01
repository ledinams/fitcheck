<script>
	// Seite eines Battles. Der eigentliche VS-Screen steckt in der Komponente BattleVs.
	import BattleVs from '#lib/components/BattleVs.svelte';

	let { data, form } = $props();
</script>

<svelte:head>
	<title>{data.battle.outfitA.name} vs. {data.battle.outfitB.name} – FitCheck</title>
</svelte:head>

<!-- Schmale Spalte in der Mitte: Auf grossen Bildschirmen wären zwei Puppen sonst riesig -->
<div class="wrap">
	<div class="fc-topbar">
		<a class="fc-back" href="/battles" aria-label="Zurück zu den Battles">
			<i class="bi bi-chevron-left" aria-hidden="true"></i>
			Battles
		</a>
	</div>

	<h1>Wer trägt's besser?</h1>

	{#if form?.error}
		<p class="fc-alert my-3" role="alert">
			<i class="bi bi-exclamation-circle-fill" aria-hidden="true"></i>
			{form.error}
		</p>
	{/if}

	<BattleVs battle={data.battle} />

	<div class="more">
		<a class="btn btn-ghost" href="/battles">Weitere Battles</a>
		<a class="btn btn-ghost" href="/leaderboard">Rangliste</a>
	</div>
</div>

<style>
	.wrap {
		max-width: 560px;
		margin: 0 auto;
	}

	.more {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.6rem;
		margin-top: 2rem;
	}
</style>
