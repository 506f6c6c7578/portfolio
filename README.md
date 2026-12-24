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

## Publier un write-up

1. Copiez `src/content/writeups/fr/modele.mdx` dans le même dossier. Le nom du fichier devient l'adresse de l'article.
2. Remplissez l'en-tête :

   | Champ         | Valeurs                                          |
   | ------------- | ------------------------------------------------ |
   | `title`       | 80 caractères au maximum                         |
   | `description` | 160 caractères au maximum                        |
   | `publishedAt` | Date au format `AAAA-MM-JJ`                      |
   | `category`    | `active-directory`, `web`, `privesc`, `research` |
   | `difficulty`  | `easy`, `medium`, `hard`, `insane`               |
   | `tags`        | Liste libre                                      |
   | `draft`       | `true` pour garder l'article hors production     |

3. Retirez `draft: true` pour publier.

Pour traduire un article, créez un fichier du même nom dans `src/content/writeups/en`. La rubrique apparaît dans le menu d'une langue dès qu'elle contient un article publié.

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
- les write-ups acceptent les attributs `style`, nécessaires à la coloration du code. Astro affiche un avertissement à ce sujet pendant la construction, il est attendu.

Le formulaire valide les champs côté serveur, vérifie le captcha et l'origine de la requête, et refuse les envois de plus de 64 Ko.

## Organisation du code

```txt
server.mjs      Serveur de production et en-têtes de sécurité
src/
  actions/      Traitement du formulaire côté serveur
  components/   Composants Astro et React
  config/       Informations du site, outils et limites du formulaire
  content/      Write-ups, mentions légales et confidentialité
  i18n/         Traductions et adresses par langue
  layouts/      Structure commune des pages
  lib/          Envoi des e-mails, captcha et lecture des write-ups
  pages/        Routes
  scripts/      Interactions côté navigateur
  styles/       Thème et styles globaux
```

## Signaler une faille

Écrivez à [contact@paulviandier.com](mailto:contact@paulviandier.com) plutôt que d'ouvrir une issue publique.
