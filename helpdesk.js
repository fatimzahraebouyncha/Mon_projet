/* =========================================================
   TrackMoney — aide intégrée de l'assistant
   Répond sans connexion ni clé API : comment faire dans l'app,
   conseils simples de gestion, et questions sur les chiffres du
   compte connecté (calculés uniquement sur ses propres données).
   Avec une clé API, ce guide est aussi donné à Claude.
   Chargé avant app.js : ne fait que déclarer des fonctions.
   ========================================================= */
'use strict';

const HELP_SUGGESTIONS = [
  'Comment scanner un reçu ?',
  'Combien j’ai gagné ce mois ?',
  'Qui me doit de l’argent ?',
  'Comment enregistrer un paiement ?',
  'Un conseil pour ma trésorerie'
];

const HELP_TOPICS = [
  // ---- Vos chiffres (calculés sur le compte connecté)
  { keys: ['combien j ai gagne', 'gagne ce mois', 'resultat du mois', 'benefice du mois', 'mon benefice', 'bilan du mois', 'mes chiffres', 'ce mois ci'], weight: 2, compute: 'month' },
  { keys: ['ma tresorerie', 'mon solde', 'combien j ai', 'argent disponible', 'ma caisse', 'combien il me reste'], weight: 2, compute: 'treasury' },
  { keys: ['qui me doit', 'me doivent', 'mes creances', 'clients me doivent', 'a recevoir'], weight: 2, compute: 'receivables' },
  { keys: ['je dois', 'mes dettes', 'ce que je dois', 'a payer', 'fournisseurs a payer'], weight: 2, compute: 'debts' },
  { keys: ['plus grosse depense', 'ou part mon argent', 'ou va mon argent', 'je depense le plus', 'mes depenses'], weight: 2, compute: 'topExpense' },

  // ---- Comment faire dans l'app
  { keys: ['scanner', 'scan', 'photo', 'recu', 'facture', 'ticket', 'importer une facture', 'ocr'], view: 'scanner', label: 'Scanner un reçu',
    answer: 'Touchez « Scanner », prenez la photo du reçu ou choisissez-la dans la galerie. L’app lit la date, le montant, la TVA et le fournisseur. Vérifiez, corrigez si besoin, puis « Ajouter à ma comptabilité ». C’est rangé.' },
  { keys: ['ajouter', 'nouvelle vente', 'vente', 'depense', 'operation', 'saisir', 'encaissement', 'noter'], view: 'transactions', label: 'Voir mes opérations',
    answer: '« Ajouter une opération » sur l’accueil ou dans Transactions. Choisissez Entrée (une vente) ou Sortie (une dépense), le montant et la date. C’est tout.' },
  { keys: ['modifier', 'supprimer', 'effacer', 'corriger', 'erreur'], view: 'transactions', label: 'Voir mes opérations',
    answer: 'Dans Transactions, touchez la ligne : vous pouvez la modifier, ou la supprimer avec le bouton en bas de la fenêtre.' },
  { keys: ['chercher', 'rechercher', 'trouver', 'filtre', 'filtrer'], view: 'transactions', label: 'Voir mes opérations',
    answer: 'Dans Transactions : la barre de recherche trouve un nom, un client ou un montant, et les filtres trient Entrées / Sorties et la période.' },
  { keys: ['document', 'justificatif', 'mes factures', 'archive'], view: 'documents', label: 'Mes documents',
    answer: 'Toutes vos photos sont dans Documents, chacune reliée à son opération. Touchez-en une pour la voir.' },
  { keys: ['client', 'fournisseur', 'fiche', 'credit', 'ardoise', 'supprimer un client', 'supprimer un fournisseur', 'ajouter un client', 'ajouter un fournisseur'], view: 'partners', label: 'Clients & fournisseurs',
    answer: 'Dans « Clients & fournisseurs » : + Client ou + Fournisseur. Ouvrez ensuite la fiche pour noter ce qu’il vous doit (À recevoir) ou ce que vous lui devez (À payer).' },
  { keys: ['paiement', 'payer', 'encaisser', 'rembourser', 'regler', 'partiel', 'acompte', 'avance'], view: 'partners', label: 'Clients & fournisseurs',
    answer: 'Ouvrez la fiche du client ou du fournisseur, puis « Encaisser » ou « Payer ». Vous pouvez régler une partie seulement : le reste se met à jour tout seul et l’opération est ajoutée au journal.' },
  { keys: ['moyen de paiement', 'carte', 'cheque', 'virement', 'especes', 'mobile money'],
    answer: 'Chaque opération et chaque paiement a son moyen : espèces, carte, virement, chèque, Mobile Money. Le total par moyen du mois est en bas de « Clients & fournisseurs ».' },
  { keys: ['tva', 'taxe', 'ht', 'ttc'],
    answer: 'Au scan, l’app lit la TVA si elle figure sur la facture, et vous pouvez la corriger. Bon réflexe : mettez de côté la TVA que vous encaissez, elle n’est pas à vous. Pour les déclarations, voyez avec votre comptable.' },
  { keys: ['rapport', 'pdf', 'imprimer', 'synthese', 'bilan', 'etat'], view: 'report', label: 'Mes rapports',
    answer: 'Rapports → choisissez la période → « Exporter en PDF ». Vous pouvez aussi copier le résumé pour l’envoyer par message.' },
  { keys: ['exporter', 'export', 'excel', 'csv', 'sauvegarde', 'backup'], view: 'settings', label: 'Paramètres',
    answer: 'Paramètres → Mes données : « Exporter toutes mes données » pour une sauvegarde complète, ou le journal en CSV pour Excel. Faites une sauvegarde de temps en temps.' },
  { keys: ['nouveau telephone', 'changer de telephone', 'importer', 'autre appareil', 'transferer', 'autre telephone'], view: 'settings', label: 'Paramètres',
    answer: 'Sur l’ancien téléphone : Paramètres → Exporter toutes mes données. Sur le nouveau : connectez-vous, puis Paramètres → Importer une sauvegarde.' },
  { keys: ['mot de passe oublie', 'oublie', 'code de recuperation', 'recuperation', 'reinitialiser'],
    answer: 'Sur l’écran de connexion : « Mot de passe oublié ? », puis votre identifiant et votre code de récupération (TM-…). Vous avez perdu le code mais vous êtes connecté ? Paramètres → Compte → Nouveau code de récupération.' },
  { keys: ['changer le mot de passe', 'changer mot de passe', 'nouveau mot de passe'], view: 'settings', label: 'Paramètres',
    answer: 'Paramètres → Compte → Changer le mot de passe.' },
  { keys: ['devise', 'monnaie', 'dirham', 'mad', 'fcfa', 'euro', 'langue', 'anglais', 'arabe'], view: 'settings', label: 'Paramètres',
    answer: 'Paramètres → langue et devise. Les montants ne sont pas convertis : seul le symbole change.' },
  { keys: ['pret', 'financement', 'banque', 'score', 'dossier', 'microfinance'], view: 'financing', label: 'Financement',
    answer: 'Votre score (sur 100) monte avec des mois réguliers d’opérations et des justificatifs. Le simulateur donne une mensualité indicative, et « Aperçu du dossier » prépare un PDF pour la banque.' },
  { keys: ['securite', 'prive', 'qui peut voir', 'donnees', 'confidentiel', 'chiffre'],
    answer: 'Vos données restent sur cet appareil, chiffrées avec votre mot de passe. Un autre compte, même sur le même téléphone, ne peut pas les lire.' },
  { keys: ['demo', 'exemple', 'awa'],
    answer: 'Le mode démo montre des données fictives. Pour vos vrais chiffres, quittez la démo et créez votre compte : il démarre vide.' },
  { keys: ['cle api', 'claude', 'intelligence artificielle', 'anthropic'], view: 'settings', label: 'Paramètres',
    answer: 'Je réponds déjà sans clé. Avec une clé API Anthropic (Paramètres → Assistant IA), la lecture des reçus et les réponses deviennent plus précises.' },
  { keys: ['deconnecter', 'deconnexion', 'quitter'], view: 'settings', label: 'Paramètres',
    answer: 'Paramètres → Compte → Se déconnecter.' },

  // ---- Conseils de gestion
  { keys: ['conseil pour ma tresorerie', 'conseil tresorerie', 'tresorerie', 'benefice', 'marge', 'cash', 'liquidite'],
    answer: 'Le bénéfice, c’est ventes − dépenses sur une période. La trésorerie, c’est l’argent vraiment disponible. On peut faire du bénéfice et manquer de cash si les clients paient en retard : suivez vos créances et gardez une petite réserve.' },
  { keys: ['reduire', 'economiser', 'charges', 'couter moins', 'trop de depenses'], compute: 'saveTip' },
  { keys: ['retard', 'relancer', 'ne paie pas', 'impaye', 'recouvrer'],
    answer: 'Relancez tôt et poliment, un message suffit souvent. Notez chaque promesse de paiement dans la fiche du client, et évitez de refaire crédit à quelqu’un qui a déjà du retard.' },
  { keys: ['prix', 'tarif', 'fixer', 'combien vendre', 'prix de vente'],
    answer: 'Prix = coût d’achat + vos frais + votre marge. Exemple : un produit acheté 80, 10 de frais, 25 % de marge → environ 113.' },
  { keys: ['argent perso', 'personnel', 'separer', 'salaire', 'me payer'],
    answer: 'Séparez l’argent du commerce et le vôtre. Versez-vous un salaire fixe (une Sortie « Salaire ») plutôt que de piocher dans la caisse.' },
  { keys: ['reserve', 'epargne', 'imprevu', 'coussin', 'mettre de cote'],
    answer: 'Visez une réserve d’au moins un mois de dépenses. Mettez un petit montant de côté chaque bonne semaine.' },
  { keys: ['habitude', 'conseil', 'astuce', 'ameliorer', 'organiser'],
    answer: 'Le meilleur réflexe : notez ou scannez chaque vente et chaque reçu le jour même. Trente secondes par jour, et vos rapports et votre dossier de financement se construisent tout seuls.' },
  { keys: ['stock', 'inventaire', 'marchandise'],
    answer: 'Achetez en petites quantités ce qui se vend vite, et classez ces achats en catégorie « Achats » pour voir combien le stock vous coûte chaque mois.' }
];

function helpNormalize(text) {
  return ` ${normalizeName(text)} `;
}

function helpCompute(kind) {
  const hasData = state && state.transactions.length;
  if (kind === 'month') {
    if (!hasData) return { text: 'Pas encore d’opérations. Ajoutez une vente ou scannez un reçu, et je vous donne vos chiffres.' };
    const { current, label } = getPeriodData('month');
    return {
      text: `Ce mois-ci (${label}) : **${formatAmount(current.income)}** encaissés, **${formatAmount(current.expense)}** dépensés. Bénéfice : **${formatAmount(current.net)}**.`,
      view: 'report',
      label: 'Voir le rapport'
    };
  }
  if (kind === 'treasury') {
    return {
      text: `Trésorerie estimée : **${formatAmount(getTreasuryNow())}** (trésorerie de départ + entrées − sorties).`,
      view: 'overview',
      label: 'Vue d’ensemble'
    };
  }
  if (kind === 'receivables' || kind === 'debts') {
    const isClient = kind === 'receivables';
    const rows = contactBalances()
      .filter(row => row.contact.kind === (isClient ? 'client' : 'supplier') && row.remaining > 0)
      .sort((a, b) => b.remaining - a.remaining);
    if (!rows.length) {
      return {
        text: isClient ? 'Personne ne vous doit d’argent pour le moment.' : 'Vous ne devez rien à vos fournisseurs pour le moment.',
        view: 'partners',
        label: 'Clients & fournisseurs'
      };
    }
    const total = rows.reduce((sum, row) => sum + row.remaining, 0);
    const lines = rows.slice(0, 5).map(row => `- ${row.contact.name} : ${formatAmount(row.remaining)}${row.overdueCount ? ' (en retard)' : ''}`).join('\n');
    return {
      text: `${isClient ? 'On vous doit' : 'Vous devez'} **${formatAmount(total)}** au total :\n${lines}`,
      view: 'partners',
      label: 'Clients & fournisseurs'
    };
  }
  if (kind === 'topExpense' || kind === 'saveTip') {
    const { current } = getPeriodData('month');
    const top = getBreakdown(current.transactions || [], 'expense')[0];
    const tip = 'Négociez un prix de gros ou un délai avec ce fournisseur, et suivez cette catégorie chaque semaine.';
    if (!top) {
      return { text: kind === 'saveTip'
        ? 'Regardez chaque mois votre plus grosse catégorie de dépenses : c’est là qu’on gagne le plus. Notez vos dépenses pour que je puisse vous la montrer.'
        : 'Pas encore de dépenses ce mois-ci.' };
    }
    return {
      text: `Votre plus grosse dépense ce mois-ci : **${top.category}**, ${formatAmount(top.amount)} (${Math.round(top.share)} % de vos dépenses). ${tip}`,
      view: 'report',
      label: 'Voir le rapport'
    };
  }
  return null;
}

/* Réponse locale : sujet le plus proche de la question, ou liste de ce que l'aide sait faire. */
function answerLocally(question) {
  const text = helpNormalize(question);
  let best = null;
  let bestScore = 0;
  HELP_TOPICS.forEach(topic => {
    let score = 0;
    topic.keys.forEach(key => {
      const needle = ` ${normalizeName(key)} `;
      if (text.includes(needle)) score += needle.trim().split(' ').length;
    });
    if (score) score += topic.weight || 0;
    if (score > bestScore) {
      best = topic;
      bestScore = score;
    }
  });
  if (best) {
    const computed = best.compute ? helpCompute(best.compute) : null;
    if (computed) return computed;
    return { text: best.answer, view: best.view, label: best.label };
  }
  return {
    text: 'Je n’ai pas encore la réponse à ça. Je peux vous aider pour : scanner un reçu, ajouter une opération, clients et fournisseurs, paiements, rapports, mot de passe, sauvegarde… ou vos chiffres du mois.'
  };
}

function localAnswerMessage(question) {
  const answer = answerLocally(question);
  return { role: 'assistant', content: answer.text, view: answer.view || '', label: answer.label || '' };
}

/* Guide de l'app transmis à Claude quand une clé API est connectée. */
function helpGuideText() {
  return HELP_TOPICS
    .filter(topic => topic.answer)
    .map(topic => `- ${topic.answer}`)
    .join('\n');
}
