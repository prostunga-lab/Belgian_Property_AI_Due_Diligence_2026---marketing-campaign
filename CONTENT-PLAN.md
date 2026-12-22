# Plan éditorial organique : Belgian Immo Due Diligence

Comptes : Instagram @pros_tng et page Facebook « Belgian Immo Due Diligence », via Metricool (marque `7739947`, fuseau Europe/Brussels).

## Cadence cible, tous les jours

- **1 à 2 publications** (image ou carrousel) : 1 en semaine, 2 le week-end et les jours fériés, ou quand un sujet se prête à un carrousel.
- **3 à 4 stories**.
- Les mêmes contenus sur Instagram et Facebook.
- Les contenus déjà programmés comptent dans la cadence : on complète seulement ce qui manque.

Créneaux (meilleures heures Metricool) : publications à 09:30, 10:00 ou 12:30 et 18:30 ; stories à 08:30, 11:00, 15:00, 18:00 ou 20:30. Éviter deux contenus à moins d'une heure d'écart sur le même réseau.

## Règles de contenu

1. **N'utiliser que les faits** de belgimmo-duediligence.be : accueil, /pricing, /demo, /guides/*. Pas de chiffre, de délai ni de règle inventés. En cas de doute, relire la page du site.
2. Chaque visuel porte : « Aide à la lecture d'un dossier. Ne remplace ni le notaire, ni l'expert, ni l'avocat. » Si le visuel parle d'une règle légale, ajouter « Information générale, à vérifier avec le notaire pour chaque vente. »
3. Les montants (avocat, expertise) sont toujours indiqués « indicatifs ».
4. Ton : tutoiement, clair, concret, pas alarmiste. Un écart entre documents est « un point à vérifier », jamais une preuve.
5. Instagram : « lien en bio ». Facebook : lien direct vers la page du site la plus pertinente.
6. Ne pas répéter un sujet de publication déjà traité dans les 14 derniers jours (voir le journal ci-dessous).
7. Varier les formats : carrousel pédagogique, chiffre clé, cas pratique, vrai ou faux en 2 stories, question et réponse, offre ou démo.

## Tarifs en vigueur (relus le 23/11/2026 sur /pricing, TVA comprise)

- Particuliers : 1 dossier 39 € ; pack de 3 à 59 € (19,67 €/dossier) ; pack de 5 à 89 € (17,80 €/dossier). Aperçu gratuit, dossiers sans date d'expiration.
- Pros : Solo 149 €/mois (10 dossiers, 14,90 €/dossier) ; Pro 299 €/mois (25 dossiers, 11,96 €/dossier) ; Agence 749 €/mois (80 dossiers). -5 % au semestre, -10 % à l'année. Essai gratuit de 7 jours, carte requise, 5 dossiers max pendant l'essai.
- Dossier supplémentaire au-delà du quota : 19 €. 1 dossier offert à l'inscription pro. Offre de bienvenue : -20 %.
- Anciens tarifs (59/99/249 €/mois, dossier sup. 5 €) : ne plus les utiliser. Ne pas écrire « le pack de 3 = le prix d'un mois d'abonnement » : ce n'est plus vrai.
- Black Friday (relu le 27/11 sur l'accueil et /pricing) : -30 % sur les dossiers à l'unité et sur les 3 premiers mois d'abonnement, jusqu'au 01/12 inclus. Ne pas calculer de prix remisés. Ne plus en parler après le 01/12 (dernière story le 01/12 à 08:30).
- Offre de bienvenue (de retour sur l'accueil et /pricing le 02/12) : « -20 % sur votre premier achat de dossiers, ou pendant les 3 premiers mois de votre abonnement ».
- Argument agents (relu le 30/11 sur /pricing) : relire et recouper un dossier à la main prend environ 2 h, soit ~120 € de temps d'agent ; avec un abonnement, un dossier revient entre 9,36 € et 14,90 €. Quota renouvelé chaque mois, non reporté. Essai : 5 dossiers max, un essai par organisation.
- Toujours relire /pricing avant un post qui cite un prix.

## Publication : bascule de Metricool vers GitHub Actions + API Meta

L'abonnement Metricool n'est pas renouvelé (info du 15/12). Remplacement mis en place le 17/12 : le workflow `.github/workflows/publier-meta.yml` publie toutes les 15 minutes les contenus de `programmation/AAAA-MM-JJ.json` (format et configuration : `programmation/LISEZMOI.md`).

- **Tant que le secret `META_PAGE_TOKEN` n'est pas configuré** (ou que le mode « verifier » n'a pas réussi) : continuer à programmer dans Metricool, et ne rien mettre dans `programmation/`.
- **Une fois la configuration validée** : ne plus rien programmer dans Metricool. Écrire un fichier `programmation/AAAA-MM-JJ.json` par jour (une entrée par réseau), le valider avec `python3 publisher/publish.py --valider`, commit et push. Préparer plusieurs jours d'avance quand c'est possible.
- Contrôle : lire `programmation/etat.json` (statuts publie / echec / trop_tard) pour la veille avant de préparer la suite.

## Rotation des thèmes

| # | Thème | Source sur le site |
|---|---|---|
| 1 | PEB / EPC : label, score, validité, rénovation obligatoire en Flandre (E/F → label D dans les **6 ans** depuis déc. 2025, plus 5) | /guides/peb-epc |
| 2 | Amiante par région | /guides/amiante |
| 3 | Contrôle électrique, 18 mois, 25 ans | /guides/controle-electrique |
| 4 | Sol : bodemattest, Bruxelles Environnement, BDES, citerne mazout | /guides/attestation-sol |
| 5 | Urbanisme et permis : extensions, régularisation | /guides/renseignements-urbanistiques |
| 6 | Documents de vente par région | /guides/documents-vente |
| 7 | Produit : comment ça marche, traçabilité, validation humaine, score déterministe | accueil |
| 8 | Prix et offres : 39 €, packs, -20 %, essai 7 jours pros | /pricing |
| 9 | Cas pratique : écarts entre documents (surface, adresse, cadastre, année, propriétaire) | accueil, /demo |
| 10 | Agents et agences : gain de temps, abonnements | /pricing |
| 11 | Confidentialité : chiffrement, suppression du dossier | accueil |
| 12 | Langues et régions : FR, NL, EN, détection par code postal | accueil |

## Procédure quotidienne

1. `getScheduledPosts` sur le lendemain pour voir ce qui existe déjà.
2. Choisir le ou les thèmes du jour selon la rotation et le journal.
3. Écrire `items-AAAA-MM-JJ.js` (mise en page commune dans `lib.js`), puis lancer `node render.js visuels/AAAA-MM-JJ ./items-AAAA-MM-JJ.js`.
4. Regarder une planche des visuels : texte lisible, aucun débordement.
5. Commit et push sur `main`, puis vérifier les URL `raw.githubusercontent.com`.
6. Programmer dans Metricool, en publication automatique, sur Instagram et Facebook.
7. Compléter le journal ci-dessous et commit.

## Journal

| Date | Publications | Stories |
|---|---|---|
| 2026-11-11 | Carrousel 5 documents ; Amiante Flandre ; Électricité 18 mois | Vrai ou faux électricité (Q + R) ; Sol autre parcelle ; Citerne mazout |
| 2026-11-12 | Signe l'esprit tranquille (vague 1) | PEB : vrai ou faux F/G (Q + R) ; Validité 10 ans ; 3 régions, échelles différentes |
| 2026-11-13 | Urbanisme : ce que la commune sait du bien | Vérifie avant de signer (vague 1) ; Urbanisme : vrai ou faux véranda sans permis (Q + R) ; Zone inondable / bien protégé |
| 2026-11-14 | Carrousel « construit pour être vérifié » ; Confidentialité : ton dossier reste le tien | Vrai ou faux : l'IA décide du score (Q + R) ; Scans et photos lus (OCR) ; FR · NL · EN |
| 2026-11-15 | Carrousel cas pratique : 5 infos qui doivent concorder ; Compare 2 ou 3 biens (pack 3 à 59 €) | Vrai ou faux : payer avant de voir (Q + R) ; 25 documents par dossier ; Échéances calculées |
| 2026-11-16 | Amiante Flandre (rattrapage du 11/11) | Sol autre parcelle, citerne mazout (rattrapage) ; PEB E/F Flandre (vague 1) |
| 2026-11-17 | 185 m² contre 240 m² (vague 1) | PEB : vrai ou faux F/G (Q + R), validité 10 ans, 3 régions (rattrapage du 12/11) |
| 2026-11-18 | Électricité 18 mois (rattrapage du 11/11) | Urbanisme : vrai ou faux véranda (Q + R), zone inondable (rattrapage) ; Moins de 2 min (vague 1) |
| 2026-11-19 | Comment ça marche (vague 1) | Documents par région : vrai ou faux (Q + R), attestation de sol 3 noms, documents selon le bien |
| 2026-11-20 | — | -20 % (vague 1) |
| 2026-11-23 | PEB : 5 points à vérifier sur le certificat | PEB après le compromis : vrai ou faux (Q 11:00 + R 12:30) ; Flandre E/F : 6 ans pour le label D (15:00) ; Ce que l'outil vérifie (vague 1, 18:00) |
| 2026-11-24 | 39 €, fais le calcul (vague 1) | Vrai ou faux : un dossier expire (Q 08:30 + R 11:30) ; Packs 39 / 59 / 89 € (15:00) ; Essai 7 jours pros (18:00) |
| 2026-11-25 | — | Rapport de démo (vague 1). Série sol préparée mais non programmée (session interrompue), reportée au 26/11 |
| 2026-11-26 | 3 régions (vague 1) | Sol : vrai ou faux BDES Wallonie (Q 08:30 + R 11:30) ; 4 points contrôlés sur l'attestation de sol (15:00) |
| 2026-11-27 | L'état du sol, un document par région (10:00) | Électricité : vrai ou faux RGIE fédéral (Q 11:00 + R 12:30) ; rapport conforme valable 25 ans (15:00) |
| 2026-11-28 | Black Friday -30 % (10:00) ; Rapport de démo Gent : 5 constats élevés (18:30) | Black Friday -30 % (11:30) ; Démo : budget 18,1–54,9 k€ (15:00) ; Démo : échéance label D 12/03/2032 (20:30) |
| 2026-11-29 | Fichiers acceptés : PDF, Word, photo, scan (10:00) ; Documents NL, rapport FR (18:30) | Vrai ou faux : photo analysée ? (Q 08:30 + R 11:30) ; Black Friday, encore 3 jours (15:00) |
| 2026-11-30 | Amiante : l'attestation signale de l'amiante, et maintenant ? (IG 10:00, FB 11:15) | Amiante : vrai ou faux maison 2005 en Flandre (Q 11:30 + R 13:00) ; Black Friday jusqu'à demain (15:00) |
| 2026-12-01 | Agents et agences (vague 1, texte relu : tarifs à jour) | Black Friday dernier jour (08:30) ; Vrai ou faux : essai 7 jours illimité ? (Q 11:30 + R 15:00) ; ~2 h de relecture vs 9,36–14,90 € par dossier (20:30) |
| 2026-12-02 | Électricité : installation non conforme, qui paie ? (10:00) | Vrai ou faux : documents impossibles à supprimer ? (Q 08:30 + R 11:30) ; Validation humaine (15:00) |
| 2026-12-03 | Ce que tu reçois : un rapport PDF pour décider (10:00) | Urbanisme : vrai ou faux, renseignements en Flandre (Q 08:30 + R 11:30) ; Offre de bienvenue -20 % (15:00) |
| 2026-12-04 | Urbanisme : ton extension a un permis en règle ? (IG 11:00, FB 11:45) | Vrai ou faux : quota reporté ? (Q 17:15 + R 18:30) ; Abonnements -5 % / -10 % (20:30) |
| 2026-12-05 | — (série préparée mais non programmée : demande d'autorisation restée sans réponse) | — |
| 2026-12-06 | 5 demandes à faire avant le compromis (10:00) ; Un score que tu peux vérifier (18:30) | Vrai ou faux : attestation de sol et parcelle (Q 08:30 + R 11:30) ; 1 dossier offert aux pros (15:00) |
| 2026-12-07 | — (déclenchement reçu seulement le 08/12 à 19:14) | — |
| 2026-12-08 | — (idem) | — |
| 2026-12-09 | PEB : même consommation, pas la même lettre (10:00) | PEB : vrai ou faux, un F/G empêche de vendre ? (Q 08:30 + R 11:30) ; Ré-analyse gratuite, échec non décompté (15:00) |
| 2026-12-10 | Documents selon le bien : copropriété, citerne, bail, plans et factures (10:00) | Vrai ou faux : indiquer soi-même la région ? (Q 08:30 + R 11:30) ; Premier rapport en moins de 2 min (15:00) |
| 2026-12-11 | Confidentialité : tes documents, c'est toi qui décides (10:00) | Vrai ou faux : abonnement obligatoire ? (Q 08:30 + R 11:30) ; Pack de 3 à 59 € pour comparer (15:00) |
| 2026-12-12 | Sol : une vieille citerne ? Regarde aussi le sol (10:00) | Vrai ou faux : bodemattest après la signature ? (Q 08:30 + R 11:30) ; Dossier NL, rapport FR (15:00) |
| 2026-12-13 | Amiante : 4 points vérifiés sur l'attestation (10:00) | Vrai ou faux : amiante obligatoire à Bruxelles ? (Q 08:30 + R 11:30) ; Chaque constat relié à sa page source (15:00) |
| 2026-12-14 | Électricité : 5 points vérifiés sur le rapport (10:00) | Vrai ou faux : non conforme = vente impossible ? (Q 08:30 + R 11:30) ; Échéance de 18 mois calculée (15:00) |
| 2026-12-15 | — (rien publié, voir incident) | — |
| 2026-12-16 | Urbanisme : 6 points vérifiés avant d'acheter (10:00) | Vrai ou faux : les renseignements, à moi de les chercher ? (Q 08:30 + R 11:30) ; Superficies contradictoires (15:00) |
| 2026-12-17 | Cas pratique : 185 m² dans l'acte, 240 m² dans le PEB (13:00) | Vrai ou faux : écart de surface = infraction ? (Q 13:30 + R 15:30) ; L'outil signale, tu décides (17:30) |
| 2026-12-18 | Agents et agences : formules Solo / Pro / Agence (10:00) | Vrai ou faux : les dossiers non utilisés passent au mois suivant ? (Q 08:30 + R 11:30) ; ~2 h de relecture vs 9,36–14,90 € par dossier (15:00) |
| 2026-12-19 | Documents de vente par région (10:00) ; Reel « Comment ça marche » (18:30) | Vrai ou faux : attestation du sol identique dans les 3 régions ? (Q 08:30 + R 11:30) ; Région détectée avec sa source (15:00) |
| 2026-12-20 | Prix particuliers : 39 € / 59 € / 89 €, aperçu gratuit (14:00) ; Reel « Cas 185/240 » (18:30) | Vrai ou faux : payer avant de voir ? (Q 13:00 + R 15:00) ; Un dossier = jusqu'à 25 documents (16:30) |
| 2026-12-21 | Reel « Électricité 18 mois » (18:30) seulement (série préparée mais non programmée, voir incident) | — |
| 2026-12-22 | Lire un constat : fait, inférence, risque, action (10:00) | Vrai ou faux : gravité élevée = problème certain ? (Q 08:30 + R 11:30) ; Scans et photos lus par OCR (15:00) |

Reels pilotes (visuels/reels/, IG + FB, 18:30) : 19/12 « Comment ça marche » ; 20/12 « Cas 185/240 » (FB → /demo) ; 21/12 « Électricité 18 mois » (FB → /guides/controle-electrique). Ne pas programmer d'autre contenu BIDD à 18:30 ces jours-là.


## En réserve

- (vide) Le post sol du 25/11 a été publié le 27/11.

## Incident et rattrapage

Du 11/11 (vers midi) au 13/11, Metricool a refusé toutes les publications (« You have reached your Metricool account limit »). La limite a été levée le 13/11 au soir.
Contenus manqués reprogrammés : story « Vérifie avant de signer » (13/11 à 23:10, publiée) ; amiante + stories sol et citerne (16/11) ; 4 stories PEB (17/11) ; électricité + 3 stories urbanisme (18/11) ; urbanisme (20/11) ; « Signe l'esprit tranquille » (21/11).
Pour la routine : en cas d'échec Metricool, vérifier d'abord les statuts ERROR des jours précédents (getScheduledPosts sur les jours passés) et les signaler.

Routine des 19, 20 et 21/11 : déclenchements reçus seulement le 22/11 à 19:13, sans contenu ajouté pour ces jours. Aucun statut ERROR côté BIDD du 19 au 22/11.
Le 23/11 : à cause de redémarrages du worker, les stories ont été décalées de 08:30/11:30 à 11:00/12:30.

Le 27/11 : à cause de redémarrages du worker, la série a été programmée le matin même. Les stories sont décalées à 11:00, 12:30 et 15:00.

Le 30/11 : la programmation a été interrompue par des redémarrages du worker. Le post FB et les stories ont été décalés (FB 11:15, stories 11:30, 13:00 et 15:00).

Le 04/12 : la routine du 03/12 au soir a été interrompue par des redémarrages du worker ; la série a été programmée le 04/12 entre 10:34 et 16:47, avec des horaires décalés.

Les 07 et 08/12 : les déclenchements des 06, 07 et 08/12 n'ont été reçus que le 08/12 à 19:14 ; rien n'a pu être programmé pour ces deux jours. La série du 09/12 a été programmée entre le 08/12 19:19 et le 09/12 09:49 (redémarrages du worker), aux horaires prévus.

Le 11/12 : la routine a été reçue à 19:13 mais la série du 12/12 n'a été programmée que vers 23:50 (redémarrages du worker), aux horaires prévus.

Le 15/12 : la routine du 14/12 au soir a été interrompue par des redémarrages du worker ; la série urbanisme préparée pour le 15/12 (visuels dans visuels/2026-12-15) n'a pu être programmée que le 15/12 vers 18:30. Rien n'a été publié pour BIDD le 15/12 ; la série a été reportée au 16/12, aux horaires habituels.

Le 17/12 : la routine du 16/12 au soir (visuels prêts à 19:14) a de nouveau été interrompue par un redémarrage du worker ; la série du 17/12 a été programmée le 17/12 vers 12:20, avec des horaires décalés (post 13:00, stories 13:30, 15:30 et 17:30). L'utilisateur a indiqué le 15/12 que l'abonnement Metricool n'est pas renouvelé : une solution de remplacement est à choisir.

Le 20/12 : la routine du 19/12 au soir (visuels prêts et poussés vers 19:30) a été interrompue par un redémarrage du worker ; la série du 20/12 a été programmée le 20/12 vers 12:22, avec des horaires décalés (stories 13:00, 15:00 et 16:30, post 14:00). Tout le contenu BIDD du 19/12 est publié, Reel compris.

Le 21/12 : la routine du 20/12 au soir a préparé et poussé les visuels du 21/12 (visuels/2026-12-21), mais le premier appel Metricool attendait une approbation au moment d'un redémarrage du worker et n'a pas été exécuté. Seul le Reel de 18:30 a été publié le 21/12. La série a été reprise telle quelle pour le 22/12 (programmée le 22/12 vers 01:40, aux horaires habituels).
