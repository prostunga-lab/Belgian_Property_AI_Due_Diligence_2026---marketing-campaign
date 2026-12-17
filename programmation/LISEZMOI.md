# Publication automatique Instagram + Facebook (sans Metricool)

Le workflow GitHub `.github/workflows/publier-meta.yml` tourne toutes les 15 minutes.
Il lit les fichiers `programmation/AAAA-MM-JJ.json` et publie, via l'API officielle de Meta,
chaque contenu dont l'heure est passée. Le résultat est noté dans `programmation/etat.json`
(publié, échec, trop tard), ce qui évite les doublons.

- GitHub peut lancer le workflow avec quelques minutes de retard : une story prévue à 08:30 peut sortir vers 08:30–08:45.
- Un contenu en retard de plus de 4 h n'est pas publié (marqué « trop_tard »).
- Après 3 échecs, un contenu n'est plus retenté (pour ne jamais risquer un doublon). L'erreur est lisible dans `etat.json`.
- Tant que le secret `META_PAGE_TOKEN` n'existe pas, le workflow ne publie rien.

## Configuration (une seule fois, par le propriétaire des comptes)

### 1. Vérifier les comptes
- @pros_tng doit être un compte Instagram **professionnel** (Business ou Créateur) relié à la page Facebook « Belgian Immo Due Diligence ». C'est déjà le cas si Metricool publiait dessus.

### 2. Créer l'application Meta
1. Aller sur developers.facebook.com → **Mes apps** → **Créer une app**.
2. Choisir le cas d'usage qui permet de gérer une page et Instagram (par exemple « Autre » puis type **Entreprise / Business**), et la rattacher à votre portefeuille Business.

### 3. Générer un jeton qui n'expire pas (utilisateur système)
1. business.facebook.com → **Paramètres** → **Utilisateurs** → **Utilisateurs système** → **Ajouter** (rôle Admin).
2. **Assigner des éléments** à cet utilisateur système : la page Facebook (contrôle total) et le compte Instagram @pros_tng.
3. **Générer un jeton** : choisir l'application créée à l'étape 2, expiration **Jamais**, et cocher les autorisations :
   `pages_show_list`, `pages_read_engagement`, `pages_manage_posts`, `instagram_basic`, `instagram_content_publish`, `business_management`.
4. Copier le jeton. **Ne jamais le coller dans un chat, un e-mail ou un fichier du dépôt.**

Le script convertit lui-même ce jeton en jeton de page.

### 4. Enregistrer le jeton et les identifiants dans GitHub
Dépôt → **Settings** → **Secrets and variables** → **Actions** :
- Onglet **Secrets** → **New repository secret** : nom `META_PAGE_TOKEN`, valeur = le jeton.
- Onglet **Variables** → **New repository variable** :
  - `META_PAGE_ID` = l'identifiant de la page (probablement `122098105455547759`, celui qui apparaît dans les liens des publications Facebook).
  - `META_IG_USER_ID` : laisser vide au début ; l'étape 5 l'affiche.
  - `GRAPH_API_VERSION` (facultatif) : par défaut `v23.0`.

### 5. Tester
Dépôt → **Actions** → **Publier sur Instagram et Facebook** → **Run workflow** :
1. Mode **verifier** : affiche le nom de la page et le compte Instagram relié avec son identifiant. Copier cet identifiant dans la variable `META_IG_USER_ID`, puis relancer **verifier** pour confirmer.
2. Mode **simuler** : liste ce qui serait publié, sans rien publier.

Ensuite, la publication est automatique.

## Format d'un fichier de programmation

`programmation/2026-12-20.json` : une liste ; les heures sont en heure de Bruxelles.

```json
[
  {"id": "post-exemple", "heure": "10:00", "reseau": "instagram", "type": "POST",
   "image": "https://raw.githubusercontent.com/.../visuels/2026-12-20/post-exemple.jpg",
   "texte": "Texte du post… Lien en bio : belgimmo-duediligence.be", "alt": "Description de l'image"},
  {"id": "post-exemple", "heure": "10:00", "reseau": "facebook", "type": "POST",
   "image": "https://raw.githubusercontent.com/.../visuels/2026-12-20/post-exemple.jpg",
   "texte": "Texte du post… https://www.belgimmo-duediligence.be/guides/…"},
  {"id": "story-quiz", "heure": "08:30", "reseau": "instagram", "type": "STORY",
   "image": "https://raw.githubusercontent.com/.../visuels/2026-12-20/story-quiz.jpg"}
]
```

- `reseau` : `instagram` ou `facebook` (une entrée par réseau).
- `type` : `POST` (texte obligatoire) ou `STORY` (sans texte).
- `image` : URL publique d'un JPEG (raw.githubusercontent.com).
- Vérification locale : `python3 publisher/publish.py --valider`.
