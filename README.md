# paulviandier.com

Portfolio de Paul Viandier, consacré à la cybersécurité offensive et à l'astrophysique. Le site est bilingue (français et anglais) et ses pages sont générées à l'avance. Seuls le formulaire de contact et la page 404 s'exécutent côté serveur.

**Site :** [paulviandier.com](https://paulviandier.com)

## Technologies

- [Astro](https://astro.build) et TypeScript
- [Tailwind CSS](https://tailwindcss.com), [shadcn/ui](https://ui.shadcn.com) et [Lucide](https://lucide.dev)
- [GSAP](https://gsap.com) et [Lenis](https://lenis.dev) pour les animations et le défilement
- [Resend](https://resend.com) et [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/) pour le formulaire de contact

## Démarrer en local

Prérequis : Node.js 22.23.4 ou plus récent, et pnpm.

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Le site est disponible sur `http://localhost:4321`.

| Commande       | Effet                                            |
| -------------- | ------------------------------------------------ |
| `pnpm dev`     | Lance le serveur de développement                |
| `pnpm check`   | Vérifie les types                                |
| `pnpm build`   | Vérifie les types, puis construit le site        |
| `pnpm preview` | Lance le serveur de production, après un `build` |

## Variables d'environnement

| Variable                    | Rôle                                         | Utilisée à   |
| --------------------------- | -------------------------------------------- | ------------ |
| `PUBLIC_TURNSTILE_SITE_KEY` | Clé publique du widget Turnstile             | Construction |
| `TURNSTILE_SECRET_KEY`      | Clé secrète de vérification Turnstile        | Exécution    |
| `RESEND_API_KEY`            | Clé d'API Resend, limitée à l'envoi          | Exécution    |
| `CONTACT_FROM_EMAIL`        | Expéditeur, sur un domaine validé par Resend | Exécution    |

En local, utilisez les [clés de test de Turnstile](https://developers.cloudflare.com/turnstile/troubleshooting/testing/). Elles acceptent toutes les requêtes et ne doivent jamais servir en production.

## Ajouter du contenu

Une rubrique apparaît dans le menu dès qu'elle contient un élément publié. Tant que `draft: true` est présent, l'élément n'est visible qu'avec `pnpm dev`. Un champ invalide ou un certificat manquant interrompt la construction.

### CV

Déposez le fichier dans `src/assets/cv/`, sous le nom `paul-viandier-fr.pdf` ou `paul-viandier-en.pdf`. Pour l'actualiser, remplacez-le. Si une seule langue existe, les deux versions du site utilisent ce fichier.

La page `/cv/` reprend automatiquement les formations et les projets mis en avant. Complétez-la avec :

- `src/content/resume/` : un fichier `.yaml` par expérience ou formation, comme dans l'exemple ci-dessous ;
- `apprenticeshipDetails` dans [src/config/resume.ts](src/config/resume.ts) : titre visé, rythme, début, durée, zone géographique et mobilité. Ces informations s'affichent aussi sur la page d'accueil ;
- `skillGroups` dans le même fichier : compétences par domaine ;
- `aboutDetails` dans [fr.ts](src/i18n/fr.ts) et [en.ts](src/i18n/en.ts) : langues et centres d'intérêt.

```yaml
kind: experience
title:
  fr: Intitulé du poste
  en: Job title
organization: Entreprise
location: Ville
startedAt: 2025-01
endedAt: 2025-06
description:
  fr: Les missions réalisées.
  en: The work done.
highlights:
  fr:
    - Une tâche ou une compétence
  en:
    - A task or a skill
```

Pour une formation, utilisez `kind: education`. Les dates s'écrivent `AAAA-MM` ou `AAAA`. Elles sont facultatives, comme le lieu, la description et la liste `highlights`. `organization` et `location` acceptent un texte unique ou une version `fr` et `en`. Les entrées sans `endedAt` s'affichent en premier et leur période se termine par « aujourd'hui ». Sans `startedAt`, la mention « En cours » remplace la période.

Le dépôt est public et conserve son historique. Avant d'ajouter un PDF, retirez-en l'adresse postale, le téléphone, la date de naissance et les métadonnées inutiles.

### Formation ou certification

Dans `src/content/training/`, créez deux fichiers du même nom : `ma-formation.yaml` et `ma-formation.pdf`.

| Champ         | Valeurs                                                         |
| ------------- | --------------------------------------------------------------- |
| `title`       | Nom de la formation                                             |
| `provider`    | Organisme                                                       |
| `kind`        | `path` (parcours), `course` (formation) ou `certification`      |
| `completedAt` | Date au format `AAAA-MM-JJ`, obligatoire pour publier           |
| `description` | Connaissances acquises, en `fr` et en `en`                      |
| `preview`     | Image d'aperçu facultative, par exemple `./ma-formation.png`    |
| `profile`     | `tryHackMe` pour afficher le lien vers le profil, sinon rien    |

Sous macOS, cette commande crée l'aperçu à partir de la première page du certificat :

```bash
qlmanage -t -s 1300 -o . ma-formation.pdf && mv ma-formation.pdf.png ma-formation.png
```

### Projet, write-up ou article

Créez un fichier `.mdx` dans `src/content/projects/fr`, `writeups/fr` ou `posts/fr`. Son nom devient l'adresse de la page. Pour le traduire, créez un fichier du même nom dans le dossier `en`.

| Champ         | Valeurs                                            |
| ------------- | -------------------------------------------------- |
| `title`       | 80 caractères au maximum                           |
| `description` | 160 caractères au maximum                          |
| `publishedAt` | Date au format `AAAA-MM-JJ`                        |
| `category`    | Voir [publications.ts](src/config/publications.ts) |
| `tags`        | Liste libre, les technologies pour un projet       |
| `draft`       | `true` pour garder la page hors production         |

Champs propres aux projets :

| Champ        | Valeurs                                                     |
| ------------ | ----------------------------------------------------------- |
| `skills`     | Compétences travaillées                                     |
| `repository` | Adresse HTTPS du dépôt, facultative                         |
| `website`    | Adresse HTTPS du site dédié, facultative                    |
| `featured`   | `true` pour afficher le projet sur l'accueil et la page CV  |

Un projet avec `website` n'a pas de page dans le portfolio : ses liens ouvrent directement son site. Le fichier ne contient alors que l'en-tête. Si la page existait déjà, redirigez son ancienne adresse avec `redirects` dans [astro.config.mjs](astro.config.mjs).

Champs propres aux write-ups :

| Champ        | Valeurs                                            |
| ------------ | -------------------------------------------------- |
| `difficulty` | `easy`, `medium`, `hard`, `insane`                 |
| `platform`   | `tryhackme`, `hackthebox`, `root-me` ou `personal` |

Le composant `<Flow steps={[{ title: "...", description: "..." }]} />` dessine un schéma d'architecture dans ces pages.

Avant de publier un write-up, vérifiez les règles de la plateforme. [TryHackMe](https://tryhackme.com/legal/acceptable-use-policy) et [Hack The Box](https://help.hackthebox.com/en/articles/5188925-streaming-writeups-walkthrough-guidelines) interdisent les solutions des contenus encore actifs. Ne publiez jamais d'adresse IP sensible, de clé ou de mot de passe.

### Profil

Ajoutez une entrée dans [src/config/profiles.ts](src/config/profiles.ts). Le profil apparaît alors sur les pages Contact et CV, dans le pied de page et dans les données destinées aux moteurs de recherche.

## Déployer avec Dokploy

Le dépôt fournit un [Dockerfile](Dockerfile) et un [compose.yaml](compose.yaml). Le conteneur tourne sans privilèges et avec un système de fichiers en lecture seule.

1. Dans un projet Dokploy, créez un service **Compose** relié à ce dépôt, sur la branche `main`.
2. Indiquez `./compose.yaml` comme chemin du fichier Compose.
3. Dans **Environment**, renseignez les quatre variables ci-dessus.
4. Dans **Domains**, ajoutez `paulviandier.com` avec le service `portfolio`, le port `4321` et HTTPS activé.
5. Lancez le déploiement.

Une nouvelle valeur de `PUBLIC_TURNSTILE_SITE_KEY` nécessite une reconstruction de l'image.

### Traefik et adresses IP

Dokploy place Traefik devant le conteneur, qui n'expose aucun port sur le serveur. L'application ne lit et n'enregistre jamais l'adresse IP des visiteurs, il n'y a donc rien à configurer dans Traefik pour la retrouver. La limite de requêtes décrite plus bas est appliquée par Cloudflare, qui voit la véritable adresse avant Traefik.

L'application vérifie en revanche l'origine des envois à l'aide des en-têtes `X-Forwarded-Host` et `X-Forwarded-Proto`, transmis par défaut par Traefik.

## Configurer Cloudflare

### Chiffrement

Dans **SSL/TLS**, choisissez le mode **Full (strict)**. En mode Flexible, le serveur reçoit les requêtes en HTTP et refuse les envois du formulaire, car leur origine ne correspond plus.

### Limite de requêtes

Turnstile bloque les robots, mais l'application ne limite pas elle-même le nombre de requêtes. Une règle Cloudflare s'en charge, y compris avec l'offre gratuite :

1. Ouvrez le domaine, puis **Security** > **Security rules**.
2. Sélectionnez **Create rule** > **Rate limiting rules**.
3. Nommez la règle `Formulaire de contact`.
4. Définissez la condition : champ **URI Path**, opérateur **starts with**, valeur `/_actions/`. L'expression obtenue est :

   ```txt
   starts_with(http.request.uri.path, "/_actions/")
   ```

5. Dans **With the same characteristics**, gardez **IP**.
6. Dans **When rate exceeds**, indiquez `5` requêtes sur `10 seconds`.
7. Dans **Then take action**, choisissez **Block** pendant `10 seconds`.
8. Sélectionnez **Deploy**.

L'offre gratuite autorise une seule règle de ce type et impose ces durées de 10 secondes. Une offre payante permet un blocage plus long.

### Options à laisser désactivées

Rocket Loader et l'injection automatique de Web Analytics ajoutent des scripts que la politique de sécurité du site bloque. Web Analytics demanderait aussi une mise à jour de la politique de confidentialité.

### Accès direct au serveur

Une personne qui connaît l'adresse IP du serveur peut contourner Cloudflare, donc la limite de requêtes. Si tous les sites du serveur passent par Cloudflare, limitez les ports 80 et 443 aux [adresses de Cloudflare](https://www.cloudflare.com/ips/) dans le pare-feu de l'hébergeur. Un pare-feu local comme UFW ne suffit pas, car Docker publie ses ports en le contournant.

## Sécurité

[server.mjs](server.mjs) ajoute les en-têtes de sécurité à toutes les réponses : HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` et protection contre l'intégration dans une autre page.

La politique de sécurité du contenu (CSP) est générée à la construction. Elle n'autorise que les scripts et les styles du site, avec deux exceptions :

- la page de contact peut charger Turnstile ;
- les pages contenant un bloc de code acceptent les attributs `style`, nécessaires à sa coloration. Astro affiche un avertissement à ce sujet pendant la construction, il est attendu.

Le formulaire valide les champs côté serveur, vérifie le captcha et l'origine de la requête, et refuse les envois de plus de 64 Ko.

## Organisation du code

```txt
server.mjs      Serveur de production et en-têtes de sécurité
src/
  actions/      Traitement du formulaire côté serveur
  components/   Composants Astro et React
  config/       Informations du site, profils, catégories et limites du formulaire
  content/      Projets, write-ups, articles, formations, parcours et pages légales
  i18n/         Traductions et adresses par langue
  layouts/      Structure commune des pages
  lib/          Envoi des e-mails, captcha, navigation et lecture des contenus
  pages/        Routes
  scripts/      Interactions côté navigateur
  styles/       Thème et styles globaux
```

## Signaler une faille

Écrivez à [contact@paulviandier.com](mailto:contact@paulviandier.com) plutôt que d'ouvrir une issue publique.
