# Sika — Votre activité, en toute clarté

Sika est un prototype d'**identité financière pour petits commerçants et microentreprises**.
L'idée : transformer les reçus, factures et ventes du quotidien en une comptabilité claire,
un tableau de bord lisible et un **dossier de financement** présentable à une banque ou une
institution de microfinance.

Application web statique (HTML / CSS / JavaScript, sans build ni backend), pensée pour un
usage simple sur téléphone comme sur ordinateur. L'interface est disponible en **français,
anglais, arabe et darija marocaine**, avec la **devise de votre choix** (FCFA par défaut,
MAD, EUR, USD, GHS, NGN). Chaque commerçant crée son propre **compte local** et retrouve
un espace isolé : transactions, documents, dettes, créances et synthèses ne sont jamais
mélangés entre deux comptes du même navigateur.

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
| **Scanner un reçu** | Photo/upload d'un reçu ou d'une facture, extraction automatique (IA Claude ou OCR Tesseract.js en secours), puis validation en un écran. |
| **Documents** | Tous les justificatifs classés, avec aperçu du reçu, statut de vérification et lien vers l'opération associée. |
| **Rapport** | Synthèse financière par période (mois, 30 jours, trimestre, semestre) : chiffres clés, analyse rédigée, copie du résumé, impression PDF. |
| **Financement** | Score de préparation au crédit (0–100), détail des critères, checklist des pièces, simulateur de prêt (montant, durée, mensualité), aperçu et impression du dossier. |
| **Paramètres** | Profil de l'entreprise, compte local (déconnexion), langue et devise, préférences, connexion de l'assistant IA, export JSON/CSV, réinitialisation ou suppression des opérations. |

## Comptes, onboarding et isolation

- **Inscription** : e-mail ou téléphone + mot de passe (6 caractères minimum). Le mot de
  passe est salé et haché avec **PBKDF2-SHA-256** via Web Crypto (repli FNV itéré si
  Web Crypto est indisponible). Aucun mot de passe en clair n'est stocké.
- **Connexion et session** : session locale (`sika.session.v1`), restaurée au rechargement.
  La déconnexion se fait dans **Paramètres → Compte**.
- **Onboarding** : à la première connexion, l'utilisateur renseigne le nom de la boutique,
  le gérant, le téléphone, la ville, le pays, la devise, la trésorerie de départ et la
  langue. Tout reste modifiable dans **Paramètres**.
- **Isolation** : chaque compte écrit dans sa propre clé `sika.data.<userId>`. Le mode
  démo utilise `sika.data.demo`. Transactions, documents, dettes, créances et synthèses
  ne sont jamais partagés entre deux comptes. La clé IA est également propre au compte
  (`sika.ai.<userId>`).
- **Migration** : au premier compte créé sur un navigateur qui contient encore l'ancienne
  version mono-utilisateur (`sika.app.v1`), les données et l'ancienne clé IA
  (`sika.ai.v1`) sont rattachées à ce compte, puis les clés historiques sont supprimées.
- **Langues** : sélecteur sur l'écran d'accueil, dans l'onboarding et dans **Paramètres**.
  Le français est la langue source ; les textes de l'interface sont traduits, les données
  saisies ne le sont pas. L'arabe et la darija passent l'interface en **RTL** (barre
  latérale à droite sur grand écran).
- **Devise** : FCFA, MAD, EUR, USD, GHS ou NGN. Le symbole s'applique aux montants, aux
  formulaires, aux exports CSV et aux consignes données à l'IA.

> **Sécurité** : c'est une authentification de **prototype local**, pas un compte serveur.
> Les mots de passe sont hachés, mais les données restent lisibles dans le `localStorage`
> par une personne qui contrôle le navigateur. Pour une mise en production, déplacer
> l'authentification, le chiffrement et les données côté serveur.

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
   git commit -m "Sika — prototype"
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

## Limites du prototype

- **Extraction des reçus** : avec l'IA activée, la photo passe par Claude (excellent taux de
  lecture) ; sans clé, l'application utilise Tesseract.js (chargé depuis un CDN) et bascule
  en **saisie manuelle assistée** hors ligne. Les trois exemples restent disponibles et leur
  extraction est simulée côté application.
- **Comptes locaux** : inscription et connexion propres au navigateur, mot de passe haché
  localement. Il n'y a ni récupération de mot de passe, ni vérification d'e-mail/SMS, ni
  synchronisation entre appareils. Vider le stockage du navigateur efface les comptes et
  les données. Ce n'est **pas** une authentification de production.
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
├── index.html      # accueil, onboarding, 8 pages, dialogues, sprite d'icônes
├── styles.css      # design system (thème forêt/crème/ambre), sidebar, KPI, graphiques
├── pages.css       # transactions, scanner, documents
├── screens.css     # rapport, financement, assistant IA, paramètres, responsive, impression
├── auth.css        # écran d'accueil, onboarding, bannière démo, overrides RTL
├── i18n.js         # dictionnaires FR/EN/AR/Darija et moteur de traduction DOM
├── app.js          # logique : comptes locaux, état par utilisateur, démo, IA, vues, OCR
├── streamlit_app.py# point d'entrée Streamlit (inline l'app statique)
├── requirements.txt
└── README.md
```

Application : **Sika 1.2.2** · comptes locaux, quatre langues, devise au choix et données
de démonstration relatives à la date du jour.
