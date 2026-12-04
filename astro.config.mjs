import { defineConfig } from 'astro/config';

// BASE_PATH est défini par la CI du repo de test (/maddifanjalo/) ;
// en prod (org dédiée + domaine custom), aucun prefix n'est nécessaire.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
});
