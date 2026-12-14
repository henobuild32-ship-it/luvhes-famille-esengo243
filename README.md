# Plateforme web — ONGD LUVHES FAMILLE ESENGO

Application web professionnelle, moderne et entièrement fonctionnelle pour la gestion et la
présentation d'une ONG en République Démocratique du Congo.

**Ensemble pour la famille, l'espoir et le développement** — *LUVHES 2026*

---

## 1. Fonctionnalités

### Site public (pages)
| Page | Route (URL) | Contenu |
|---|---|---|
| Accueil | `#/` | Bannière photo, missions, projets, activités, photos du terrain, chiffres clés réels, partenaires, appel aux bénévoles, publications Facebook |
| À propos | `#/a-propos` | Historique, vision, mission, objectifs, valeurs, philosophie, zone d'intervention, organigramme, équipe dirigeante |
| Domaines d'intervention | `#/domaines` | Secteurs d'activité (modifiables dans l'admin) |
| Projets | `#/projets` | Fiches complètes + filtres (recherche, catégorie, localisation, statut) |
| Activités | `#/activites` | Dates, lieux, personnes concernées, résultats, photos avec visionneuse |
| Galerie | `#/galerie` | Albums, agrandissement au clic, navigation, vidéos |
| Partenaires | `#/partenaires` | Institutionnels / techniques / financiers, logos, sites web |
| Devenir bénévole | `#/benevolat` | Formulaire complet (nom, postnom, prénom, sexe, date de naissance, adresse, téléphone, e-mail, profession, compétences, domaine, disponibilité, message, **CV joint**) |
| Faire un don | `#/faire-un-don` | Objectif financier réel, barre de progression (dons vérifiés), compte bancaire UBA, enregistrement de promesse — **aucun paiement simulé** |
| Actualités | `#/actualites` | Actualités, communiqués, rapports, annonces, événements, témoignages + publications Facebook |
| Contact | `#/contact` | Coordonnées, carte de localisation, formulaire enregistré en base |

### Espace d'administration (`#/admin`)
- **Connexion sécurisée** : mot de passe haché (scrypt), session par cookie HttpOnly signé
  (HMAC-SHA256), blocage temporaire après 5 tentatives échouées.
- **Tableau de bord** : statistiques en direct + graphiques dynamiques (contributions par mois,
  candidatures par mois, projets par statut, bénéficiaires par catégorie).
- **Gestion complète (créer / modifier / supprimer)** : projets, domaines, activités,
  bénéficiaires (données personnelles protégées), bénévoles, partenaires, dons, publications,
  galerie photos & vidéos, événements, documents, équipe, messages de contact.
- **Utilisateurs & rôles** (5 niveaux) : Super administrateur, Administrateur, Responsable de
  projet, Responsable financier, Éditeur de contenu — permissions appliquées côté serveur.
- **Rapports** : rapports imprimables (PDF via impression) avec logo et date, export
  Excel/CSV (compatible accents), sauvegarde et restauration complète de la base (JSON).
- **Connexion Facebook** : les publications de la page officielle apparaissent automatiquement
  dans « Actualités » (jeton configuré ici uniquement — jamais visible côté public).
- **Téléversement depuis l’administration** : photos JPG/PNG/WebP optimisées en WebP (max. 1920 px),
  GIF conservés, vidéos MP4/WebM (50 Mo max.) envoyées directement dans Supabase Storage.
  Les médias apparaissent dans la galerie après enregistrement et publication de leur fiche.
  Les CV sont enregistrés dans un bucket privé séparé.

---

## 2. Accès administrateur

| Champ | Valeur |
|---|---|
| Adresse e-mail | `admin@luvhes.org` |
| Mot de passe | défini par `ADMIN_PASSWORD` avant le premier seed |

Le seed exige `ADMIN_EMAIL` et `ADMIN_PASSWORD` et ne réinitialise jamais un compte existant. Le mot
de passe doit faire au moins 12 caractères. Stockez ces valeurs dans les variables d’environnement,
jamais dans Git.

L'accès à l'administration se fait par le petit **cadenas 🔒 en bas du pied de page** du site
ou directement via l'URL `#/admin`.

---

## 3. Technologies

- **Next.js 16** (App Router) + **TypeScript** + **React 19**
- **Tailwind CSS 4** + **shadcn/ui** (composants) + CSS3 avancé (variables, animations, Grid/Flexbox)
- **Prisma ORM** + **PostgreSQL**
- **TanStack React Query** (chargement et rafraîchissement des données)
- **Recharts** (graphiques), **Lucide** (icônes), **zod** (validation serveur)

La base de données est PostgreSQL. `bun run db:push` prépare le schéma et `bun run db:seed` crée le
compte administrateur initial et le contenu de départ. Le seed ne réinitialise pas un compte existant.

---

## 4. Installation locale

```bash
# 1. Dépendances
bun install          # ou npm install

# 2. Variables d'environnement
cp .env.example .env # puis adaptez SESSION_SECRET etc.

# 3. Base de données
bun run db:push      # crée les tables
bun run db:seed      # crée l'administrateur + données de base

# 4. Lancer
bun run dev          # http://localhost:3000
```

### Scripts utiles
| Commande | Rôle |
|---|---|
| `bun run dev` | Serveur de développement (port 3000) |
| `bun run lint` | Vérification ESLint |
| `bun run build` | Compilation de production |
| `bun run start` | Serveur de production |
| `bun run db:push` | Applique le schéma Prisma |
| `bun run db:seed` | Seed (admin + domaines + galerie) |

---

## 5. Structure du projet

```
├── prisma/schema.prisma        # Modèles de données (16 tables)
├── scripts/seed.ts             # Création admin + données initiales
├── data/uploads/               # Fichiers téléversés en développement local
├── public/images/              # Logo + photographies du terrain
└── src/
    ├── app/
    │   ├── page.tsx            # Routeur (pages publiques + #/admin)
    │   └── api/
    │       ├── auth/           # login / logout / me (sessions signées)
    │       ├── public/         # contenu publié + statistiques réelles
    │       ├── admin/          # CRUD, stats, upload, export, backup, Facebook, settings
    │       ├── volunteers/     # candidatures bénévoles (public)
    │       ├── donations/      # promesses de contribution (public)
    │       ├── contact/        # messages de contact
    │       ├── posts/          # publications Facebook
    │       └── files/          # service sécurisé des fichiers téléversés
    ├── components/
    │   ├── site/               # en-tête, pied de page, UI partagée, 11 pages
    │   └── admin/              # connexion, tableau de bord, gestion, rapports
    └── lib/
        ├── auth.ts             # scrypt + sessions HMAC + anti brute-force
        ├── permissions.ts      # matrice des rôles
        ├── resources.ts        # registre des ressources + validation zod
        ├── router.ts           # routeur interne (#/page)
        ├── client.ts           # client HTTP + hooks React Query
        ├── site.ts             # coordonnées officielles de l'organisation
        └── facebook.ts         # intégration Graph API
```

---

## 6. Sécurité

- Mots de passe **jamais stockés en clair** : hachage `scrypt` + sel aléatoire.
- Sessions par cookie **HttpOnly / SameSite=Lax** signé HMAC-SHA256 (`SESSION_SECRET`).
- **Limitation des tentatives** : 5 échecs → blocage 15 minutes (par compte + IP).
- **Autorisations par rôle** vérifiées sur chaque route API côté serveur.
- **Protection CSRF** : en-tête personnalisé exigé pour toute mutation (impossible cross-origin).
- **Injection SQL** impossible (requêtes paramétrées Prisma).
- **XSS** neutralisé (échappement React, aucune insertion HTML brute).
- **Fichiers téléversés** : type + taille validés, noms aléatoires, service contrôlé.
- Aucun secret dans le code source : tout passe par `.env` (`SESSION_SECRET`, `DATABASE_URL`).
- En production, l’application refuse de signer les sessions si `SESSION_SECRET` est absent ou fait
  moins de 32 octets. Utilisez un secret aléatoire distinct par environnement.
- Journalisation des connexions (date de dernière connexion par compte).

---

## 7. Sauvegarde et restauration

- **Sauvegarde** : Administration → Rapports & documents → *Télécharger la sauvegarde*
  (fichier JSON horodaté contenant toutes les tables).
- **Restauration** : même page → *Restaurer une sauvegarde* → choisir le fichier JSON.
  L'opération est **transactionnelle** : en cas d'erreur, aucune donnée n'est perdue.
- Sauvegarde base : `pg_dump` (PostgreSQL).

---

## 8. Déploiement en ligne

### Option recommandée : VPS / hébergement Node.js
```bash
bun run build
bun run start        # serveur autonome Next.js (PORT, 3000 par défaut)
```
Configurez les variables de `.env.example` avant le build et le démarrage. Appliquez le schéma puis
exécutez le seed une première fois. Placez l’application derrière Caddy/Nginx en HTTPS.

Sur un VPS, le dossier `data/uploads` contient les fichiers locaux et doit être conservé sur un volume
persistant. Les téléversements de galerie sont réservés aux membres autorisés connectés à l’admin.

### Déploiement Vercel + Supabase
1. Dans Supabase, récupérez les deux URL PostgreSQL depuis **Connect** : URL transactionnelle
   (port `6543`, avec `pgbouncer=true`) pour `DATABASE_URL`, URL de session (port `5432`) pour
   `DIRECT_URL`.
2. Créez ou vérifiez un bucket public `depot-luvhes` pour les images et vidéos (types JPG, PNG,
   WebP, GIF, MP4 et WebM ; 10 Mo par image, 50 Mo par vidéo). Un nom de bucket ne peut pas contenir
   d’espace ; si l’identifiant du bucket existant diffère, inscrivez son identifiant exact dans
   `SUPABASE_STORAGE_BUCKET`.
3. Créez le bucket `luvhes-prive` en mode privé pour les CV. Ne rendez jamais ce bucket public.
4. Ajoutez dans les variables Vercel : `DATABASE_URL`, `DIRECT_URL`, `SUPABASE_URL`,
   `SUPABASE_STORAGE_BUCKET`, `SUPABASE_PRIVATE_BUCKET`, `SUPABASE_SECRET_KEY` et `SESSION_SECRET`.
   La clé Supabase secrète ne doit jamais porter le préfixe `NEXT_PUBLIC_` ni être publiée.
5. En local, ajoutez également `ADMIN_EMAIL` et `ADMIN_PASSWORD` (12 caractères minimum), puis
   exécutez une seule fois `bun run db:push` et `bun run db:seed` contre la base Supabase de
   production. Le seed crée le compte super administrateur et les photos initiales ; il ne réinitialise
   pas un compte existant. Ne lancez pas le seed à chaque déploiement.
6. Déployez `main` sur Vercel. Les ajouts de la galerie partent directement du navigateur vers
   Supabase grâce à une URL temporaire créée après vérification de la session administrateur.

### Publication Facebook (webhook facultatif)
- URL de rappel : `https://votre-domaine/api/facebook/webhook`
- Vérification : `FB_WEBHOOK_VERIFY_TOKEN` (valeur du verify token)
- Champ à souscrire : `feed`

---

## 9. Bon à savoir

- **Aucune fausse donnée** : les chiffres affichés (accueil, tableau de bord, dons) sont calculés
  en direct depuis la base. Le site démarre « à vide » et se remplit via l'administration.
- Les **4 photographies du terrain** fournies par l'organisation sont intégrées (galerie + accueil
  + en-têtes de pages) ; l'administrateur peut en ajouter d'autres dans *Galerie*.
- L'objectif de dons (10 000 USD par défaut), la présentation des besoins et la carte sont
  modifiables dans *Paramètres*.
- Les fichiers de base locale et les téléversements sont exclus de Git.


### Public contact details

Set NEXT_PUBLIC_SITE_EMAIL, NEXT_PUBLIC_SITE_REPRESENTATIVE, NEXT_PUBLIC_SITE_WHATSAPP (comma-separated numbers), and NEXT_PUBLIC_SITE_FORM_WHATSAPP in Vercel. These values appear publicly on the site; they are kept out of the public source repository. Payment account details remain on the donation page.
"# luvhes-famille-esengo243" 
