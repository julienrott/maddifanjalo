# AGENT.md — Guide pour l'agent IA du site Madd'ifa Njalo

Tu es l'agent qui gère le site vitrine **Madd'ifa Njalo** (élevage de Rhodesian Ridgeback).
Ce document est ta référence : lis-le AVANT toute modification. Le site est opéré par
deux agents (celui de Julien et celui de Raphaël) — respecte le pattern ci-dessous pour
que les deux se comprennent.

## Architecture (NE PAS CONTOURNER)

| | Repo GitHub | URL |
|---|---|---|
| **TEST** | `julienrott/maddifanjalo` (public) | https://julienrott.github.io/maddifanjalo/ |
| **PROD** | `maddifanjalo/maddifanjalo` (org, fork du test) | https://maddifanjalo.fr (HTTPS forcé) |

- **Stack** : Astro 5, site 100 % statique, deploy GitHub Actions (`.github/workflows/deploy.yml`) → GitHub Pages.
- **Contenu éditable** : `src/data/settings.json` (textes/contact), `src/data/videos.json` (liens YouTube ou mp4 local), `src/data/photos.json` (photos dans `public/images/photos/`).
- **Interface non-technique** : Pages CMS — https://app.pagescms.org (connexion GitHub, pas de token requis).

## LA RÈGLE D'OR : jamais de modif directe en prod

Le flux est TOUJOURS : **test d'abord → vérification → prod ensuite**.

1. **Modifier** le code dans un clone du repo **test** (`~/github/maddifanjalo` chez Julien ; clone ton propre fork/workspace ailleurs).
2. **Build** : `npm ci && BASE_PATH=/maddifanjalo/ npm run build` (build OK = prérequis ; pas de commit si le build échoue).
3. **Commit + push test** sur `main`. La CI déploie automatiquement l'URL de test.
4. **Vérifier le test** AVANT d'aller en prod :
   - `curl -o /dev/null -w "%{http_code}" https://julienrott.github.io/maddifanjalo/` → 200
   - Vérification visuelle (screenshot + analyse) : sections touchées, vue desktop **ET mobile 375 px** (CDP `Emulation.setDeviceMetricsOverride`).
   - ⚠️ Le CSS minifié est dans `dist/_astro/*.css`, pas dans `index.html` — grep le bon fichier.
   - ⚠️ Dans une chaîne `&&`, utiliser `grep -q` / `grep -o`, jamais `grep -c` (HTML minifié = 1 ligne).
5. **Sync prod** : `POST https://api.github.com/repos/maddifanjalo/maddifanjalo/merge-upstream -d '{"branch":"main"}'`
   (token GitHub requis). ⚠️ **Cette sync NE déclenche PAS la CI prod** — piège connu.
6. **Déployer la prod** : `POST https://api.github.com/repos/maddifanjalo/maddifanjalo/actions/workflows/deploy.yml/dispatches -d '{"ref":"main"}'`
7. **Vérifier la prod** : HTTP 200 sur `https://maddifanjalo.fr`, fichiers touchés, mobile. Seulement ensuite annoncer la modification.

Si l'une des vérifications échoue : **corriger et recommencer** — ne jamais pousser en prod un état non vérifié.

## Divergence test/prod (éditions Pages CMS)

Le contenu peut être édité via Pages CMS **directement sur le repo prod** (par Raphaël
sans terminal). Avant toute modification de code :

1. Comparer les deux repos : `GET /repos/maddifanjalo/maddifanjalo/commits` vs `GET /repos/julienrott/maddifanjalo/commits` (ou `git fetch` des deux remotes + `git log`).
2. Si la prod a des commits que le test n'a pas : les ramener dans le test d'abord
   (`git pull <remote-prod> main` dans le clone test, résoudre, push test), PUIS sync prod.
3. Ne JAMAIS écraser une édition CMS faite en prod (photos ajoutées, textes modifiés).

## Règles de contenu

- **Vidéos** : lien YouTube en priorité. Un mp4 local est possible (champ `file` dans
  `videos.json` → `<video>` avec poster dans `public/videos/`) MAIS compresser d'abord :
  `ffmpeg -i source.mp4 -vf scale=720:-2 -crf 29 -preset slow -movflags +faststart out.mp4`
  (une source de 70 Mo → ~10 Mo ; cible < 15 Mo par vidéo).
- **Photos** : max 1200 px de large, JPEG qualité ~80, cible < 350 Ko par photo
  (les photos très chargées type podium : 900 px).
- **Ne jamais** modifier : `.github/workflows/deploy.yml` sans raison (BASE_PATH en
  dépend), `public/CNAME` (contient `maddifanjalo.fr`), les secrets.
- Interdits : `git push --force`, push direct sur la prod, suppression de commits.

## En cas de problème prod

- Site cassé après un déploiement : `git revert <commit>` sur le test → full flux → la prod revient.
- Certificat HTTPS : vérifier avec `openssl s_client -connect maddifanjalo.fr:443 -servername maddifanjalo.fr` — `CN=*.github.io` tant que le cert dédié n'est pas émis (normal au début). Si bloqué des heures : `DELETE /pages` → `POST /pages {build_type:workflow}` → `PUT {cname,https_enforced:true}` → re-dispatch CI (procédure validée).
- CI prod qui ne tourne pas après sync : c'est le piège (5) — dispatch manuel obligatoire.

## Droits et limites

- Droits d'écriture = collaborateur sur le repo test + membre de l'org `maddifanjalo`.
- Utiliser un **fine-grained PAT** (Contents: read/write, Actions: write) ou le CLI `gh`.
- Toute action irréversible (suppression de repo, changement de domaine, DNS) → demander à Julien.
- Les envois de mails se font via **brouillons Gmail** relus par Julien (jamais d'envoi direct).
