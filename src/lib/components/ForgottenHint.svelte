<script>
	// Erklärt «vergessen» und das Gespenst. TP2 fragte im Usability-Test: «Was ist ein Schrankhüter?» (Issue #4).
	// Der gleiche Satz steht auf Home, im Schrank und in der Statistik.
	import { FORGOTTEN_DAYS } from '#lib/constants.js';
	import GhostIcon from '#lib/components/GhostIcon.svelte';
</script>

<p class="forgotten-hint">
	<span class="ghost"><GhostIcon /></span>
	Seit über {FORGOTTEN_DAYS} Tagen nicht getragen. Der Würfel schlägt diese Teile öfter vor.
</p>

<style>
	.forgotten-hint {
		margin: 0 0 1.25rem;
		font-size: 0.9375rem;
		color: var(--fc-muted);
	}

	/* Das Symbol sitzt auf der Textzeile und bricht nicht allein um */
	.ghost {
		display: inline-flex;
		margin-right: 0.15rem;
		font-size: 1.1rem;
		vertical-align: -0.15em;
		color: var(--fc-accent);
	}
</style>
