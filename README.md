# Maddifanjalo — site vitrine

Site statique **Astro** déployé sur GitHub Pages, contenu éditable via **Pages CMS**.

## Architecture (pattern test/prod de Julien)

| | Repo | URL |
|---|---|---|
| Test | `julienrott/maddifanjalo` (public) | https://julienrott.github.io/maddifanjalo/ |
| Prod | org `maddifanjalo` (à créer, fork du test) | https://maddifanjalo.fr (CNAME) |

- **CI** : `.github/workflows/deploy.yml` — build Astro à chaque push sur `main`, déploy Pages.
  Le `BASE_PATH` (`/maddifanjalo/`) n'est appliqué que sur le repo de test ; en prod (domaine custom), la base est `/` automatiquement.
- **Contenu éditable** : `src/data/settings.json` (textes, contact), `src/data/videos.json` (liens YouTube), `src/data/photos.json` (photos dans `public/images/photos/`).
- **Config Pages CMS** : `.pages.yml`.

## Admin (Pages CMS)

1. Aller sur https://app.pagescms.org — connexion GitHub.
2. Ouvrir le repo `julienrott/maddifanjalo` (puis le fork prod).
3. Éditer les formulaires (textes, liens YouTube, upload photos) — chaque sauvegarde est un commit sur `main` → redéploiement auto.

## Commandes locales

```bash
npm ci
npm run dev        # dev server
npm run build      # build -> dist/
BASE_PATH=/maddifanjalo/ npm run build   # build test avec prefix
```

## Vidéos

Uniquement des **liens YouTube** (embed dans `index.astro`). Aucun fichier vidéo dans le repo.

## Prod (plus tard)

1. Créer l'org `maddifanjalo` sur github.com (web UI, plan gratuit).
2. Fork/copy du repo test vers l'org.
3. Pages : activer, CNAME `maddifanjalo.fr`, DNS : `A` vers `185.199.108.153/109.153/110.153/111.153` + `CNAME www` vers `maddifanjalo.github.io`.
