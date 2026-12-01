/* =========================================================
   TrackMoney — internationalisation (FR, EN, AR)
   Le français est la langue source. Les textes du DOM sont
   traduits par correspondance exacte ; les textes dynamiques
   passent par tr()/trf(). Les données saisies par l'utilisateur
   ne sont jamais modifiées.
   ========================================================= */
'use strict';

(function () {
  const LANGUAGE_KEY = 'sika.lang.v1';

  const LANGUAGES = {
    fr: { label: 'Français', native: 'Français', locale: 'fr-FR', dir: 'ltr' },
    en: { label: 'English', native: 'English', locale: 'en-GB', dir: 'ltr' },
    ar: { label: 'العربية', native: 'العربية', locale: 'ar-MA', dir: 'rtl' }
  };

  const EN = {
    'Pilotage': 'Management',
    'Vue d’ensemble': 'Overview',
    'Assistant IA': 'AI Assistant',
    'Transactions': 'Transactions',
    'Documents': 'Documents',
    'Outils': 'Tools',
    'Scanner un reçu': 'Scan a receipt',
    'Rapports': 'Reports',
    'Financement': 'Financing',
    'Paramètres': 'Settings',
    'Gérante': 'Manager',
    'Compte commerçant': 'Merchant account',
    'Données privées': 'Private data',
    'Analyser un document': 'Analyze a document',
    'Notifications': 'Notifications',
    'Voir tous mes documents': 'View all my documents',
    'Accueil': 'Home',
    'Opérations': 'Transactions',
    'Scanner': 'Scan',
    'Assistant': 'Assistant',
    'Dossier': 'File',
    'Un doute sur vos chiffres ?': 'Unsure about your numbers?',
    'Scannez vos reçus au fil de la journée. TrackMoney fait le tri.': 'Scan your receipts throughout the day. TrackMoney sorts them out.',
    'Fermer le menu': 'Close menu',
    'Ouvrir le menu': 'Open menu',
    'Ouvrir les paramètres': 'Open settings',
    'Ouvrir le profil': 'Open profile',
    'Voir les notifications': 'View notifications',
    'Fermer les notifications': 'Close notifications',
    'Fermer': 'Close',
    'Aujourd’hui': 'Today',
    'Aujourd\'hui': 'Today',
    'Demain': 'Tomorrow',
    'Hier': 'Yesterday',
    'Cette semaine': 'This week',
    'Ce mois': 'This month',
    'Mois précédent': 'Previous month',
    '30 derniers jours': 'Last 30 days',
    'Trimestre': 'Quarter',
    'Semestre': 'Half-year',
    'Toutes les périodes': 'All periods',
    'Tous les types': 'All types',
    'Toutes les opérations': 'All transactions',
    'Ajouter': 'Add',
    'Ajouter une transaction': 'Add a transaction',
    'Enregistrer': 'Save',
    'Annuler': 'Cancel',
    'Supprimer': 'Delete',
    'Modifier': 'Edit',
    'Exporter': 'Export',
    'Imprimer': 'Print',
    'Copier': 'Copy',
    'Rechercher': 'Search',
    'Réinitialiser': 'Reset',
    'Choisir une photo': 'Choose a photo',
    'Prendre une photo': 'Take a photo',
    'Recommencer': 'Start over',
    'Valider': 'Confirm',
    'Charger plus': 'Load more',
    'Voir tout': 'View all',
    'Tout afficher': 'Show all',
    'Encaissements': 'Income',
    'Dépenses': 'Expenses',
    'Bénéfice net': 'Net profit',
    'Trésorerie estimée': 'Estimated cash',
    'Activité récente': 'Recent activity',
    'Voir toutes les opérations': 'View all transactions',
    'Conseil de TrackMoney': 'TrackMoney’s tip',
    'Journal de caisse': 'Cash journal',
    'Rechercher une opération…': 'Search a transaction…',
    'Aucune opération': 'No transactions',
    'Date': 'Date',
    'Type': 'Type',
    'Catégorie': 'Category',
    'Libellé': 'Description',
    'Montant': 'Amount',
    'Moyen de paiement': 'Payment method',
    'Source': 'Source',
    'Exporter en CSV': 'Export as CSV',
    'Tous les documents': 'All documents',
    'Scanner un document': 'Scan a document',
    'Importer un document': 'Import a document',
    'Vérifiez l’extraction': 'Check the extraction',
    'Ajouter au journal': 'Add to journal',
    'Rapport financier': 'Financial report',
    'Dossier de financement': 'Financing file',
    'Score de financement': 'Financing score',
    'Votre copilote financier.': 'Your financial copilot.',
    'Alertes & anomalies': 'Alerts & anomalies',
    'Tout est net': 'All clear',
    'Trésorerie prévisionnelle · 45 jours': 'Cash forecast · 45 days',
    'Dettes & créances': 'Debts & receivables',
    'Recommandations': 'Recommendations',
    'Rapport financier actualisé': 'Updated financial report',
    'Poser une question à TrackMoney': 'Ask TrackMoney a question',
    'Analyser avec l’IA': 'Analyze with AI',
    'Rédiger avec l’IA': 'Write with AI',
    'Imprimer le rapport': 'Print report',
    'Envoyer': 'Send',
    'À recevoir': 'To receive',
    'À payer': 'To pay',
    'En retard': 'Overdue',
    'Actif': 'Active',
    'Votre espace': 'Your space',
    'Profil de l’entreprise': 'Business profile',
    'Nom du commerce': 'Business name',
    'Nom du gérant': 'Owner name',
    'Téléphone': 'Phone',
    'Ville': 'City',
    'Pays': 'Country',
    'Trésorerie de départ': 'Opening balance',
    'Enregistrer le profil': 'Save profile',
    'Préférences': 'Preferences',
    'Notifications et rappels': 'Notifications and reminders',
    'Tri automatique des reçus': 'Automatic receipt sorting',
    'Analyses et conseils': 'Insights and tips',
    'Mes données': 'My data',
    'Exporter toutes mes données': 'Export all my data',
    'Exporter le journal de caisse': 'Export the cash journal',
    'Réinitialiser l’application': 'Reset the app',
    'Assistant IA (Claude)': 'AI Assistant (Claude)',
    'Tester la connexion': 'Test connection',
    'Charger les modèles': 'Load models',
    'Enregistrer la clé': 'Save key',
    'Retirer la clé': 'Remove key',
    'Modèle utilisé': 'Model',
    'Clé API Anthropic': 'Anthropic API key',
    'Compte': 'Account',
    'Se déconnecter': 'Sign out',
    'Changer de compte': 'Switch account',
    'Langue': 'Language',
    'Langue de l’application': 'App language',
    'Devise': 'Currency',
    'Devise et montants': 'Currency and amounts',
    'Connecté en tant que': 'Signed in as',
    'Mode démo': 'Demo mode',
    'Quitter la démo': 'Exit demo',
    'Bienvenue': 'Welcome',
    'Connexion': 'Sign in',
    'Se connecter': 'Sign in',
    'Créer un compte': 'Create an account',
    'E-mail ou téléphone': 'Email or phone',
    'Mot de passe': 'Password',
    'Confirmer le mot de passe': 'Confirm password',
    'C’est parti': 'Get started',
    'Créer mon compte': 'Create my account',
    'Tester en mode démo': 'Try demo mode',
    'ou': 'or',
    'La clarté financière, pour chaque commerce.': 'Financial clarity for every business.',
    'Transformez vos reçus et vos ventes en une comptabilité claire, un suivi de trésorerie et un dossier de financement crédible.': 'Turn your receipts and sales into clear bookkeeping, cash-flow tracking and a credible financing file.',
    'Scanner vos reçus en quelques secondes': 'Scan your receipts in seconds',
    'Suivre ventes, dépenses, dettes et créances': 'Track sales, expenses, debts and receivables',
    'Préparer un dossier de financement solide': 'Prepare a solid financing file',
    'Vos données restent sur cet appareil.': 'Your data stays on this device.',
    'Présentez-nous votre commerce.': 'Tell us about your business.',
    'Nom de la boutique': 'Shop name',
    'Créer mon espace': 'Create my space',
    'Vous pourrez modifier ces informations dans les paramètres.': 'You can change this information in settings.',
    'Identifiant déjà utilisé.': 'This identifier is already in use.',
    'Identifiant ou mot de passe incorrect.': 'Incorrect identifier or password.',
    'Mot de passe trop court (6 caractères minimum).': 'Password too short (6 characters minimum).',
    'Les mots de passe ne correspondent pas.': 'Passwords do not match.',
    'Indiquez un e-mail ou un numéro de téléphone valide.': 'Enter a valid email or phone number.',
    'Renseignez le nom de la boutique, la ville et le pays.': 'Fill in the shop name, city and country.',
    'La connexion sécurisée est indisponible dans ce navigateur.': 'Secure sign-in is unavailable in this browser.',
    'Compte introuvable. Créez un compte.': 'Account not found. Create an account.',
    'Impossible de créer le compte.': 'Unable to create the account.',
    'Création impossible': 'Unable to create account',
    'Connexion impossible': 'Unable to sign in',
    'Connexion réussie': 'Signed in',
    'Compte créé': 'Account created',
    'Votre espace commerçant est prêt.': 'Your merchant space is ready.',
    'Bon retour sur TrackMoney.': 'Welcome back to TrackMoney.',
    'Mode démo activé': 'Demo mode enabled',
    'Explorez TrackMoney avec les données d’Awa Diallo.': 'Explore TrackMoney with Awa Diallo’s data.',
    'Données importées': 'Data imported',
    'Vos anciennes données locales ont été rattachées à ce compte.': 'Your previous local data has been linked to this account.',
    'Bienvenue sur TrackMoney': 'Welcome to TrackMoney',
    'Se connecter à votre espace': 'Sign in to your space',
    'Accédez à vos chiffres, vos documents et votre dossier.': 'Access your numbers, documents and financing file.',
    'Créez votre espace commerçant': 'Create your merchant space',
    'Quelques secondes suffisent pour commencer.': 'It only takes a few seconds to get started.',
    'Prototype local : vos comptes et vos données restent dans ce navigateur.': 'Local prototype: your accounts and data stay in this browser.',
    'Les comptes sont locaux à ce navigateur.': 'Accounts are local to this browser.',
    'Réinitialiser la démo': 'Reset the demo',
    'Restaurer les données de démonstration': 'Restore the demo data',
    'Effacer mes opérations': 'Clear my transactions',
    'Conserver mon profil, effacer les opérations': 'Keep my profile, clear the transactions',
    'Votre profil, vos préférences et la gestion de vos données locales.': 'Your profile, preferences and local data management.',
    'Le changement de langue est immédiat.': 'The language change is immediate.',
    'Choisissez la langue et la devise de votre espace.': 'Choose the language and currency for your space.',
    'Espace local et privé': 'Local and private space',
    'Vos transactions, documents et synthèses sont isolés par compte.': 'Your transactions, documents and summaries are isolated per account.',
    'Aucune donnée de démonstration n’est visible par un nouveau compte.': 'No demo data is visible to a new account.',
    'Une identité financière pour les petits commerces.': 'A financial identity for small businesses.',
    'Votre activité, en toute clarté': 'Your business, in full clarity',
    'Données fictives, stockées dans ce navigateur.': 'Fictional data, stored in this browser.',
    'Votre session et vos données locales.': 'Your session and local data.',
    'Données fictives — aucun compte réel': 'Fictional data — no real account',
    'Compte local': 'Local account',
    'Le changement de langue est immédiat. La devise s’applique à tous les montants et aux nouveaux exports.': 'The language change is immediate. The currency applies to all amounts and new exports.',
    'Ces informations personnalisent vos rapports, votre dossier de financement et la devise de vos montants.': 'This information personalizes your reports, financing file and the currency of your amounts.',
    'Connexion ou création de compte': 'Sign in or create an account',
    'Démo réinitialisée': 'Demo reset',
    'Opérations effacées': 'Transactions cleared',
    'Les données de démonstration ont été restaurées.': 'The demo data has been restored.',
    'Votre profil est conservé, vos opérations ont été supprimées.': 'Your profile is kept; your transactions have been deleted.',
    'Commerçant': 'Merchant',
    'Impossible de sauvegarder': 'Unable to save',
    'Le stockage du navigateur est saturé. Exportez vos données puis retirez un document.': 'Browser storage is full. Export your data, then remove a document.',
    'Démo': 'Demo',
    'Local': 'Local',
    'commerçant': 'merchant',
    'Ces informations apparaissent sur vos rapports et votre dossier.': 'This information appears on your reports and financing file.',
    'Adaptez le comportement de TrackMoney à votre quotidien.': 'Adapt TrackMoney’s behavior to your daily routine.',
    'Recevoir un rappel lorsqu’un justificatif manque.': 'Get a reminder when a receipt is missing.',
    'Classer automatiquement les documents par catégorie.': 'Automatically sort documents by category.',
    'Afficher l’œil de TrackMoney et les recommandations personnalisées.': 'Show TrackMoney’s insights and personalized recommendations.',
    'Exportez ou réinitialisez les informations stockées sur cet appareil.': 'Export or reset the information stored on this device.',
    'Fichier CSV compatible tableur': 'Spreadsheet-compatible CSV file',
    'Vos données ne quittent pas cet appareil. Pensez à exporter régulièrement votre journal.': 'Your data never leaves this device. Remember to export your journal regularly.',
    'Connectez votre clé Anthropic pour des analyses, un rapport rédigé et la lecture intelligente des reçus.': 'Connect your Anthropic key for analyses, a written report and smart receipt reading.',
    'Vos transactions, documents et synthèses sont isolés par compte. Aucune donnée de démonstration n’est visible par un nouveau compte.': 'Your transactions, documents and summaries are isolated per account. No demo data is visible to a new account.',
    'L’extraction et l’analyse fonctionnent directement dans votre navigateur.': 'Extraction and analysis run directly in your browser.',
    'Profil enregistré': 'Profile saved',
    'Vos informations sont à jour dans tous vos documents.': 'Your information is up to date in all your documents.',
    'Données exportées': 'Data exported',
    'Le fichier JSON contient vos opérations, documents et préférences.': 'The JSON file contains your transactions, documents and preferences.',
    'TrackMoney transforme les reçus, les ventes et les dépenses du quotidien en une comptabilité claire et en un dossier de financement crédible.': 'TrackMoney turns everyday receipts, sales and expenses into clear bookkeeping and a credible financing file.',
    'Bonjour, {name}': 'Good morning, {name}',
    'Bon après-midi, {name}': 'Good afternoon, {name}',
    'Bonsoir, {name}': 'Good evening, {name}',
    'Voici l’essentiel de {business}. Vos chiffres sont à jour et prêts à raconter votre activité.': 'Here is the essentials for {business}. Your figures are up to date and ready to tell your story.',
    'Assistant TrackMoney': 'TrackMoney Assistant',
    'Votre copilote financier': 'Your financial copilot',
    'Dettes et créances, alertes, prévision de trésorerie et rapport prêt à présenter — avec ou sans IA connectée.': 'Debts and receivables, alerts, cash forecast and a presentation-ready report — with or without AI.',
    'Bonjour': 'Good morning',
    'Bon après-midi': 'Good afternoon',
    'Bonsoir': 'Good evening',
    'à {time}': 'at {time}',
    // TrackMoney 2.0 — espace vide, clients & fournisseurs, paiements
    'Mot de passe oublié ?': 'Forgot password?',
    'Mot de passe oublié': 'Forgot password',
    'Votre code de récupération vous permet de choisir un nouveau mot de passe.': 'Your recovery code lets you choose a new password.',
    'Code de récupération': 'Recovery code',
    'Nouveau mot de passe': 'New password',
    'Changer le mot de passe': 'Change password',
    'Retour à la connexion': 'Back to login',
    'Sécurité': 'Security',
    'Votre code de récupération': 'Your recovery code',
    'Notez-le ou faites une capture d’écran. Si vous oubliez votre mot de passe, ce code vous permet de retrouver vos données.': 'Write it down or take a screenshot. If you forget your password, this code lets you get your data back.',
    'Il ne sera plus affiché.': 'It won’t be shown again.',
    'C’est noté': 'Got it',
    'Mot de passe actuel': 'Current password',
    'Identifiant ou code de récupération incorrect.': 'Wrong identifier or recovery code.',
    'Impossible d’enregistrer le nouveau mot de passe.': 'The new password couldn’t be saved.',
    'Connectez-vous à votre compte pour changer le mot de passe.': 'Log in to your account to change the password.',
    'Compte introuvable sur ce navigateur.': 'Account not found in this browser.',
    'Mot de passe actuel incorrect.': 'Current password is wrong.',
    'Impossible d’enregistrer le nouveau code.': 'The new code couldn’t be saved.',
    'Mot de passe changé': 'Password changed',
    'Utilisez-le à votre prochaine connexion.': 'Use it next time you log in.',
    'Créer un nouveau code de récupération ? L’ancien code ne fonctionnera plus.': 'Create a new recovery code?\n\nThe old code will stop working.',
    'Code non créé': 'Code not created',
    'Import impossible': 'Can’t import',
    'Créez un compte pour importer une sauvegarde.': 'Create an account to import a backup.',
    'Fichier trop volumineux': 'File too large',
    'Choisissez une sauvegarde de moins de 25 Mo.': 'Choose a backup smaller than 25 MB.',
    'Sauvegarde non reconnue': 'Backup not recognized',
    'Choisissez un fichier de sauvegarde exporté depuis TrackMoney (.json).': 'Choose a backup file exported from TrackMoney (.json).',
    'Remplacer les données de ce compte par cette sauvegarde ? {transactions} opérations et {documents} documents seront importés. Les données actuelles de ce compte seront remplacées.': 'Replace this account’s data with this backup?\n\n{transactions} transactions and {documents} documents will be imported. The account’s current data will be replaced.',
    'Sauvegarde importée': 'Backup imported',
    '{transactions} opérations et {documents} documents.': '{transactions} transactions and {documents} documents.',
    'Le code de récupération contient 16 caractères (ex. TM-7K2P-9QXA-4MFD-8HRT).': 'The recovery code has 16 characters (e.g. TM-7K2P-9QXA-4MFD-8HRT).',
    'Toutes vos données sont là.': 'All your data is here.',
    'Code copié': 'Code copied',
    'Gardez-le dans un endroit sûr.': 'Keep it somewhere safe.',
    'Nouveau code de récupération': 'New recovery code',
    'Importer une sauvegarde': 'Import a backup',
    'Fichier JSON exporté depuis TrackMoney': 'JSON file exported from TrackMoney',
    'La TVA doit être inférieure au montant total.': 'VAT must be lower than the total amount.',
    'TVA incohérente': 'VAT doesn’t add up',
    'TVA': 'VAT',
    'Aucune donnée comptable': 'No accounting data',
    'Importez un document ou ajoutez une opération avant de générer vos états.': 'Import a document or add a transaction before generating your statements.',
    'Importer une facture': 'Import an invoice',
    'Ajouter une opération': 'Add a transaction',
    'Bienvenue dans votre espace comptable.': 'Welcome to your accounting space.',
    'Vous n’avez pas encore importé de documents.': 'You haven’t imported any documents yet.',
    'Commencez par importer votre première facture pour alimenter votre espace comptable.': 'Start by importing your first invoice to fill your accounting space.',
    '{count} à vérifier': '{count} to check',
    'Aucun état de synthèse pour l’instant.': 'No financial statements yet.',
    'Importez des documents ou ajoutez des opérations avant de générer vos états de synthèse.': 'Import documents or add transactions before generating your financial statements.',
    'Votre dossier commence ici.': 'Your file starts here.',
    'Ajoutez vos premières opérations : votre score sera calculé uniquement à partir de vos données.': 'Add your first transactions: your score will be calculated from your own data only.',
    'Aucune donnée comptable pour l’instant. Le rapport apparaîtra dès votre première opération.': 'No accounting data yet. The report will appear with your first transaction.',
    'Clients & fournisseurs': 'Clients & suppliers',
    'Espèces': 'Cash',
    'Carte bancaire': 'Bank card',
    'Virement': 'Bank transfer',
    'Chèque': 'Cheque',
    'Mobile Money': 'Mobile Money',
    'Autre': 'Other',
    'Chiffré': 'Encrypted',
    'Vos données sont chiffrées avec votre mot de passe et séparées des autres comptes. Un nouveau compte démarre toujours vide.': 'Your data is encrypted with your password and kept apart from other accounts. A new account always starts empty.',
    'Impossible d’ouvrir les données de ce compte sur ce navigateur.': 'This account’s data can’t be opened in this browser.',
    'Cette échéance a déjà des paiements : son type ne peut plus changer.': 'This item already has payments: its type can no longer change.',
    'Le montant ne peut pas être inférieur aux paiements déjà enregistrés ({amount}).': 'The amount can’t be lower than the payments already recorded ({amount}).',
    'Supprimer cette échéance ? Les paiements déjà enregistrés restent dans votre journal.': 'Delete this item?\n\nPayments already recorded stay in your journal.',
    'Aucun résultat.': 'No results.',
    'Aucun client pour l’instant.': 'No clients yet.',
    'Ajoutez un client pour suivre ce qu’il vous doit.': 'Add a client to track what they owe you.',
    'Ajouter un client': 'Add a client',
    'Aucun fournisseur pour l’instant.': 'No suppliers yet.',
    'Ajoutez un fournisseur pour suivre ce que vous lui devez.': 'Add a supplier to track what you owe them.',
    'Ajouter un fournisseur': 'Add a supplier',
    'À jour': 'Up to date',
    'À encaisser': 'To collect',
    '{count} en cours': '{count} open',
    'Moyens de paiement': 'Payment methods',
    'Moyen': 'Method',
    'Encaissé': 'Collected',
    'Payé': 'Paid',
    'Aucun paiement ce mois-ci.': 'No payments this month.',
    'Client': 'Client',
    'Fournisseur': 'Supplier',
    'Les clients vous doivent': 'Clients owe you',
    'Vous devez aux fournisseurs': 'You owe suppliers',
    'Échéances en retard': 'Overdue items',
    'Clients ({count})': 'Clients ({count})',
    'Fournisseurs ({count})': 'Suppliers ({count})',
    'Rechercher un nom ou un téléphone': 'Search a name or phone',
    'Type de fiche': 'Contact type',
    'Échéance': 'Due item',
    'Réglé': 'Settled',
    'sur {total}': 'of {total}',
    'Encaisser': 'Collect',
    'Payer': 'Pay',
    'Supprimer le paiement': 'Delete payment',
    'Total': 'Total',
    'Reste': 'Remaining',
    'Ce que ce client vous doit': 'What this client owes you',
    'Ce que vous lui devez': 'What you owe them',
    'Aucune échéance enregistrée.': 'No items recorded.',
    'Paiements': 'Payments',
    'Aucun paiement enregistré.': 'No payments recorded.',
    'Fiche introuvable': 'Contact not found',
    'Cette fiche n’existe pas dans votre espace.': 'This contact doesn’t exist in your space.',
    'Modifier la fiche': 'Edit contact',
    'Mise à jour': 'Update',
    'Nouvelle fiche': 'New contact',
    'Indiquez le nom du client ou du fournisseur.': 'Enter the client’s or supplier’s name.',
    'Adresse e-mail invalide.': 'Invalid email address.',
    'Une fiche porte déjà ce nom.': 'A contact with this name already exists.',
    'Fiche mise à jour': 'Contact updated',
    'Client ajouté': 'Client added',
    'Fournisseur ajouté': 'Supplier added',
    'Suppression impossible': 'Can’t delete',
    'Cette fiche a encore un solde en cours. Réglez ou supprimez ses échéances d’abord.': 'This contact still has an open balance. Settle or delete its items first.',
    'Supprimer la fiche « {name} » ? Les paiements déjà enregistrés restent dans votre journal.': 'Delete the contact “{name}”?\n\nPayments already recorded stay in your journal.',
    'Fiche supprimée': 'Contact deleted',
    'Reste à régler : {amount}': 'Left to settle: {amount}',
    'Payer un fournisseur': 'Pay a supplier',
    'Encaisser un client': 'Collect from a client',
    'Enregistrer le paiement': 'Save payment',
    'Enregistrer l’encaissement': 'Save collection',
    'Rien à régler': 'Nothing to settle',
    'Cette échéance est déjà soldée.': 'This item is already settled.',
    'Aucune échéance en cours pour cette fiche.': 'No open items for this contact.',
    'Choisissez l’échéance concernée.': 'Choose the item concerned.',
    'Indiquez un montant supérieur à zéro.': 'Enter an amount greater than zero.',
    'Le montant dépasse le reste à régler ({amount}).': 'The amount is more than what’s left to settle ({amount}).',
    'Choisissez une date.': 'Choose a date.',
    'La date ne peut pas être dans le futur.': 'The date can’t be in the future.',
    'Dette réglée': 'Debt settled',
    'Créance encaissée': 'Receivable collected',
    'Paiement enregistré': 'Payment recorded',
    'reste {amount}': '{amount} left',
    'Supprimer ce paiement ? L’opération liée sera aussi retirée du journal.': 'Delete this payment?\n\nThe linked transaction will also be removed from the journal.',
    'Paiement supprimé': 'Payment deleted',
    'Fiche': 'Contact',
    'Il vous achète': 'Buys from you',
    'Vous lui achetez': 'You buy from them',
    'Nom': 'Name',
    'Note': 'Note',
    '(facultatif)': '(optional)',
    'E-mail': 'Email',
    'Paiement': 'Payment',
    'Enregistrer un paiement': 'Record a payment',
    'Mon commerce': 'My business'
  };

  const AR = {
    'Pilotage': 'الإدارة',
    'Vue d’ensemble': 'نظرة عامة',
    'Assistant IA': 'المساعد الذكي',
    'Transactions': 'المعاملات',
    'Documents': 'المستندات',
    'Outils': 'الأدوات',
    'Scanner un reçu': 'مسح إيصال',
    'Rapports': 'التقارير',
    'Financement': 'التمويل',
    'Paramètres': 'الإعدادات',
    'Gérante': 'المديرة',
    'Compte commerçant': 'حساب التاجر',
    'Données privées': 'بيانات خاصة',
    'Analyser un document': 'تحليل مستند',
    'Notifications': 'الإشعارات',
    'Voir tous mes documents': 'عرض كل مستنداتي',
    'Accueil': 'الرئيسية',
    'Opérations': 'العمليات',
    'Scanner': 'مسح',
    'Assistant': 'المساعد',
    'Dossier': 'الملف',
    'Un doute sur vos chiffres ?': 'هل لديك شك في أرقامك؟',
    'Scannez vos reçus au fil de la journée. TrackMoney fait le tri.': 'امسح إيصالاتك خلال اليوم. TrackMoney ترتبها.',
    'Fermer le menu': 'إغلاق القائمة',
    'Ouvrir le menu': 'فتح القائمة',
    'Ouvrir les paramètres': 'فتح الإعدادات',
    'Ouvrir le profil': 'فتح الملف الشخصي',
    'Voir les notifications': 'عرض الإشعارات',
    'Fermer les notifications': 'إغلاق الإشعارات',
    'Fermer': 'إغلاق',
    'Aujourd’hui': 'اليوم',
    'Aujourd\'hui': 'اليوم',
    'Demain': 'غداً',
    'Hier': 'أمس',
    'Cette semaine': 'هذا الأسبوع',
    'Ce mois': 'هذا الشهر',
    'Mois précédent': 'الشهر الماضي',
    '30 derniers jours': 'آخر 30 يوماً',
    'Trimestre': 'الربع',
    'Semestre': 'نصف السنة',
    'Toutes les périodes': 'كل الفترات',
    'Tous les types': 'كل الأنواع',
    'Toutes les opérations': 'كل العمليات',
    'Ajouter': 'إضافة',
    'Ajouter une transaction': 'إضافة معاملة',
    'Enregistrer': 'حفظ',
    'Annuler': 'إلغاء',
    'Supprimer': 'حذف',
    'Modifier': 'تعديل',
    'Exporter': 'تصدير',
    'Imprimer': 'طباعة',
    'Copier': 'نسخ',
    'Rechercher': 'بحث',
    'Réinitialiser': 'إعادة تعيين',
    'Choisir une photo': 'اختيار صورة',
    'Prendre une photo': 'التقاط صورة',
    'Recommencer': 'إعادة المحاولة',
    'Valider': 'تأكيد',
    'Charger plus': 'تحميل المزيد',
    'Voir tout': 'عرض الكل',
    'Tout afficher': 'عرض الكل',
    'Encaissements': 'الإيرادات',
    'Dépenses': 'المصروفات',
    'Bénéfice net': 'الربح الصافي',
    'Trésorerie estimée': 'النقد التقديري',
    'Activité récente': 'النشاط الأخير',
    'Voir toutes les opérations': 'عرض كل العمليات',
    'Conseil de TrackMoney': 'نصيحة TrackMoney',
    'Journal de caisse': 'دفتر الصندوق',
    'Rechercher une opération…': 'ابحث عن معاملة…',
    'Aucune opération': 'لا توجد معاملات',
    'Date': 'التاريخ',
    'Type': 'النوع',
    'Catégorie': 'الفئة',
    'Libellé': 'الوصف',
    'Montant': 'المبلغ',
    'Moyen de paiement': 'طريقة الدفع',
    'Source': 'المصدر',
    'Exporter en CSV': 'تصدير CSV',
    'Tous les documents': 'كل المستندات',
    'Scanner un document': 'مسح مستند',
    'Importer un document': 'استيراد مستند',
    'Vérifiez l’extraction': 'تحقق من الاستخراج',
    'Ajouter au journal': 'إضافة إلى الدفتر',
    'Rapport financier': 'التقرير المالي',
    'Dossier de financement': 'ملف التمويل',
    'Score de financement': 'درجة التمويل',
    'Votre copilote financier.': 'مساعدك المالي.',
    'Alertes & anomalies': 'التنبيهات والحالات الشاذة',
    'Tout est net': 'كل شيء سليم',
    'Trésorerie prévisionnelle · 45 jours': 'توقعات النقد · 45 يوماً',
    'Dettes & créances': 'الديون والمستحقات',
    'Recommandations': 'التوصيات',
    'Rapport financier actualisé': 'تقرير مالي محدّث',
    'Poser une question à TrackMoney': 'اسأل TrackMoney سؤالاً',
    'Analyser avec l’IA': 'تحليل بالذكاء الاصطناعي',
    'Rédiger avec l’IA': 'كتابة بالذكاء الاصطناعي',
    'Imprimer le rapport': 'طباعة التقرير',
    'Envoyer': 'إرسال',
    'À recevoir': 'للتحصيل',
    'À payer': 'للدفع',
    'En retard': 'متأخر',
    'Actif': 'نشط',
    'Votre espace': 'مساحتك',
    'Profil de l’entreprise': 'ملف النشاط',
    'Nom du commerce': 'اسم المتجر',
    'Nom du gérant': 'اسم المسؤول',
    'Téléphone': 'الهاتف',
    'Ville': 'المدينة',
    'Pays': 'البلد',
    'Trésorerie de départ': 'الرصيد الافتتاحي',
    'Enregistrer le profil': 'حفظ الملف',
    'Préférences': 'التفضيلات',
    'Notifications et rappels': 'الإشعارات والتذكيرات',
    'Tri automatique des reçus': 'فرز تلقائي للإيصالات',
    'Analyses et conseils': 'التحليلات والنصائح',
    'Mes données': 'بياناتي',
    'Exporter toutes mes données': 'تصدير كل بياناتي',
    'Exporter le journal de caisse': 'تصدير دفتر الصندوق',
    'Réinitialiser l’application': 'إعادة تعيين التطبيق',
    'Assistant IA (Claude)': 'المساعد الذكي (Claude)',
    'Tester la connexion': 'اختبار الاتصال',
    'Charger les modèles': 'تحميل النماذج',
    'Enregistrer la clé': 'حفظ المفتاح',
    'Retirer la clé': 'إزالة المفتاح',
    'Modèle utilisé': 'النموذج المستخدم',
    'Clé API Anthropic': 'مفتاح Anthropic API',
    'Compte': 'الحساب',
    'Se déconnecter': 'تسجيل الخروج',
    'Changer de compte': 'تبديل الحساب',
    'Langue': 'اللغة',
    'Langue de l’application': 'لغة التطبيق',
    'Devise': 'العملة',
    'Devise et montants': 'العملة والمبالغ',
    'Connecté en tant que': 'مسجّل الدخول باسم',
    'Mode démo': 'الوضع التجريبي',
    'Quitter la démo': 'الخروج من التجربة',
    'Bienvenue': 'مرحباً',
    'Connexion': 'دخول',
    'Se connecter': 'تسجيل الدخول',
    'Créer un compte': 'إنشاء حساب',
    'E-mail ou téléphone': 'البريد الإلكتروني أو الهاتف',
    'Mot de passe': 'كلمة المرور',
    'Confirmer le mot de passe': 'تأكيد كلمة المرور',
    'C’est parti': 'لنبدأ',
    'Créer mon compte': 'إنشاء حسابي',
    'Tester en mode démo': 'تجربة الوضع التجريبي',
    'ou': 'أو',
    'La clarté financière, pour chaque commerce.': 'الوضوح المالي لكل متجر.',
    'Transformez vos reçus et vos ventes en une comptabilité claire, un suivi de trésorerie et un dossier de financement crédible.': 'حوّل إيصالاتك ومبيعاتك إلى محاسبة واضحة، ومتابعة للسيولة، وملف تمويل موثوق.',
    'Scanner vos reçus en quelques secondes': 'امسح إيصالاتك في ثوانٍ',
    'Suivre ventes, dépenses, dettes et créances': 'تابع المبيعات والمصروفات والديون والمستحقات',
    'Préparer un dossier de financement solide': 'جهّز ملف تمويل قوياً',
    'Vos données restent sur cet appareil.': 'بياناتك تبقى على هذا الجهاز.',
    'Présentez-nous votre commerce.': 'عرّفنا على متجرك.',
    'Nom de la boutique': 'اسم المتجر',
    'Créer mon espace': 'إنشاء مساحتي',
    'Vous pourrez modifier ces informations dans les paramètres.': 'يمكنك تعديل هذه المعلومات في الإعدادات.',
    'Identifiant déjà utilisé.': 'هذا المعرف مستخدم بالفعل.',
    'Identifiant ou mot de passe incorrect.': 'المعرف أو كلمة المرور غير صحيحة.',
    'Mot de passe trop court (6 caractères minimum).': 'كلمة المرور قصيرة جداً (6 أحرف على الأقل).',
    'Les mots de passe ne correspondent pas.': 'كلمتا المرور غير متطابقتين.',
    'Indiquez un e-mail ou un numéro de téléphone valide.': 'أدخل بريداً إلكترونياً أو رقم هاتف صالحاً.',
    'Renseignez le nom de la boutique, la ville et le pays.': 'املأ اسم المتجر والمدينة والبلد.',
    'La connexion sécurisée est indisponible dans ce navigateur.': 'تسجيل الدخول الآمن غير متاح في هذا المتصفح.',
    'Compte introuvable. Créez un compte.': 'الحساب غير موجود. أنشئ حساباً.',
    'Impossible de créer le compte.': 'تعذر إنشاء الحساب.',
    'Création impossible': 'تعذر الإنشاء',
    'Connexion impossible': 'تعذر تسجيل الدخول',
    'Connexion réussie': 'تم تسجيل الدخول',
    'Compte créé': 'تم إنشاء الحساب',
    'Votre espace commerçant est prêt.': 'مساحتك التجارية جاهزة.',
    'Bon retour sur TrackMoney.': 'مرحباً بعودتك إلى TrackMoney.',
    'Mode démo activé': 'تم تفعيل الوضع التجريبي',
    'Explorez TrackMoney avec les données d’Awa Diallo.': 'اكتشف TrackMoney باستخدام بيانات عوة ديالو.',
    'Données importées': 'تم استيراد البيانات',
    'Vos anciennes données locales ont été rattachées à ce compte.': 'تم ربط بياناتك المحلية السابقة بهذا الحساب.',
    'Bienvenue sur TrackMoney': 'مرحباً بك في TrackMoney',
    'Se connecter à votre espace': 'الدخول إلى مساحتك',
    'Accédez à vos chiffres, vos documents et votre dossier.': 'اطّلع على أرقامك ومستنداتك وملفك.',
    'Créez votre espace commerçant': 'أنشئ مساحتك التجارية',
    'Quelques secondes suffisent pour commencer.': 'بضع ثوانٍ للبدء.',
    'Prototype local : vos comptes et vos données restent dans ce navigateur.': 'نموذج محلي: حساباتك وبياناتك تبقى في هذا المتصفح.',
    'Les comptes sont locaux à ce navigateur.': 'الحسابات محلية في هذا المتصفح.',
    'Réinitialiser la démo': 'إعادة تعيين التجربة',
    'Restaurer les données de démonstration': 'استعادة بيانات العرض',
    'Effacer mes opérations': 'حذف معاملاتي',
    'Conserver mon profil, effacer les opérations': 'الاحتفاظ بملفي وحذف المعاملات',
    'Votre profil, vos préférences et la gestion de vos données locales.': 'ملفك وتفضيلاتك وإدارة بياناتك المحلية.',
    'Le changement de langue est immédiat.': 'تغيير اللغة فوري.',
    'Choisissez la langue et la devise de votre espace.': 'اختر لغة مساحتك وعملتها.',
    'Espace local et privé': 'مساحة محلية وخاصة',
    'Vos transactions, documents et synthèses sont isolés par compte.': 'معاملاتك ومستنداتك وملخصاتك معزولة حسب الحساب.',
    'Aucune donnée de démonstration n’est visible par un nouveau compte.': 'لا يرى الحساب الجديد أي بيانات تجريبية.',
    'Une identité financière pour les petits commerces.': 'هوية مالية للمتاجر الصغيرة.',
    'Votre activité, en toute clarté': 'نشاطك، بوضوح تام',
    'Données fictives, stockées dans ce navigateur.': 'بيانات وهمية، مخزنة في هذا المتصفح.',
    'Votre session et vos données locales.': 'جلستك وبياناتك المحلية.',
    'Données fictives — aucun compte réel': 'بيانات وهمية — لا يوجد حساب حقيقي',
    'Compte local': 'حساب محلي',
    'Le changement de langue est immédiat. La devise s’applique à tous les montants et aux nouveaux exports.': 'تغيير اللغة فوري. تُطبَّق العملة على كل المبالغ والتصديرات الجديدة.',
    'Ces informations personnalisent vos rapports, votre dossier de financement et la devise de vos montants.': 'هذه المعلومات تخصّص تقاريرك وملف تمويلك وعملة مبالغك.',
    'Connexion ou création de compte': 'تسجيل الدخول أو إنشاء حساب',
    'Démo réinitialisée': 'تمت إعادة تعيين التجربة',
    'Opérations effacées': 'تم حذف العمليات',
    'Les données de démonstration ont été restaurées.': 'تمت استعادة بيانات العرض.',
    'Votre profil est conservé, vos opérations ont été supprimées.': 'تم الاحتفاظ بملفك وحُذفت معاملاتك.',
    'Commerçant': 'تاجر',
    'Impossible de sauvegarder': 'تعذر الحفظ',
    'Le stockage du navigateur est saturé. Exportez vos données puis retirez un document.': 'مساحة تخزين المتصفح ممتلئة. صدّر بياناتك ثم احذف مستنداً.',
    'Démo': 'تجريبي',
    'Local': 'محلي',
    'commerçant': 'تاجر',
    'Ces informations apparaissent sur vos rapports et votre dossier.': 'تظهر هذه المعلومات في تقاريرك وملفك.',
    'Adaptez le comportement de TrackMoney à votre quotidien.': 'كيّف سلوك TrackMoney مع يومك.',
    'Recevoir un rappel lorsqu’un justificatif manque.': 'استلم تذكيراً عند غياب مستند.',
    'Classer automatiquement les documents par catégorie.': 'فرز المستندات تلقائياً حسب الفئة.',
    'Afficher l’œil de TrackMoney et les recommandations personnalisées.': 'عرض تحليلات TrackMoney والتوصيات المخصصة.',
    'Exportez ou réinitialisez les informations stockées sur cet appareil.': 'صدّر أو أعد تعيين المعلومات المخزنة على هذا الجهاز.',
    'Fichier CSV compatible tableur': 'ملف CSV متوافق مع جداول البيانات',
    'Vos données ne quittent pas cet appareil. Pensez à exporter régulièrement votre journal.': 'بياناتك لا تغادر هذا الجهاز. تذكّر بتصدير دفترك بانتظام.',
    'Connectez votre clé Anthropic pour des analyses, un rapport rédigé et la lecture intelligente des reçus.': 'اربط مفتاح Anthropic للحصول على تحليلات وتقرير مكتوب وقراءة ذكية للإيصالات.',
    'Vos transactions, documents et synthèses sont isolés par compte. Aucune donnée de démonstration n’est visible par un nouveau compte.': 'معاملاتك ومستنداتك وملخصاتك معزولة حسب الحساب. لا يرى الحساب الجديد أي بيانات تجريبية.',
    'L’extraction et l’analyse fonctionnent directement dans votre navigateur.': 'يعمل الاستخراج والتحليل مباشرة في متصفحك.',
    'Profil enregistré': 'تم حفظ الملف',
    'Vos informations sont à jour dans tous vos documents.': 'معلوماتك محدّثة في كل مستنداتك.',
    'Données exportées': 'تم تصدير البيانات',
    'Le fichier JSON contient vos opérations, documents et préférences.': 'يحتوي ملف JSON على معاملاتك ومستنداتك وتفضيلاتك.',
    'TrackMoney transforme les reçus, les ventes et les dépenses du quotidien en une comptabilité claire et en un dossier de financement crédible.': 'تحوّل TrackMoney الإيصالات والمبيعات والمصروفات اليومية إلى محاسبة واضحة وملف تمويل موثوق.',
    'Bonjour, {name}': 'صباح الخير، {name}',
    'Bon après-midi, {name}': 'مساء الخير، {name}',
    'Bonsoir, {name}': 'مساء الخير، {name}',
    'Voici l’essentiel de {business}. Vos chiffres sont à jour et prêts à raconter votre activité.': 'إليك أساسيات {business}. أرقامك محدّثة وجاهزة لتحكي نشاطك.',
    'Assistant TrackMoney': 'مساعد TrackMoney',
    'Votre copilote financier': 'مساعدك المالي',
    'Dettes et créances, alertes, prévision de trésorerie et rapport prêt à présenter — avec ou sans IA connectée.': 'الديون والمستحقات والتنبيهات وتوقعات النقد وتقرير جاهز للعرض — مع أو بدون ذكاء اصطناعي.',
    'Bonjour': 'صباح الخير',
    'Bon après-midi': 'مساء الخير',
    'Bonsoir': 'مساء الخير',
    'à {time}': 'الساعة {time}',
    // TrackMoney 2.0 — espace vide, clients & fournisseurs, paiements
    'Mot de passe oublié ?': 'نسيت كلمة المرور؟',
    'Mot de passe oublié': 'نسيت كلمة المرور',
    'Votre code de récupération vous permet de choisir un nouveau mot de passe.': 'يتيح لك رمز الاسترداد اختيار كلمة مرور جديدة.',
    'Code de récupération': 'رمز الاسترداد',
    'Nouveau mot de passe': 'كلمة المرور الجديدة',
    'Changer le mot de passe': 'تغيير كلمة المرور',
    'Retour à la connexion': 'العودة إلى تسجيل الدخول',
    'Sécurité': 'الأمان',
    'Votre code de récupération': 'رمز الاسترداد الخاص بك',
    'Notez-le ou faites une capture d’écran. Si vous oubliez votre mot de passe, ce code vous permet de retrouver vos données.': 'دوّنه أو التقط صورة للشاشة. إذا نسيت كلمة المرور، يتيح لك هذا الرمز استعادة بياناتك.',
    'Il ne sera plus affiché.': 'لن يُعرض مرة أخرى.',
    'C’est noté': 'تم الحفظ',
    'Mot de passe actuel': 'كلمة المرور الحالية',
    'Identifiant ou code de récupération incorrect.': 'المعرّف أو رمز الاسترداد غير صحيح.',
    'Impossible d’enregistrer le nouveau mot de passe.': 'تعذّر حفظ كلمة المرور الجديدة.',
    'Connectez-vous à votre compte pour changer le mot de passe.': 'سجّل الدخول إلى حسابك لتغيير كلمة المرور.',
    'Compte introuvable sur ce navigateur.': 'الحساب غير موجود على هذا المتصفح.',
    'Mot de passe actuel incorrect.': 'كلمة المرور الحالية غير صحيحة.',
    'Impossible d’enregistrer le nouveau code.': 'تعذّر حفظ الرمز الجديد.',
    'Mot de passe changé': 'تم تغيير كلمة المرور',
    'Utilisez-le à votre prochaine connexion.': 'استخدمها في تسجيل الدخول القادم.',
    'Créer un nouveau code de récupération ? L’ancien code ne fonctionnera plus.': 'إنشاء رمز استرداد جديد؟\n\nلن يعمل الرمز القديم بعد الآن.',
    'Code non créé': 'لم يتم إنشاء الرمز',
    'Import impossible': 'تعذّر الاستيراد',
    'Créez un compte pour importer une sauvegarde.': 'أنشئ حساباً لاستيراد نسخة احتياطية.',
    'Fichier trop volumineux': 'الملف كبير جداً',
    'Choisissez une sauvegarde de moins de 25 Mo.': 'اختر نسخة احتياطية أصغر من 25 ميغابايت.',
    'Sauvegarde non reconnue': 'نسخة احتياطية غير معروفة',
    'Choisissez un fichier de sauvegarde exporté depuis TrackMoney (.json).': 'اختر ملف نسخة احتياطية مُصدَّراً من TrackMoney (.json).',
    'Remplacer les données de ce compte par cette sauvegarde ? {transactions} opérations et {documents} documents seront importés. Les données actuelles de ce compte seront remplacées.': 'استبدال بيانات هذا الحساب بهذه النسخة الاحتياطية؟\n\nسيتم استيراد {transactions} عملية و{documents} مستنداً. ستُستبدل البيانات الحالية لهذا الحساب.',
    'Sauvegarde importée': 'تم استيراد النسخة الاحتياطية',
    '{transactions} opérations et {documents} documents.': '{transactions} عملية و{documents} مستنداً.',
    'Le code de récupération contient 16 caractères (ex. TM-7K2P-9QXA-4MFD-8HRT).': 'يتكون رمز الاسترداد من 16 حرفاً (مثال: TM-7K2P-9QXA-4MFD-8HRT).',
    'Toutes vos données sont là.': 'جميع بياناتك موجودة.',
    'Code copié': 'تم نسخ الرمز',
    'Gardez-le dans un endroit sûr.': 'احتفظ به في مكان آمن.',
    'Nouveau code de récupération': 'رمز استرداد جديد',
    'Importer une sauvegarde': 'استيراد نسخة احتياطية',
    'Fichier JSON exporté depuis TrackMoney': 'ملف JSON مُصدَّر من TrackMoney',
    'La TVA doit être inférieure au montant total.': 'يجب أن تكون الضريبة أقل من المبلغ الإجمالي.',
    'TVA incohérente': 'ضريبة غير منسجمة',
    'TVA': 'ضريبة القيمة المضافة',
    'Aucune donnée comptable': 'لا توجد بيانات محاسبية',
    'Importez un document ou ajoutez une opération avant de générer vos états.': 'استورد مستنداً أو أضف عملية قبل إنشاء قوائمك.',
    'Importer une facture': 'استيراد فاتورة',
    'Ajouter une opération': 'إضافة عملية',
    'Bienvenue dans votre espace comptable.': 'مرحباً بك في مساحتك المحاسبية.',
    'Vous n’avez pas encore importé de documents.': 'لم تستورد أي مستند بعد.',
    'Commencez par importer votre première facture pour alimenter votre espace comptable.': 'ابدأ باستيراد فاتورتك الأولى لتغذية مساحتك المحاسبية.',
    '{count} à vérifier': '{count} للتحقق',
    'Aucun état de synthèse pour l’instant.': 'لا توجد قوائم تركيبية حالياً.',
    'Importez des documents ou ajoutez des opérations avant de générer vos états de synthèse.': 'استورد مستندات أو أضف عمليات قبل إنشاء قوائمك التركيبية.',
    'Votre dossier commence ici.': 'ملفك يبدأ من هنا.',
    'Ajoutez vos premières opérations : votre score sera calculé uniquement à partir de vos données.': 'أضف عملياتك الأولى: سيُحسب تقييمك من بياناتك فقط.',
    'Aucune donnée comptable pour l’instant. Le rapport apparaîtra dès votre première opération.': 'لا توجد بيانات محاسبية حالياً. سيظهر التقرير مع أول عملية.',
    'Clients & fournisseurs': 'العملاء والموردون',
    'Espèces': 'نقداً',
    'Carte bancaire': 'بطاقة بنكية',
    'Virement': 'تحويل بنكي',
    'Chèque': 'شيك',
    'Mobile Money': 'الدفع عبر الهاتف',
    'Autre': 'أخرى',
    'Chiffré': 'مشفّر',
    'Vos données sont chiffrées avec votre mot de passe et séparées des autres comptes. Un nouveau compte démarre toujours vide.': 'بياناتك مشفّرة بكلمة مرورك ومنفصلة عن الحسابات الأخرى. يبدأ كل حساب جديد فارغاً دائماً.',
    'Impossible d’ouvrir les données de ce compte sur ce navigateur.': 'تعذّر فتح بيانات هذا الحساب على هذا المتصفح.',
    'Cette échéance a déjà des paiements : son type ne peut plus changer.': 'هذا الاستحقاق له دفعات مسجلة: لا يمكن تغيير نوعه.',
    'Le montant ne peut pas être inférieur aux paiements déjà enregistrés ({amount}).': 'لا يمكن أن يكون المبلغ أقل من الدفعات المسجلة ({amount}).',
    'Supprimer cette échéance ? Les paiements déjà enregistrés restent dans votre journal.': 'حذف هذا الاستحقاق؟\n\nتبقى الدفعات المسجلة في سجلك.',
    'Aucun résultat.': 'لا توجد نتائج.',
    'Aucun client pour l’instant.': 'لا يوجد عملاء حالياً.',
    'Ajoutez un client pour suivre ce qu’il vous doit.': 'أضف عميلاً لتتبع ما يدين لك به.',
    'Ajouter un client': 'إضافة عميل',
    'Aucun fournisseur pour l’instant.': 'لا يوجد موردون حالياً.',
    'Ajoutez un fournisseur pour suivre ce que vous lui devez.': 'أضف مورداً لتتبع ما تدين له به.',
    'Ajouter un fournisseur': 'إضافة مورد',
    'À jour': 'مسدَّد',
    'À encaisser': 'للتحصيل',
    '{count} en cours': '{count} جارية',
    'Moyens de paiement': 'وسائل الدفع',
    'Moyen': 'الوسيلة',
    'Encaissé': 'محصّل',
    'Payé': 'مدفوع',
    'Aucun paiement ce mois-ci.': 'لا توجد دفعات هذا الشهر.',
    'Client': 'عميل',
    'Fournisseur': 'مورد',
    'Les clients vous doivent': 'ديون العملاء لك',
    'Vous devez aux fournisseurs': 'ديونك للموردين',
    'Échéances en retard': 'استحقاقات متأخرة',
    'Clients ({count})': 'العملاء ({count})',
    'Fournisseurs ({count})': 'الموردون ({count})',
    'Rechercher un nom ou un téléphone': 'ابحث باسم أو رقم هاتف',
    'Type de fiche': 'نوع البطاقة',
    'Échéance': 'الاستحقاق',
    'Réglé': 'مسدَّد',
    'sur {total}': 'من {total}',
    'Encaisser': 'تحصيل',
    'Payer': 'دفع',
    'Supprimer le paiement': 'حذف الدفعة',
    'Total': 'المجموع',
    'Reste': 'المتبقي',
    'Ce que ce client vous doit': 'ما يدين لك به هذا العميل',
    'Ce que vous lui devez': 'ما تدين له به',
    'Aucune échéance enregistrée.': 'لا توجد استحقاقات مسجلة.',
    'Paiements': 'الدفعات',
    'Aucun paiement enregistré.': 'لا توجد دفعات مسجلة.',
    'Fiche introuvable': 'البطاقة غير موجودة',
    'Cette fiche n’existe pas dans votre espace.': 'هذه البطاقة غير موجودة في مساحتك.',
    'Modifier la fiche': 'تعديل البطاقة',
    'Mise à jour': 'تحديث',
    'Nouvelle fiche': 'بطاقة جديدة',
    'Indiquez le nom du client ou du fournisseur.': 'أدخل اسم العميل أو المورد.',
    'Adresse e-mail invalide.': 'بريد إلكتروني غير صالح.',
    'Une fiche porte déjà ce nom.': 'توجد بطاقة بهذا الاسم.',
    'Fiche mise à jour': 'تم تحديث البطاقة',
    'Client ajouté': 'تمت إضافة العميل',
    'Fournisseur ajouté': 'تمت إضافة المورد',
    'Suppression impossible': 'تعذّر الحذف',
    'Cette fiche a encore un solde en cours. Réglez ou supprimez ses échéances d’abord.': 'لهذه البطاقة رصيد جارٍ. سدّد استحقاقاتها أو احذفها أولاً.',
    'Supprimer la fiche « {name} » ? Les paiements déjà enregistrés restent dans votre journal.': 'حذف بطاقة «{name}»؟\n\nتبقى الدفعات المسجلة في سجلك.',
    'Fiche supprimée': 'تم حذف البطاقة',
    'Reste à régler : {amount}': 'المتبقي للسداد: {amount}',
    'Payer un fournisseur': 'الدفع لمورد',
    'Encaisser un client': 'التحصيل من عميل',
    'Enregistrer le paiement': 'تسجيل الدفعة',
    'Enregistrer l’encaissement': 'تسجيل التحصيل',
    'Rien à régler': 'لا شيء للسداد',
    'Cette échéance est déjà soldée.': 'هذا الاستحقاق مسدَّد بالفعل.',
    'Aucune échéance en cours pour cette fiche.': 'لا توجد استحقاقات جارية لهذه البطاقة.',
    'Choisissez l’échéance concernée.': 'اختر الاستحقاق المعني.',
    'Indiquez un montant supérieur à zéro.': 'أدخل مبلغاً أكبر من الصفر.',
    'Le montant dépasse le reste à régler ({amount}).': 'المبلغ يتجاوز المتبقي للسداد ({amount}).',
    'Choisissez une date.': 'اختر تاريخاً.',
    'La date ne peut pas être dans le futur.': 'لا يمكن أن يكون التاريخ في المستقبل.',
    'Dette réglée': 'تم سداد الدين',
    'Créance encaissée': 'تم تحصيل المستحق',
    'Paiement enregistré': 'تم تسجيل الدفعة',
    'reste {amount}': 'المتبقي {amount}',
    'Supprimer ce paiement ? L’opération liée sera aussi retirée du journal.': 'حذف هذه الدفعة؟\n\nستُحذف العملية المرتبطة من السجل أيضاً.',
    'Paiement supprimé': 'تم حذف الدفعة',
    'Fiche': 'البطاقة',
    'Il vous achète': 'يشتري منك',
    'Vous lui achetez': 'تشتري منه',
    'Nom': 'الاسم',
    'Note': 'ملاحظة',
    '(facultatif)': '(اختياري)',
    'E-mail': 'البريد الإلكتروني',
    'Paiement': 'دفعة',
    'Enregistrer un paiement': 'تسجيل دفعة',
    'Mon commerce': 'متجري'
  };

  const DICTS = { en: EN, ar: AR };

  let current = 'fr';
  let translatedNodes = [];
  let translatedAttrs = [];
  let nodeSet = new WeakSet();
  let attrMap = new WeakMap();
  let observer = null;

  function normalize(value) {
    return String(value == null ? '' : value)
      .replace(/\u00a0/g, ' ')
      .replace(/\s+/g, ' ')
      .replace(/\.\.\./g, '…')
      .replace(/'/g, '’')
      .trim();
  }

  function savedLanguage() {
    try {
      const saved = localStorage.getItem(LANGUAGE_KEY);
      if (saved === 'ary') return 'ar'; // la darija n'est plus proposée : on passe à l'arabe
      if (saved && LANGUAGES[saved]) return saved;
    } catch (error) { /* stockage indisponible */ }
    return 'fr';
  }

  function tr(text) {
    if (current === 'fr') return text;
    const dict = DICTS[current];
    if (!dict) return text;
    return dict[normalize(text)] || text;
  }

  function trf(template, vars = {}) {
    const translated = tr(template);
    return translated.replace(/\{(\w+)\}/g, (match, key) => (
      Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match
    ));
  }

  function shouldSkip(node) {
    const parent = node.parentElement;
    if (!parent) return true;
    return Boolean(parent.closest('script, style, svg, [data-no-translate], [contenteditable="true"]'));
  }

  function translateTextNode(node) {
    if (current === 'fr' || !node || node.nodeType !== Node.TEXT_NODE) return;
    if (nodeSet.has(node) || shouldSkip(node)) return;
    const raw = node.nodeValue;
    if (!raw) return;
    const trimmed = raw.trim();
    if (!trimmed) return;
    const dict = DICTS[current];
    const translated = dict && dict[normalize(trimmed)];
    if (!translated) return;
    translatedNodes.push({ node, original: raw });
    nodeSet.add(node);
    node.nodeValue = raw.replace(trimmed, translated);
  }

  function translateAttributes(root) {
    if (current === 'fr' || !root || !root.querySelectorAll) return;
    const dict = DICTS[current];
    if (!dict) return;
    root.querySelectorAll('[placeholder], [title], [aria-label]').forEach(element => {
      const done = attrMap.get(element) || new Set();
      ['placeholder', 'title', 'aria-label'].forEach(attr => {
        if (done.has(attr)) return;
        const value = element.getAttribute(attr);
        if (!value) return;
        const translated = dict[normalize(value)];
        if (!translated) return;
        translatedAttrs.push({ element, attr, original: value });
        done.add(attr);
        element.setAttribute(attr, translated);
      });
      if (done.size) attrMap.set(element, done);
    });
  }

  function translate(root = document.body) {
    if (current === 'fr' || !root) return;
    if (root.nodeType === Node.TEXT_NODE) {
      translateTextNode(root);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) translateTextNode(walker.currentNode);
    translateAttributes(root.nodeType === Node.DOCUMENT_NODE ? document : root);
  }

  function restore() {
    translatedNodes.forEach(entry => {
      if (entry.node.isConnected) entry.node.nodeValue = entry.original;
    });
    translatedAttrs.forEach(entry => {
      if (entry.element.isConnected) entry.element.setAttribute(entry.attr, entry.original);
    });
    translatedNodes = [];
    translatedAttrs = [];
    nodeSet = new WeakSet();
    attrMap = new WeakMap();
  }

  function prune() {
    translatedNodes = translatedNodes.filter(entry => entry.node.isConnected);
    translatedAttrs = translatedAttrs.filter(entry => entry.element.isConnected);
  }

  function applyDocumentLanguage() {
    document.documentElement.lang = current;
    document.documentElement.dir = LANGUAGES[current].dir;
  }

  function init() {
    current = savedLanguage();
    applyDocumentLanguage();
    translate(document.body);
    if (typeof MutationObserver !== 'undefined' && document.body) {
      observer = new MutationObserver(mutations => {
        if (current === 'fr') return;
        mutations.forEach(mutation => {
          if (mutation.type !== 'childList') return;
          mutation.addedNodes.forEach(node => {
            if (node.nodeType === Node.ELEMENT_NODE) translate(node);
            else if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
          });
        });
        if (translatedNodes.length > 500) prune();
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  function setLanguage(language) {
    if (!LANGUAGES[language]) return false;
    current = language;
    try { localStorage.setItem(LANGUAGE_KEY, language); } catch (error) { /* stockage indisponible */ }
    restore();
    applyDocumentLanguage();
    translate(document.body);
    window.dispatchEvent(new CustomEvent('sika:language', { detail: { language } }));
    return true;
  }

  function locale() {
    return LANGUAGES[current].locale;
  }

  function direction() {
    return LANGUAGES[current].dir;
  }

  function languageLabel(language) {
    return (LANGUAGES[language] || LANGUAGES.fr).label;
  }

  function languageOptionsHTML(selected = current) {
    return Object.keys(LANGUAGES).map(code => {
      const meta = LANGUAGES[code];
      return `<option value="${code}" ${code === selected ? 'selected' : ''}>${meta.label}</option>`;
    }).join('');
  }

  window.SikaI18n = {
    LANGUAGES,
    init,
    setLanguage,
    savedLanguage,
    getLanguage: () => current,
    locale,
    direction,
    tr,
    trf,
    translate,
    refresh: () => translate(document.body),
    languageLabel,
    languageOptionsHTML
  };
})();
