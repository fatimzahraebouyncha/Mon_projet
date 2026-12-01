# Tahanout — Votre activité, en toute clarté

Tahanout est un **assistant comptable privé pour petits commerçants et microentreprises**.
Il transforme les reçus, factures et ventes du quotidien en une comptabilité claire, un
tableau de bord lisible, des **états de synthèse** et un **dossier de financement**
présentable à une banque ou une institution de microfinance.

Application web statique (HTML / CSS / JavaScript, sans build ni backend), pensée pour un
usage simple sur téléphone comme sur ordinateur. L'interface est disponible en **français,
anglais et arabe**, avec la **devise de votre choix** (FCFA par défaut, MAD, EUR, USD, GHS,
NGN).

Chaque commerçant a **son propre compte et son propre espace comptable** : profil,
documents, photos, résultats OCR, opérations, clients, fournisseurs, dettes, paiements,
tableaux de bord et rapports. Un nouveau compte démarre **toujours vide**, et les données
de chaque compte sont **chiffrées avec son mot de passe** : un autre compte, même sur le
même navigateur, ne peut ni les voir ni les lire.

Un **assistant financier intégré** complète le tableau de bord : suivi des dettes et
créances, détection d'anomalies, prévision de trésorerie, recommandations et rapport
actualisé — d'abord avec un moteur local hors ligne, puis avec Claude (IA) quand une clé
API est connectée.

---

## Lancer l'application

Aucune installation n'est requise. Deux options :

**Option 1 — serveur local (recommandé)**

```bash
cd mon_projet
python -m http.server 4173
```

puis ouvrir <http://127.0.0.1:4173> dans le navigateur.

**Option 2 — ouverture directe**

Double-cliquer sur `index.html`. L'application fonctionne aussi en `file://`
(la reconnaissance de texte (OCR) et les polices en ligne peuvent alors être limitées,
voir « Limites »).

À l'ouverture, deux choix : **créer un compte local** (e-mail ou téléphone + mot de passe)
ou **tester le mode démo** avec le profil fictif d'Awa Diallo. Les comptes, la session et
les données restent dans le navigateur ; il n'y a ni serveur d'authentification ni
synchronisation entre appareils.

---

## Ce que fait l'application

| Fonction | Description |
| --- | --- |
| **Vue d'ensemble** | Encaissements, dépenses, bénéfice net, trésorerie estimée, graphique 3/6 mois, activité récente, conseil du jour. |
| **Assistant IA** | Copilote financier : dettes & créances avec échéances, détection d'anomalies, prévision de trésorerie à 45 jours, recommandations concrètes, rapport financier actualisé, analyse et questions libres avec Claude (option). |
| **Transactions** | Journal complet : ajout, modification, suppression, recherche, filtres (type, période), pagination. |
| **Scanner un reçu** | Photo/upload d'un reçu ou d'une facture, extraction automatique (IA Claude ou OCR Tesseract.js en secours) : date, fournisseur, montant, TVA, type de document, moyen de paiement — puis validation en un écran. |
| **Documents** | Tous les justificatifs classés, avec aperçu du reçu, TVA, statut de vérification et lien vers l'opération associée. |
| **Clients & fournisseurs** | Fiches clients et fournisseurs, ce qu'ils vous doivent et ce que vous leur devez, paiements partiels ou complets, moyen de paiement, retards, totaux par moyen de paiement. |
| **Rapport** | Synthèse financière par période (mois, 30 jours, trimestre, semestre) : chiffres clés, analyse rédigée, copie du résumé, impression PDF. |
| **Financement** | Score de préparation au crédit (0–100), détail des critères, checklist des pièces, simulateur de prêt (montant, durée, mensualité), aperçu et impression du dossier. |
| **Paramètres** | Profil de l'entreprise, compte local (déconnexion), langue et devise, préférences, connexion de l'assistant IA, export JSON/CSV, réinitialisation ou suppression des opérations. |

## Comptes, espaces privés et sécurité

Rien n'est envoyé à un serveur : chaque espace vit dans le navigateur de son propriétaire.
Le cloisonnement ne se limite pas à l'affichage, il est appliqué au **niveau du stockage**.

- **Un compte = un identifiant unique** (`user_…`), un e-mail ou un téléphone et un mot de
  passe (6 caractères minimum), haché et salé avec **PBKDF2-SHA-256**. Aucun mot de passe
  n'est stocké en clair.
- **Un espace chiffré par compte** : toutes les données du compte (profil, opérations,
  documents et photos, résultats OCR, clients, fournisseurs, dettes, paiements, réglages)
  sont compressées puis chiffrées en **AES-GCM 256 bits** avec une clé dérivée du mot de
  passe (PBKDF2, sel propre au compte) avant d'être écrites dans `sika.data.<userId>`.
  La clé API Anthropic du compte est chiffrée de la même façon (`sika.ai.<userId>`) et
  n'apparaît jamais dans les exports. Voir `vault.js`.
- **Aucune confiance dans les identifiants** : modifier la session, un identifiant de
  document, de fiche ou de compte ne donne accès à rien — sans la clé du bon compte, ses
  données restent illisibles. Toutes les recherches, filtres, calculs, rapports et exports
  partent uniquement des données déchiffrées du compte connecté.
- **Nouveau compte = espace vide** : aucune donnée existante (ancienne version, démo,
  autres comptes) n'y est rattachée. L'accueil affiche « Bienvenue dans votre espace
  comptable. », les documents « Vous n'avez pas encore importé de documents. », et aucun
  état de synthèse n'est généré tant qu'il n'y a pas de données. Les documents d'exemple du
  scanner ne s'affichent qu'en mode démo.
- **Session** : la clé du compte reste en mémoire et, pour survivre au rechargement de
  l'onglet, dans le stockage de session de l'onglet. Fermer l'onglet ou se déconnecter
  l'efface : le mot de passe est alors redemandé.
- **Déconnexion** (Paramètres → Compte) : clé, session, écrans, fenêtres, conversation avec
  l'IA, analyse en cours, image scannée, filtres et clé API sont effacés de la page avant
  qu'un autre compte puisse se connecter.
- **Comptes existants (migration)** : les comptes créés avant cette version gardent toutes
  leurs données. À leur première connexion, leur clé est créée et leurs données sont
  chiffrées immédiatement. Les données de l'ancienne version **mono-utilisateur**
  (`sika.app.v1`), qu'on ne peut pas attribuer de façon fiable à une personne, ne sont plus
  rattachées automatiquement au premier compte créé (c'était la cause des données
  « étrangères » visibles par un nouveau compte) : elles restent isolées dans le
  navigateur, sans être supprimées ni affichées. Les clés de stockage gardent leur
  préfixe historique `sika.` pour que les comptes existants retrouvent leurs données.
- **Onboarding** : à la première connexion, l'utilisateur renseigne le nom de la boutique,
  le gérant, le téléphone, la ville, le pays, la devise, la trésorerie de départ et la
  langue. Tout reste modifiable dans **Paramètres**.
- **Langues** : français, anglais et arabe (interface en RTL pour l'arabe). La darija n'est
  plus proposée ; un compte qui l'utilisait passe automatiquement à l'arabe.
- **Devise** : FCFA, MAD, EUR, USD, GHS ou NGN. Les montants gardent leurs centimes
  (12,50 MAD s'affiche 12,50).

- **Code de récupération** : à la création du compte (ou à la première connexion d'un compte
  existant), l'application affiche une seule fois un code du type `TM-7K2P-9QXA-4MFD-8HRT`.
  En cas d'oubli : **Mot de passe oublié ?** → identifiant + code → nouveau mot de passe ;
  toutes les données sont conservées et un nouveau code est donné (l'ancien ne fonctionne
  plus). Techniquement, la clé de données du compte est verrouillée deux fois : par le mot
  de passe et par le code.
- **Changer le mot de passe** et **créer un nouveau code** : Paramètres → Compte.
- **Sauvegarde** : Paramètres → Mes données → exporter (fichier JSON) puis **Importer une
  sauvegarde** sur un autre appareil ou un autre compte. Le fichier contient toutes les
  données en clair : à garder en lieu sûr.

> **Limite à connaître** : sans le mot de passe **et** sans le code de récupération, les
> données ne peuvent pas être récupérées (il n'y a pas de serveur). Pour une utilisation
> quotidienne par de vrais commerçants, l'étape suivante serait des comptes en ligne avec une
> base de données (par exemple Supabase) : réinitialisation par e-mail, accès depuis
> plusieurs appareils et sauvegarde en ligne.

## Clients, fournisseurs et paiements

- **Fiches** clients et fournisseurs : nom, téléphone, e-mail, note.
- **À recevoir** (un client vous doit) et **à payer** (vous devez à un fournisseur), avec
  échéance ; chaque ligne est reliée à sa fiche.
- **Paiements partiels ou complets** avec date et **moyen de paiement** (espèces, carte
  bancaire, virement, chèque, Mobile Money, autre). Chaque paiement crée l'opération
  correspondante dans le journal (encaissement ou dépense) : la trésorerie et les rapports
  en tiennent compte. Supprimer le paiement, ou son opération dans le journal, remet le
  reste à régler à jour.
- Vue d'ensemble : ce que les clients vous doivent, ce que vous devez aux fournisseurs,
  échéances en retard, totaux encaissés et payés par moyen de paiement sur le mois.

### Assistant IA

L'assistant fonctionne en **deux niveaux** :

1. **Moteur local (par défaut, sans clé, 100 % hors ligne)** — il suit les dettes et
   créances avec leurs échéances (ajout, modification, règlement en un clic),
   détecte les anomalies (doublons possibles, montants inhabituels, justificatifs
   manquants, échéances en retard), projette la trésorerie à 45 jours à partir du
   rythme récent et des échéances, produit des recommandations chiffrées et rédige
   un rapport financier complet (situation, évolution, vigilances, échéances,
   recommandations, informations manquantes pour le dossier). Le rapport se copie
   et s'imprime en PDF.

2. **IA Claude (optionnel)** — dans **Paramètres → Assistant IA**, collez une clé API
   Anthropic (`sk-ant-…`, créée sur <https://console.anthropic.com>). La clé est
   stockée **uniquement dans le navigateur, pour le compte connecté** (clé de stockage
   `sika.ai.<userId>`, jamais incluse dans les exports). Une fois connecté :
   - **Analyser avec l'IA** : Claude lit le résumé de vos chiffres et identifie les
     risques et priorités.
   - **Rédiger avec l'IA** : un rapport financier prêt à présenter à une banque.
   - **Poser une question** : dialogue dans la langue de l'interface (« Vais-je pouvoir
     payer le loyer cette semaine ? »), l'assistant répond avec vos données réelles et
     votre devise.
   - **Lecture des reçus par l'IA** : quand l'IA est activée, une photo de reçu est
     analysée par Claude (modèle multimodal) pour une extraction plus fiable que
     l'OCR classique ; en cas d'échec, la lecture locale reprend automatiquement.

> **Confidentialité** : sans IA, rien ne quitte l'appareil. Avec l'IA, seul un résumé
> de votre activité (ou la photo du reçu au moment du scan) est envoyé à
> Anthropic — jamais vos autres documents. Une clé committée dans le code serait
> publique : ne l'écrivez jamais dans un fichier du dépôt, collez-la dans l'application.

### Flux de scan
1. Onglet **Scanner un reçu** → bouton *Choisir une photo* (ou *Prendre une photo*).
   Avec l'IA activée, la photo passe par Claude ; sinon, OCR local Tesseract.js.
2. Sans photo sous la main, trois **exemples** (grossiste, vente, transport) montrent le
   parcours complet avec une extraction pré-remplie.
3. L'écran d'extraction permet de corriger chaque champ avant d'ajouter l'opération à la
   comptabilité. Le document est alors classé automatiquement dans **Documents**.

### Dossier de financement

Le score (0–100) combine cinq critères visibles : historique, régularité des revenus,
rentabilité, documentation et capacité de remboursement. La checklist (identité, Mobile
Money, local, registre…) fait évoluer le score en direct, et le simulateur affiche la
mensualité estimée (taux annuel indicatif de 9 %). L'aperçu du dossier s'imprime en PDF
via l'impression du navigateur.

---

## Mode démonstration

- Accessible depuis l'écran d'accueil avec **Tester en mode démo**. C'est un espace
  séparé (`sika.data.demo`) : il ne crée pas de compte et ne partage aucune donnée avec
  les comptes réels.
- Profil fictif : **Épicerie Chez Awa** (Awa Diallo, Abidjan), 6 mois d'opérations,
  3 documents scannés liés à des transactions, 3 dettes et 3 créances (dont une en
  retard) pour illustrer l'assistant.
- Une bannière **Mode démo** reste visible en haut de l'application.
- **Paramètres → Mes données → Réinitialiser la démo** restaure le jeu d'origine.
  **Quitter la démo** ramène à l'écran de connexion, onglet *Créer un compte*.
- Toutes les données sont **locales** (`localStorage` du navigateur). Rien n'est envoyé
  sur un serveur, sauf si vous activez l'IA.

---

## Déploiement

### GitHub + Streamlit Community Cloud (recommandé)

Le dépôt contient `streamlit_app.py` : un point d'entrée qui sert l'application
statique dans une iframe Streamlit (les fichiers HTML/CSS/JS restent la source de
vérité, rien n'est dupliqué).

1. Pousser le dépôt :

   ```bash
   git init
   git add .
   git commit -m "Tahanout — prototype"
   git branch -M main
   git remote add origin https://github.com/<compte>/Mon_projet.git
   git push -u origin main
   ```

2. Sur <https://share.streamlit.io> : *Create app* → choisir le dépôt `Mon_projet`,
   la branche `main`, puis **Main file path : `streamlit_app.py`** → *Deploy*.
   `requirements.txt` installe Streamlit automatiquement.

3. Tester en local avant de déployer :

   ```bash
   streamlit run streamlit_app.py
   ```

> **Comptes et données sur Streamlit** : l'application est servie dans une iframe et
> utilise le `localStorage` du navigateur du visiteur. Chaque visiteur a donc ses propres
> comptes locaux ; rien n'est partagé entre visiteurs ni stocké sur le serveur Streamlit.
> Vider les données du navigateur efface les comptes et l'historique.

### Hébergement statique (alternative sans Python)

L'application fonctionne telle quelle sur GitHub Pages, Netlify, Vercel, etc.
(GitHub Pages : *Settings → Pages → Deploy from branch → main / root*).

---

## Streamlit et sessions

`streamlit_app.py` se contente de lire les fichiers du projet et de les servir dans un
composant HTML. Il ne lit, ne stocke et ne met en cache **aucune donnée d'utilisateur** :
pas de base de données, pas de `st.session_state` ni de `st.cache_data`/`st.cache_resource`
contenant des données comptables, pas de fichiers temporaires. Le traitement des documents
et l'OCR s'exécutent dans le navigateur de chaque commerçant. Deux personnes qui ouvrent
l'application en même temps n'ont donc rien en commun côté serveur.

## Corrections de la version 2.0

Erreurs de logique identifiées et corrigées (les formules comptables existantes ne sont
pas modifiées) :

1. **Données d'un autre utilisateur visibles** : le premier compte créé sur un navigateur
   récupérait automatiquement les anciennes données mono-utilisateur. Supprimé.
2. **Données lisibles par tous les comptes du navigateur** : elles étaient stockées en
   clair et une session modifiée suffisait pour ouvrir un autre compte. Chiffrement par
   compte ajouté.
3. **Montants arrondis à l'unité** : les dettes et les montants lus par OCR ou par l'IA
   perdaient leurs centimes (4 166,67 → 4 167), et l'affichage arrondissait 12,50 à 13.
4. **OCR** : un total entre 1 900 et 2 100 (ex. 2 000,00 MAD) était ignoré car pris pour une
   année, et tout montant inférieur à 100 était ignoré quelle que soit la devise.
5. **TVA non extraite** : elle est désormais lue (montant et taux), modifiable et
   enregistrée avec le document.
6. **États de synthèse sans données** : le rapport, le dossier de financement et le
   rapport de l'assistant étaient générés avec des zéros pour un nouveau compte (note de
   qualité des données affichée à 6,1/10 sans aucune donnée). Ils ne sont plus générés tant
   qu'aucune opération n'existe.
7. **Erreurs de formulaire invisibles** dans la fenêtre des dettes et créances.
8. « Tous vérifiés » s'affichait même quand des documents restaient à vérifier.

## Version 2.4

- **Nouveau nom : Tahanout** (anciennement TrackMoney). Les comptes et les données existants
  ne changent pas, et les sauvegardes exportées depuis TrackMoney s'importent toujours.
- Les nouveaux codes de récupération commencent par `TH-` ; les anciens codes `TM-` restent valables.

## Version 2.3

- **Couleurs** : rose, jaune et noir (barre latérale rose, plus de marron ni de bloc vert).
- **Lecture des factures** : l'OCR lit maintenant la photo d'origine jusqu'à 2200 px (au lieu
  d'une copie à 1050 px, illisible pour une facture A4). Le total est pris sur la ligne
  « TTC / à payer » et vérifié avec HT + TVA ; les dates d'échéance ou de facture initiale
  sont écartées ; les émetteurs connus (Maroc Telecom, inwi, RADEEMA, Lydec…) donnent le nom
  et la catégorie. Vérifié sur une facture d'eau, une facture Maroc Telecom, une quittance
  de loyer et une facture d'avoir (enregistrée comme revenu « Autre revenu »).

## Version 2.2

- **Nouveau style** : couleurs plus franches (crème, framboise, jaune, sauge), titres en
  Bricolage Grotesque, moins de textes d'accompagnement. Tout est dans `theme.css`, chargé
  après les autres feuilles : le supprimer suffit pour revenir à l'ancien look.
- **Assistant** : il répond toujours, même sans clé Claude. Sans clé, il utilise un guide
  intégré (`helpdesk.js`) : comment faire dans l'app (scanner, paiements, TVA, export,
  mot de passe oublié…), vos chiffres (bénéfice du mois, qui vous doit, ce que vous devez) et
  des conseils de gestion simples. Avec une clé, Claude reçoit le même guide.
- **Scan de démo** : un total sous 100 (ex. « TOTAL 18,00 MAD ») était ignoré en FCFA. Corrigé.

## Limites du prototype

- **Extraction des reçus** : avec l'IA activée, la photo passe par Claude (excellent taux de
  lecture) ; sans clé, l'application utilise Tesseract.js (chargé depuis un CDN) et bascule
  en **saisie manuelle assistée** hors ligne. Les trois exemples restent disponibles et leur
  extraction est simulée côté application.
- **Comptes locaux** : inscription et connexion propres au navigateur, données chiffrées
  avec le mot de passe. Il n'y a ni récupération de mot de passe, ni vérification
  d'e-mail/SMS, ni synchronisation entre appareils. Vider le stockage du navigateur efface
  les comptes et les données.
- **Clé API côté navigateur** : c'est un choix de prototype assumé (aucun backend). La clé
  reste sur l'appareil et la conversation part directement vers Anthropic, mais pour une
  vraie mise en production il faudrait un petit serveur qui garde la clé côté serveur.
- **Pas de backend** : pas de synchronisation entre appareils, pas de sauvegarde cloud.
  Vider les données du navigateur efface l'historique, les comptes et la clé IA.
- **Traductions** : l'interface est traduite par correspondance de textes. Les contenus
  générés dynamiquement (phrases de synthèse, rapports) restent en français ; l'IA Claude
  répond, elle, dans la langue choisie.
- **Impression PDF** : l'export passe par la boîte d'impression du navigateur
  (« Enregistrer en PDF »).
- **Simulateur indicatif** : mensualités calculées localement, à titre pédagogique.
- L'interface cible un usage mobile en priorité ; le bureau est également pris en charge.

## Pistes de production

1. **Clé API côté serveur** : un petit proxy (Streamlit, FastAPI…) garde la clé Anthropic
   hors du navigateur et journalise les appels — prérequis pour un usage public.
2. **OCR fiable** : généraliser la lecture multimodale des reçus avec validation humaine
   des champs extraits (déjà en place côté écran de vérification).
3. **Backend et comptes** : remplacer l'authentification locale par des comptes serveur
   (API sécurisée, base de données, vérification téléphone/e-mail, récupération de mot de
   passe, chiffrement des justificatifs, sauvegarde automatique et synchronisation).
4. **Paiements et open banking** : rapprochement automatique avec le Mobile Money et les
   relevés bancaires pour enrichir le score.
5. **Dossier de crédit partageable** : export PDF signé, lien sécurisé à durée limitée pour
   l'institution financière.
6. **Conformité** : consentement, journal d'accès, durée de conservation des pièces.

---

## Structure du projet

```
mon_projet/
├── index.html      # accueil, onboarding, 9 pages, dialogues, sprite d'icônes
├── styles.css      # design system de base, sidebar, KPI, graphiques
├── pages.css       # transactions, scanner, documents
├── screens.css     # rapport, financement, assistant IA, paramètres, responsive, impression
├── auth.css        # écran d'accueil, onboarding, bannière démo, overrides RTL
├── theme.css       # thème : rose, jaune, noir, typographie, animations légères
├── i18n.js         # dictionnaires FR/EN/AR et moteur de traduction DOM
├── vault.js        # coffre-fort par compte : clé dérivée du mot de passe, chiffrement AES-GCM
├── partners.js     # clients, fournisseurs, dettes, paiements et moyens de paiement
├── helpdesk.js     # guide de l'assistant : réponses sans clé IA, conseils de gestion
├── app.js          # logique : comptes, espace chiffré par utilisateur, démo, IA, vues, OCR
├── streamlit_app.py# point d'entrée Streamlit (inline l'app statique)
├── requirements.txt
└── README.md
```

Application : **Tahanout 2.4.0** · comptes chiffrés et isolés, trois langues, devise au choix,
clients & fournisseurs, données de démonstration relatives à la date du jour.
