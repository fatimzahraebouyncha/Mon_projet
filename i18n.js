/* =========================================================
   Sika — internationalisation (FR, EN, AR, Darija)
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
    ar: { label: 'العربية', native: 'العربية', locale: 'ar-MA', dir: 'rtl' },
    ary: { label: 'الدارجة', native: 'الدارجة المغربية', locale: 'ar-MA', dir: 'rtl' }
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
    'Scannez vos reçus au fil de la journée. Sika fait le tri.': 'Scan your receipts throughout the day. Sika sorts them out.',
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
    'Conseil de Sika': 'Sika’s tip',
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
    'Poser une question à Sika': 'Ask Sika a question',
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
    'Bon retour sur Sika.': 'Welcome back to Sika.',
    'Mode démo activé': 'Demo mode enabled',
    'Explorez Sika avec les données d’Awa Diallo.': 'Explore Sika with Awa Diallo’s data.',
    'Données importées': 'Data imported',
    'Vos anciennes données locales ont été rattachées à ce compte.': 'Your previous local data has been linked to this account.',
    'Bienvenue sur Sika': 'Welcome to Sika',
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
    'Adaptez le comportement de Sika à votre quotidien.': 'Adapt Sika’s behavior to your daily routine.',
    'Recevoir un rappel lorsqu’un justificatif manque.': 'Get a reminder when a receipt is missing.',
    'Classer automatiquement les documents par catégorie.': 'Automatically sort documents by category.',
    'Afficher l’œil de Sika et les recommandations personnalisées.': 'Show Sika’s insights and personalized recommendations.',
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
    'Sika transforme les reçus, les ventes et les dépenses du quotidien en une comptabilité claire et en un dossier de financement crédible.': 'Sika turns everyday receipts, sales and expenses into clear bookkeeping and a credible financing file.',
    'Bonjour, {name}': 'Good morning, {name}',
    'Bon après-midi, {name}': 'Good afternoon, {name}',
    'Bonsoir, {name}': 'Good evening, {name}',
    'Voici l’essentiel de {business}. Vos chiffres sont à jour et prêts à raconter votre activité.': 'Here is the essentials for {business}. Your figures are up to date and ready to tell your story.',
    'Assistant Sika': 'Sika Assistant',
    'Votre copilote financier': 'Your financial copilot',
    'Dettes et créances, alertes, prévision de trésorerie et rapport prêt à présenter — avec ou sans IA connectée.': 'Debts and receivables, alerts, cash forecast and a presentation-ready report — with or without AI.',
    'Bonjour': 'Good morning',
    'Bon après-midi': 'Good afternoon',
    'Bonsoir': 'Good evening',
    'à {time}': 'at {time}'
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
    'Scannez vos reçus au fil de la journée. Sika fait le tri.': 'امسح إيصالاتك خلال اليوم. سيكا ترتبها.',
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
    'Conseil de Sika': 'نصيحة سيكا',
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
    'Poser une question à Sika': 'اسأل سيكا سؤالاً',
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
    'Bon retour sur Sika.': 'مرحباً بعودتك إلى سيكا.',
    'Mode démo activé': 'تم تفعيل الوضع التجريبي',
    'Explorez Sika avec les données d’Awa Diallo.': 'اكتشف سيكا باستخدام بيانات عوة ديالو.',
    'Données importées': 'تم استيراد البيانات',
    'Vos anciennes données locales ont été rattachées à ce compte.': 'تم ربط بياناتك المحلية السابقة بهذا الحساب.',
    'Bienvenue sur Sika': 'مرحباً بك في سيكا',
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
    'Adaptez le comportement de Sika à votre quotidien.': 'كيّف سلوك سيكا مع يومك.',
    'Recevoir un rappel lorsqu’un justificatif manque.': 'استلم تذكيراً عند غياب مستند.',
    'Classer automatiquement les documents par catégorie.': 'فرز المستندات تلقائياً حسب الفئة.',
    'Afficher l’œil de Sika et les recommandations personnalisées.': 'عرض تحليلات سيكا والتوصيات المخصصة.',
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
    'Sika transforme les reçus, les ventes et les dépenses du quotidien en une comptabilité claire et en un dossier de financement crédible.': 'تحوّل سيكا الإيصالات والمبيعات والمصروفات اليومية إلى محاسبة واضحة وملف تمويل موثوق.',
    'Bonjour, {name}': 'صباح الخير، {name}',
    'Bon après-midi, {name}': 'مساء الخير، {name}',
    'Bonsoir, {name}': 'مساء الخير، {name}',
    'Voici l’essentiel de {business}. Vos chiffres sont à jour et prêts à raconter votre activité.': 'إليك أساسيات {business}. أرقامك محدّثة وجاهزة لتحكي نشاطك.',
    'Assistant Sika': 'مساعد سيكا',
    'Votre copilote financier': 'مساعدك المالي',
    'Dettes et créances, alertes, prévision de trésorerie et rapport prêt à présenter — avec ou sans IA connectée.': 'الديون والمستحقات والتنبيهات وتوقعات النقد وتقرير جاهز للعرض — مع أو بدون ذكاء اصطناعي.',
    'Bonjour': 'صباح الخير',
    'Bon après-midi': 'مساء الخير',
    'Bonsoir': 'مساء الخير',
    'à {time}': 'الساعة {time}'
  };

  const ARY = {
    'Pilotage': 'التحكم',
    'Vue d’ensemble': 'نظرة عامة',
    'Assistant IA': 'المساعد الذكي',
    'Transactions': 'المعاملات',
    'Documents': 'الوثائق',
    'Outils': 'الأدوات',
    'Scanner un reçu': 'سكاني إيصال',
    'Rapports': 'التقارير',
    'Financement': 'التمويل',
    'Paramètres': 'الإعدادات',
    'Gérante': 'المسيرة',
    'Compte commerçant': 'حساب التاجر',
    'Données privées': 'بيانات خاصة',
    'Analyser un document': 'تحليل وثيقة',
    'Notifications': 'الإشعارات',
    'Voir tous mes documents': 'شوف كل الوثائق',
    'Accueil': 'الرئيسية',
    'Opérations': 'العمليات',
    'Scanner': 'سكاني',
    'Assistant': 'المساعد',
    'Dossier': 'الملف',
    'Un doute sur vos chiffres ?': 'واش عندك شك في الأرقام ديالك؟',
    'Scannez vos reçus au fil de la journée. Sika fait le tri.': 'سكاني الإيصالات ديالك على مدار اليوم. سيكا ترتبهم.',
    'Fermer le menu': 'سد القائمة',
    'Ouvrir le menu': 'فتح القائمة',
    'Ouvrir les paramètres': 'فتح الإعدادات',
    'Ouvrir le profil': 'فتح البروفيل',
    'Voir les notifications': 'شوف الإشعارات',
    'Fermer les notifications': 'سد الإشعارات',
    'Fermer': 'سد',
    'Aujourd’hui': 'اليوم',
    'Aujourd\'hui': 'اليوم',
    'Demain': 'غدا',
    'Hier': 'البارح',
    'Cette semaine': 'هاد السيمانة',
    'Ce mois': 'هاد الشهر',
    'Mois précédent': 'الشهر اللي فات',
    '30 derniers jours': 'آخر 30 يوم',
    'Trimestre': 'الربع',
    'Semestre': 'نصف السنة',
    'Toutes les périodes': 'كل الفترات',
    'Tous les types': 'كل الأنواع',
    'Toutes les opérations': 'كل العمليات',
    'Ajouter': 'زيد',
    'Ajouter une transaction': 'زيد معاملة',
    'Enregistrer': 'سجل',
    'Annuler': 'إلغاء',
    'Supprimer': 'حيد',
    'Modifier': 'بدل',
    'Exporter': 'صدر',
    'Imprimer': 'طبع',
    'Copier': 'نسخ',
    'Rechercher': 'قلب',
    'Réinitialiser': 'عاود',
    'Choisir une photo': 'اختار تصويرة',
    'Prendre une photo': 'خد تصويرة',
    'Recommencer': 'عاود المحاولة',
    'Valider': 'أكد',
    'Charger plus': 'زيد حمل',
    'Voir tout': 'شوف كلشي',
    'Tout afficher': 'وري كلشي',
    'Encaissements': 'المداخيل',
    'Dépenses': 'المصاريف',
    'Bénéfice net': 'الربح الصافي',
    'Trésorerie estimée': 'الكاش المتوقع',
    'Activité récente': 'آخر العمليات',
    'Voir toutes les opérations': 'شوف كل العمليات',
    'Conseil de Sika': 'نصيحة سيكا',
    'Journal de caisse': 'دفتر الصندوق',
    'Rechercher une opération…': 'قلب على معاملة…',
    'Aucune opération': 'ما كاين حتى معاملة',
    'Date': 'التاريخ',
    'Type': 'النوع',
    'Catégorie': 'الفئة',
    'Libellé': 'الوصف',
    'Montant': 'المبلغ',
    'Moyen de paiement': 'طريقة الدفع',
    'Source': 'المصدر',
    'Exporter en CSV': 'صدر CSV',
    'Tous les documents': 'كل الوثائق',
    'Scanner un document': 'سكاني وثيقة',
    'Importer un document': 'استورد وثيقة',
    'Vérifiez l’extraction': 'تحقق من الاستخراج',
    'Ajouter au journal': 'زيد للدفتر',
    'Rapport financier': 'التقرير المالي',
    'Dossier de financement': 'ملف التمويل',
    'Score de financement': 'درجة التمويل',
    'Votre copilote financier.': 'المساعد المالي ديالك.',
    'Alertes & anomalies': 'التنبيهات والمشاكل',
    'Tout est net': 'كلشي مزيان',
    'Trésorerie prévisionnelle · 45 jours': 'توقعات الكاش · 45 يوم',
    'Dettes & créances': 'الديون والفلوس اللي عند الناس',
    'Recommandations': 'التوصيات',
    'Rapport financier actualisé': 'تقرير مالي جديد',
    'Poser une question à Sika': 'سول سيكا',
    'Analyser avec l’IA': 'تحليل بالذكاء الاصطناعي',
    'Rédiger avec l’IA': 'كتب بالذكاء الاصطناعي',
    'Imprimer le rapport': 'طبع التقرير',
    'Envoyer': 'صيفط',
    'À recevoir': 'باش تتوصل',
    'À payer': 'باش تخلص',
    'En retard': 'متأخر',
    'Actif': 'نشيط',
    'Votre espace': 'المساحة ديالك',
    'Profil de l’entreprise': 'ملف الحانوت',
    'Nom du commerce': 'سمية الحانوت',
    'Nom du gérant': 'سمية المسير',
    'Téléphone': 'التيليفون',
    'Ville': 'المدينة',
    'Pays': 'البلاد',
    'Trésorerie de départ': 'الرصيد اللي بديتي بيه',
    'Enregistrer le profil': 'سجل البروفيل',
    'Préférences': 'التفضيلات',
    'Notifications et rappels': 'الإشعارات والتذكيرات',
    'Tri automatique des reçus': 'ترتيب أوتوماتيكي للإيصالات',
    'Analyses et conseils': 'التحليلات والنصائح',
    'Mes données': 'البيانات ديالي',
    'Exporter toutes mes données': 'صدر كل البيانات ديالي',
    'Exporter le journal de caisse': 'صدر دفتر الصندوق',
    'Réinitialiser l’application': 'عاود التطبيق',
    'Assistant IA (Claude)': 'المساعد الذكي (Claude)',
    'Tester la connexion': 'جرب الاتصال',
    'Charger les modèles': 'حمل النماذج',
    'Enregistrer la clé': 'سجل المفتاح',
    'Retirer la clé': 'حيد المفتاح',
    'Modèle utilisé': 'النموذج',
    'Clé API Anthropic': 'مفتاح Anthropic API',
    'Compte': 'الحساب',
    'Se déconnecter': 'خروج',
    'Changer de compte': 'بدل الحساب',
    'Langue': 'اللغة',
    'Langue de l’application': 'لغة التطبيق',
    'Devise': 'العملة',
    'Devise et montants': 'العملة والمبالغ',
    'Connecté en tant que': 'داخل بحال',
    'Mode démo': 'وضع الديمو',
    'Quitter la démo': 'خروج من الديمو',
    'Bienvenue': 'مرحبا',
    'Connexion': 'دخول',
    'Se connecter': 'دخول',
    'Créer un compte': 'أنشئ حساب',
    'E-mail ou téléphone': 'الإيميل ولا التيليفون',
    'Mot de passe': 'كلمة السر',
    'Confirmer le mot de passe': 'أكد كلمة السر',
    'C’est parti': 'يالله نبداو',
    'Créer mon compte': 'أنشئ حسابي',
    'Tester en mode démo': 'جرب وضع الديمو',
    'ou': 'ولا',
    'La clarté financière, pour chaque commerce.': 'الوضوح المالي لكل حانوت.',
    'Transformez vos reçus et vos ventes en une comptabilité claire, un suivi de trésorerie et un dossier de financement crédible.': 'بدّل الإيصالات والمبيعات ديالك لمحاسبة واضحة، وتتبع للكاش، وملف تمويل موثوق.',
    'Scanner vos reçus en quelques secondes': 'سكاني الإيصالات ديالك في ثواني',
    'Suivre ventes, dépenses, dettes et créances': 'تبع المبيعات والمصاريف والديون والفلوس اللي عند الناس',
    'Préparer un dossier de financement solide': 'وجّد ملف تمويل قوي',
    'Vos données restent sur cet appareil.': 'البيانات ديالك كتبقى في هاد الجهاز.',
    'Présentez-nous votre commerce.': 'عرفنا على الحانوت ديالك.',
    'Nom de la boutique': 'سمية الحانوت',
    'Créer mon espace': 'أنشئ المساحة ديالي',
    'Vous pourrez modifier ces informations dans les paramètres.': 'تقدر تبدل هاد المعلومات في الإعدادات.',
    'Identifiant déjà utilisé.': 'هاد المعرف مستعمل من قبل.',
    'Identifiant ou mot de passe incorrect.': 'المعرف ولا كلمة السر ماشي صحيحين.',
    'Mot de passe trop court (6 caractères minimum).': 'كلمة السر قصيرة بزاف (6 حروف على الأقل).',
    'Les mots de passe ne correspondent pas.': 'كلمتين السر ما متطابقينش.',
    'Indiquez un e-mail ou un numéro de téléphone valide.': 'دخل إيميل ولا رقم تيليفون صحيح.',
    'Renseignez le nom de la boutique, la ville et le pays.': 'عمر سمية الحانوت والمدينة والبلاد.',
    'La connexion sécurisée est indisponible dans ce navigateur.': 'الدخول الآمن ما متوفرش في هاد المتصفح.',
    'Compte introuvable. Créez un compte.': 'الحساب ما كاينش. أنشئ حساب.',
    'Impossible de créer le compte.': 'ما قدرناش ننشئو الحساب.',
    'Création impossible': 'ما قدرناش ننشئو',
    'Connexion impossible': 'ما قدرناش ندخلو',
    'Connexion réussie': 'دخلتي مزيان',
    'Compte créé': 'تصاوب الحساب',
    'Votre espace commerçant est prêt.': 'المساحة التجارية ديالك واجدة.',
    'Bon retour sur Sika.': 'مرحبا بيك عاوتاني في سيكا.',
    'Mode démo activé': 'وضع الديمو تفعّل',
    'Explorez Sika avec les données d’Awa Diallo.': 'كتاشف سيكا ببيانات عوة ديالو.',
    'Données importées': 'البيانات تصدرات',
    'Vos anciennes données locales ont été rattachées à ce compte.': 'البيانات المحلية القديمة ديالك تربطات بهاد الحساب.',
    'Bienvenue sur Sika': 'مرحبا في سيكا',
    'Se connecter à votre espace': 'دخول للمساحة ديالك',
    'Accédez à vos chiffres, vos documents et votre dossier.': 'شوف الأرقام والوثائق والملف ديالك.',
    'Créez votre espace commerçant': 'أنشئ المساحة التجارية ديالك',
    'Quelques secondes suffisent pour commencer.': 'شي ثواني وتبدا.',
    'Prototype local : vos comptes et vos données restent dans ce navigateur.': 'نموذج محلي: الحسابات والبيانات ديالك كيبقاو في هاد المتصفح.',
    'Les comptes sont locaux à ce navigateur.': 'الحسابات محلية في هاد المتصفح.',
    'Réinitialiser la démo': 'عاود الديمو',
    'Restaurer les données de démonstration': 'رجع بيانات الديمو',
    'Effacer mes opérations': 'حيد العمليات ديالي',
    'Conserver mon profil, effacer les opérations': 'خلي البروفيل، حيد العمليات',
    'Votre profil, vos préférences et la gestion de vos données locales.': 'البروفيل، التفضيلات، وإدارة البيانات المحلية ديالك.',
    'Le changement de langue est immédiat.': 'تبديل اللغة فوري.',
    'Choisissez la langue et la devise de votre espace.': 'اختار اللغة والعملة ديال المساحة ديالك.',
    'Espace local et privé': 'مساحة محلية وخاصة',
    'Vos transactions, documents et synthèses sont isolés par compte.': 'المعاملات والوثائق والملخصات ديالك معزولين حسب الحساب.',
    'Aucune donnée de démonstration n’est visible par un nouveau compte.': 'الحساب الجديد ما كيشوفش بيانات الديمو.',
    'Une identité financière pour les petits commerces.': 'هوية مالية للحوانت الصغيرة.',
    'Votre activité, en toute clarté': 'النشاط ديالك، بوضوح',
    'Données fictives, stockées dans ce navigateur.': 'بيانات وهمية، مخزنة في هاد المتصفح.',
    'Votre session et vos données locales.': 'الجلسة والبيانات المحلية ديالك.',
    'Données fictives — aucun compte réel': 'بيانات وهمية — ما كاين حتى حساب حقيقي',
    'Compte local': 'حساب محلي',
    'Le changement de langue est immédiat. La devise s’applique à tous les montants et aux nouveaux exports.': 'تبديل اللغة فوري. العملة كتطبق على كل المبالغ والتصديرات الجديدة.',
    'Ces informations personnalisent vos rapports, votre dossier de financement et la devise de vos montants.': 'هاد المعلومات كتخصص التقارير وملف التمويل والعملة ديال المبالغ ديالك.',
    'Connexion ou création de compte': 'دخول ولا إنشاء حساب',
    'Démo réinitialisée': 'الديمو تعاود',
    'Opérations effacées': 'العمليات تحيدو',
    'Les données de démonstration ont été restaurées.': 'بيانات الديمو رجعو.',
    'Votre profil est conservé, vos opérations ont été supprimées.': 'البروفيل بقى، والعمليات تحيدو.',
    'Commerçant': 'تاجر',
    'Impossible de sauvegarder': 'ما قدرناش نسجلو',
    'Le stockage du navigateur est saturé. Exportez vos données puis retirez un document.': 'البلاصة في المتصفح عامرة. صدر البيانات ديالك ومن بعد حيد وثيقة.',
    'Démo': 'ديمو',
    'Local': 'محلي',
    'commerçant': 'تاجر',
    'Ces informations apparaissent sur vos rapports et votre dossier.': 'هاد المعلومات كتبان في التقارير والملف ديالك.',
    'Adaptez le comportement de Sika à votre quotidien.': 'كيّف سلوك سيكا مع النهار ديالك.',
    'Recevoir un rappel lorsqu’un justificatif manque.': 'توصلك تذكير ملي تنقص وثيقة.',
    'Classer automatiquement les documents par catégorie.': 'ترتيب الوثائق أوتوماتيكياً حسب الفئة.',
    'Afficher l’œil de Sika et les recommandations personnalisées.': 'وري تحليلات سيكا والتوصيات المخصصة.',
    'Exportez ou réinitialisez les informations stockées sur cet appareil.': 'صدر ولا عاود المعلومات المخزنة في هاد الجهاز.',
    'Fichier CSV compatible tableur': 'ملف CSV متوافق مع جداول البيانات',
    'Vos données ne quittent pas cet appareil. Pensez à exporter régulièrement votre journal.': 'البيانات ديالك ما كتخرجش من هاد الجهاز. متنساش تصدر الدفتر بانتظام.',
    'Connectez votre clé Anthropic pour des analyses, un rapport rédigé et la lecture intelligente des reçus.': 'ربط مفتاح Anthropic باش تحصل على تحليلات وتقرير مكتوب وقراءة ذكية للإيصالات.',
    'Vos transactions, documents et synthèses sont isolés par compte. Aucune donnée de démonstration n’est visible par un nouveau compte.': 'المعاملات والوثائق والملخصات ديالك معزولين حسب الحساب. الحساب الجديد ما كيشوفش بيانات الديمو.',
    'L’extraction et l’analyse fonctionnent directement dans votre navigateur.': 'الاستخراج والتحليل كيخدمو مباشرة في المتصفح ديالك.',
    'Profil enregistré': 'البروفيل تسجل',
    'Vos informations sont à jour dans tous vos documents.': 'المعلومات ديالك محدثة في كل الوثائق.',
    'Données exportées': 'البيانات تصدرات',
    'Le fichier JSON contient vos opérations, documents et préférences.': 'ملف JSON فيه العمليات والوثائق والتفضيلات ديالك.',
    'Sika transforme les reçus, les ventes et les dépenses du quotidien en une comptabilité claire et en un dossier de financement crédible.': 'سيكا كتحول الإيصالات والمبيعات والمصاريف اليومية لمحاسبة واضحة وملف تمويل موثوق.',
    'Bonjour, {name}': 'صباح الخير، {name}',
    'Bon après-midi, {name}': 'مساء الخير، {name}',
    'Bonsoir, {name}': 'مساء الخير، {name}',
    'Voici l’essentiel de {business}. Vos chiffres sont à jour et prêts à raconter votre activité.': 'ها أهم شي في {business}. الأرقام ديالك محدثة وواجدة تحكي النشاط ديالك.',
    'Assistant Sika': 'مساعد سيكا',
    'Votre copilote financier': 'المساعد المالي ديالك',
    'Dettes et créances, alertes, prévision de trésorerie et rapport prêt à présenter — avec ou sans IA connectée.': 'الديون والفلوس اللي عند الناس والتنبيهات وتوقعات الكاش وتقرير واجد للعرض — مع ولا بلا ذكاء اصطناعي.',
    'Bonjour': 'صباح الخير',
    'Bon après-midi': 'مساء الخير',
    'Bonsoir': 'مساء الخير',
    'à {time}': 'الساعة {time}'
  };

  const DICTS = { en: EN, ar: AR, ary: ARY };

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
