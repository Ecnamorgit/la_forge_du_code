# La Forge du Code

Plateforme web d'apprentissage du code, sur un thème spatial rétro (pixel-art).
L'apprenant progresse dans des cursus, écrit du code dans un éditeur intégré, le
fait **valider en direct**, et gagne de l'XP et des badges au fil des missions.

**Site en ligne : [www.laforgeducode.fr](https://www.laforgeducode.fr)** — le
[cursus HTML](https://www.laforgeducode.fr/learn/html) s'essaie sans compte, et le
[Codex](https://www.laforgeducode.fr/codex) présente l'univers de la Coalition Nebula.

> Projet fil rouge — application Next.js full-stack.

---

## Fonctionnalités

- **Authentification complète** : inscription, vérification d'email, connexion, mot de passe oublié / réinitialisation.
- **6 cursus complets** (HTML, CSS, JavaScript, React, Rust, Agent IA) + **10 cursus en aperçu** — chapitre pilote (TypeScript, Git, SQL, Node.js, Tests, DevOps, MongoDB, Sécurité, Python, Algo), signalés « Aperçu » dans le catalogue.
- **Cursus Rust** : le code est analysé comme le ferait le compilateur (Rust ne s'exécute pas dans le navigateur). **Cursus Agent IA** : l'apprenant construit un agent (messages, outils, boucle, mémoire) réellement exécuté dans le bac à sable, face à un modèle simulé — sans clé d'API ni appel réseau.
- **Éditeur de code intégré** (Monaco) avec **validation des exercices en direct**.
- **Exécution sécurisée du code étudiant** dans des iframes `sandbox` servies depuis une origine dédiée (`/bac-a-sable`), ce qui laisse à l'application une CSP stricte à nonce.
- **Gamification** : XP, niveaux, séries (streak), badges, classement.
- **Avatar personnalisable** (espèce, rôle, couleur).

## Stack technique

| Domaine | Technologies |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Authentification | Auth.js v5 (Credentials + bcrypt), sessions JWT |
| Base de données | PostgreSQL via Prisma (`@prisma/adapter-pg`) |
| Email | Resend (emails transactionnels) |
| UI | Tailwind CSS v4, Monaco Editor, Three.js |
| Qualité | Vitest, Playwright, ESLint, TypeScript (`tsc`), GitHub Actions (CI) |

## Démarrage rapide

**Prérequis :** Node.js 22+, pnpm, une base PostgreSQL.

```bash
# 1. Variables d'environnement
cp .env.example .env      # puis renseigne DATABASE_URL, AUTH_SECRET, RESEND_API_KEY, ...

# 2. Dépendances
pnpm install

# 3. Base de données (applique les migrations Prisma)
pnpm prisma migrate deploy   # ou `pnpm prisma migrate dev` en développement

# 4. Lancer le serveur de développement
pnpm dev
```

Ouvre ensuite [http://localhost:3000](http://localhost:3000).

## Scripts

| Script | Action |
|---|---|
| `pnpm dev` | serveur de développement |
| `pnpm build` | build de production |
| `pnpm start` | lance le build de production |
| `pnpm lint` | analyse ESLint |
| `pnpm typecheck` | vérification des types TypeScript (`tsc --noEmit`) |
| `pnpm test` | tests unitaires (Vitest, mode watch) |
| `pnpm test:run` | tests unitaires (exécution unique, utilisée par la CI) |
| `pnpm test:e2e` | tests de bout en bout (Playwright) |

## Tests

- Tests unitaires avec **Vitest** sur les fonctions pures (validateurs, XP, helpers, bac à sable).
- Tests de bout en bout avec **Playwright** (dossier `e2e/`) : parcours utilisateur et contrôles de sécurité, dans Chromium. Ils exigent une base PostgreSQL migrée et Chromium installé (`pnpm exec playwright install chromium`).

Détails et périmètre dans [`docs/TESTING.md`](docs/TESTING.md).

```bash
pnpm test:run   # tests unitaires
pnpm test:e2e   # tests de bout en bout
```

## Structure du projet

```
app/                Pages (App Router), routes API, layouts
components/         Composants UI, éditeur, leçon, onboarding
data/courses/       Contenu pédagogique : cursus → chapitres → étapes
lib/                Logique serveur : auth, validators, tokens, email, db, xp
lib/validators/     Validateurs d'exercices (un par étape)
lib/sandbox/        Exécution isolée du code étudiant
prisma/             Schéma et migrations
e2e/                Tests de bout en bout (Playwright)
docs/               Documentation technique et de soutenance
auth.ts / auth.config.ts / proxy.ts   Auth.js + middleware
```

## Documentation

| Document | Sujet |
|---|---|
| [`docs/AUTH_REPORT.md`](docs/AUTH_REPORT.md) | Authentification (technologie, choix, sécurité) |
| [`docs/SANDBOX_REPORT.md`](docs/SANDBOX_REPORT.md) | Exécution sécurisée du code étudiant |
| [`docs/PEDAGOGY_ENGINE.md`](docs/PEDAGOGY_ENGINE.md) | Moteur pédagogique / validateurs |
| [`docs/ARCHITECTURE.svg`](docs/ARCHITECTURE.svg) | Schéma d'architecture |
| [`docs/AUTH_SEQUENCE.svg`](docs/AUTH_SEQUENCE.svg) | Diagramme de séquence (auth) |
| [`docs/USE_CASE.svg`](docs/USE_CASE.svg) | Diagramme de cas d'usage |
| [`docs/MCD.svg`](docs/MCD.svg) · [`docs/MLD.svg`](docs/MLD.svg) | Modèles de données |
| [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) | Mise en production |
| [`docs/TESTING.md`](docs/TESTING.md) | Tests & CI |
| [`docs/RGPD.md`](docs/RGPD.md) | Conformité données personnelles |
| [`docs/audit-securite/README.md`](docs/audit-securite/README.md) | Audit de sécurité et corrections |
| [`docs/SOUTENANCE_CHECKLIST.md`](docs/SOUTENANCE_CHECKLIST.md) | Checklist des livrables |

## Déploiement

Guide complet dans [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) (variables d'environnement,
domaine d'envoi Resend, migrations, build).

## Licence

Voir le fichier [`LICENSE`](LICENSE).
