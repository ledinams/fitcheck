import { defineEnvVars } from '@sveltejs/kit/env';

// Hier wird festgelegt, welche Umgebungsvariablen die App kennt.
// DB_URI ist NICHT "public" – sie kann also nur auf dem Server gelesen werden
// (import { DB_URI } from '$app/env/private').
export const variables = defineEnvVars({
	DB_URI: {
		description: 'Verbindungs-URL zu MongoDB Atlas (inkl. Benutzer und Passwort)'
	}
});
