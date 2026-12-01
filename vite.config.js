import adapter from '@sveltejs/adapter-netlify';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// Gleiches Setup wie in Übung 7: In SvelteKit 3 steht die ganze Konfiguration
// hier im sveltekit()-Plugin (es gibt keine svelte.config.js mehr).
export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Runes ($state, $derived, $props, $effect) für alle eigenen Dateien einschalten.
				// Pakete in node_modules entscheiden selbst (undefined = automatisch).
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// Deployment auf Netlify (siehe Tutorial "Deployment mit SvelteKit und Netlify")
			adapter: adapter({
				edge: false, // normale Netlify Functions (Node.js) – nötig für den MongoDB-Treiber
				split: false, // eine einzige Function für die ganze App
				publish: 'build' // Ausgabeordner, den Netlify veröffentlicht
			})
		})
	]
});
