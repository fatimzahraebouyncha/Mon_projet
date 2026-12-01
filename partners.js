/* =========================================================
   TrackMoney — clients, fournisseurs, dettes et paiements
   Les fiches (state.contacts) appartiennent au compte connecté,
   comme tout le reste de ses données. Les dettes (à payer) et
   créances (à recevoir) sont reliées à une fiche et gardent
   l'historique de leurs paiements, partiels ou complets.
   Chaque paiement crée l'opération correspondante dans le
   journal (comptabilité de trésorerie) avec son moyen de paiement.
   Ce fichier est chargé avant app.js : il ne fait que déclarer
   des fonctions, appelées une fois l'application démarrée.
   ========================================================= */
'use strict';

const PAYMENT_METHODS = ['Espèces', 'Carte bancaire', 'Virement', 'Chèque', 'Mobile Money', 'Autre'];
const partnerFilters = { kind: 'client', search: '' };
let openPartnerId = null;

function roundMoney(value) {
  return Math.round((Number(value) || 0) * 100) / 100;
}

function contactKindForDue(kind) {
  return kind === 'receivable' ? 'client' : 'supplier';
}

function dueKindForContact(kind) {
  return kind === 'client' ? 'receivable' : 'debt';
}

function dueItemPaid(item) {
  return roundMoney((item && Array.isArray(item.payments) ? item.payments : [])
    .reduce((sum, payment) => sum + (Number(payment.amount) || 0), 0));
}

function paymentMethodOptionsHTML(selected = 'Espèces') {
  return PAYMENT_METHODS.map(method => (
    `<option value="${escapeHTML(method)}" ${method === selected ? 'selected' : ''}>${escapeHTML(SikaI18n.tr(method))}</option>`
  )).join('');
}

/* ---------- Données ---------- */
function newContact(kind, name, extra = {}) {
  return {
    id: uid(kind === 'client' ? 'cli' : 'sup'),
    kind: kind === 'client' ? 'client' : 'supplier',
    name: String(name || '').trim(),
    phone: '',
    email: '',
    note: '',
    createdAt: new Date().toISOString(),
    ...extra
  };
}

/* Complète des données chargées (ancien format compris) : fiches,
   liens entre échéances et fiches, historique des paiements. */
function normalizePartnersState(target) {
  if (!target) return target;
  target.contacts = Array.isArray(target.contacts)
    ? target.contacts.filter(contact => contact && contact.id && String(contact.name || '').trim())
    : [];
  target.contacts.forEach(contact => {
    contact.kind = contact.kind === 'supplier' ? 'supplier' : 'client';
    contact.phone = contact.phone || '';
    contact.email = contact.email || '';
    contact.note = contact.note || '';
  });
  const byName = new Map(target.contacts.map(contact => [`${contact.kind}|${normalizeName(contact.name)}`, contact]));
  const ids = new Set(target.contacts.map(contact => contact.id));
  ['debts', 'receivables'].forEach(listName => {
    const kind = listName === 'debts' ? 'supplier' : 'client';
    target[listName] = (Array.isArray(target[listName]) ? target[listName] : []).filter(Boolean).map(item => {
      const next = { ...item };
      next.amount = roundMoney(next.amount);
      next.payments = Array.isArray(next.payments) ? next.payments.filter(payment => payment && payment.id) : [];
      const left = roundMoney(next.amount - dueItemPaid(next));
      next.status = next.status === 'settled' || (next.payments.length && left <= 0) ? 'settled' : 'open';
      if (!next.contactId || !ids.has(next.contactId)) {
        const key = `${kind}|${normalizeName(next.party)}`;
        let contact = byName.get(key);
        if (!contact && String(next.party || '').trim()) {
          contact = newContact(kind, next.party, { createdAt: next.createdAt || new Date().toISOString() });
          target.contacts.push(contact);
          byName.set(key, contact);
          ids.add(contact.id);
        }
        next.contactId = contact ? contact.id : null;
      }
      return next;
    });
  });
  return target;
}

function findContact(id) {
  return state && Array.isArray(state.contacts) ? state.contacts.find(contact => contact.id === id) || null : null;
}

function findContactByName(name, kind) {
  const key = normalizeName(name);
  if (!key || !state) return null;
  return (state.contacts || []).find(contact => contact.kind === kind && normalizeName(contact.name) === key) || null;
}

function ensureContact(name, kind) {
  const clean = String(name || '').trim();
  if (!clean || !state) return null;
  state.contacts = Array.isArray(state.contacts) ? state.contacts : [];
  let contact = findContactByName(clean, kind);
  if (!contact) {
    contact = newContact(kind, clean);
    state.contacts.push(contact);
  }
  return contact;
}

function linkDueToContact(item, dueKind) {
  const contact = ensureContact(item.party, contactKindForDue(dueKind));
  item.contactId = contact ? contact.id : null;
  if (contact) item.party = contact.name;
  return contact;
}

function findRawDue(id) {
  if (!state || !id) return null;
  for (const listName of ['debts', 'receivables']) {
    const item = (state[listName] || []).find(entry => entry.id === id);
    if (item) return { item, listName };
  }
  return null;
}

function findPayment(paymentId) {
  if (!state || !paymentId) return null;
  for (const listName of ['debts', 'receivables']) {
    for (const item of state[listName] || []) {
      const payment = (item.payments || []).find(entry => entry.id === paymentId);
      if (payment) return { item, payment, listName };
    }
  }
  return null;
}

function recomputeDueStatus(item) {
  const left = roundMoney((Number(item.amount) || 0) - dueItemPaid(item));
  if (left <= 0 && (item.payments || []).length) {
    item.status = 'settled';
    const last = (item.payments || []).map(payment => payment.date).filter(Boolean).sort().pop();
    item.settledAt = item.settledAt || last || todayISO();
  } else {
    item.status = 'open';
    delete item.settledAt;
  }
}

function contactBalances() {
  if (!state) return [];
  const items = allDueItems();
  return (state.contacts || []).map(contact => {
    const own = items.filter(item => item.contactId === contact.id);
    const open = own.filter(item => !item.settled);
    return {
      contact,
      items: own,
      openCount: open.length,
      overdueCount: open.filter(item => item.overdue).length,
      total: roundMoney(own.reduce((sum, item) => sum + (Number(item.amount) || 0), 0)),
      paid: roundMoney(own.reduce((sum, item) => sum + item.paid, 0)),
      remaining: roundMoney(open.reduce((sum, item) => sum + item.remaining, 0))
    };
  });
}

/* Garde les paiements alignés quand l'opération liée change dans le journal. */
function unlinkPaymentForTransaction(transactionId) {
  if (!state || !transactionId) return false;
  for (const listName of ['debts', 'receivables']) {
    for (const item of state[listName] || []) {
      const before = (item.payments || []).length;
      item.payments = (item.payments || []).filter(payment => payment.transactionId !== transactionId);
      if (item.payments.length !== before) {
        recomputeDueStatus(item);
        return true;
      }
    }
  }
  return false;
}

function syncPaymentFromTransaction(transaction) {
  if (!state || !transaction || !transaction.paymentId) return false;
  const found = findPayment(transaction.paymentId);
  if (!found) return false;
  found.payment.amount = roundMoney(transaction.amount);
  found.payment.date = transaction.date;
  found.payment.method = transaction.method;
  recomputeDueStatus(found.item);
  return true;
}

function populatePartyOptions(dueKind) {
  const list = $('#partyOptions');
  if (!list || !state) return;
  const kind = contactKindForDue(dueKind);
  list.innerHTML = (state.contacts || [])
    .filter(contact => contact.kind === kind)
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(contact => `<option value="${escapeHTML(contact.name)}"></option>`)
    .join('');
}

function refreshPartnerViews() {
  renderCurrentPage();
  if ($('#partnerDialog')?.open) renderPartnerDialog();
  updateChrome();
}

function resetPartnersUI() {
  partnerFilters.kind = 'client';
  partnerFilters.search = '';
  openPartnerId = null;
  ['#partnerDialogBody', '#paymentDue', '#partyOptions'].forEach(selector => {
    const element = $(selector);
    if (element) element.innerHTML = '';
  });
  ['#contactForm', '#paymentForm'].forEach(selector => $(selector)?.reset());
}

/* ---------- Page « Clients & fournisseurs » ---------- */
function partnerRowsFor(kind) {
  const search = normalizeName(partnerFilters.search);
  return contactBalances()
    .filter(row => row.contact.kind === kind)
    .filter(row => !search || normalizeName(`${row.contact.name} ${row.contact.phone} ${row.contact.email}`).includes(search))
    .sort((a, b) => (
      (b.overdueCount > 0) - (a.overdueCount > 0)
      || b.remaining - a.remaining
      || a.contact.name.localeCompare(b.contact.name)
    ));
}

function partnerListHTML(kind) {
  const rows = partnerRowsFor(kind);
  if (!rows.length) {
    const hasAny = (state.contacts || []).some(contact => contact.kind === kind);
    if (hasAny) return `<div class="partners-empty"><p>Aucun résultat.</p></div>`;
    return kind === 'client'
      ? `<div class="partners-empty">
          <strong>Aucun client pour l’instant.</strong>
          <p>Ajoutez un client pour suivre ce qu’il vous doit.</p>
          <button type="button" class="btn btn-primary btn-sm" data-action="partner-add" data-kind="client">${icon('plus', 'icon-sm')} Ajouter un client</button>
        </div>`
      : `<div class="partners-empty">
          <strong>Aucun fournisseur pour l’instant.</strong>
          <p>Ajoutez un fournisseur pour suivre ce que vous lui devez.</p>
          <button type="button" class="btn btn-primary btn-sm" data-action="partner-add" data-kind="supplier">${icon('plus', 'icon-sm')} Ajouter un fournisseur</button>
        </div>`;
  }
  return rows.map(row => {
    const { contact } = row;
    let stateLabel = 'À jour';
    let stateClass = 'ok';
    if (row.overdueCount) { stateLabel = 'En retard'; stateClass = 'overdue'; }
    else if (row.remaining > 0) { stateLabel = contact.kind === 'client' ? 'À encaisser' : 'À payer'; stateClass = 'open'; }
    const count = row.openCount ? SikaI18n.trf('{count} en cours', { count: row.openCount }) : '';
    return `
      <button type="button" class="partner-row" data-action="partner-open" data-id="${escapeHTML(contact.id)}">
        <span class="partner-avatar ${contact.kind}" aria-hidden="true">${escapeHTML(getInitials(contact.name, '?'))}</span>
        <span class="partner-main">
          <strong data-no-translate>${escapeHTML(contact.name)}</strong>
          ${contact.phone || count ? `<small>${contact.phone ? `<span data-no-translate>${escapeHTML(contact.phone)}</span>` : ''}${contact.phone && count ? ' · ' : ''}${escapeHTML(count)}</small>` : ''}
        </span>
        <span class="partner-balance">
          <strong>${formatAmount(row.remaining)}</strong>
          <small class="partner-state ${stateClass}">${escapeHTML(SikaI18n.tr(stateLabel))}</small>
        </span>
      </button>`;
  }).join('');
}

function paymentMethodsCardHTML() {
  const period = getPeriodData('month');
  const transactions = (period.current && period.current.transactions) || [];
  const rows = PAYMENT_METHODS.map(method => {
    const own = transactions.filter(tx => (PAYMENT_METHODS.includes(tx.method) ? tx.method : 'Autre') === method);
    return {
      method,
      income: roundMoney(own.filter(tx => tx.type === 'income').reduce((sum, tx) => sum + (Number(tx.amount) || 0), 0)),
      expense: roundMoney(own.filter(tx => tx.type === 'expense').reduce((sum, tx) => sum + (Number(tx.amount) || 0), 0))
    };
  }).filter(row => row.income || row.expense);
  return `
    <section class="card methods-card">
      <div class="card-head">
        <div>
          <h2 class="card-title">Moyens de paiement</h2>
          <p class="card-subtitle">${escapeHTML(period.label || '')}</p>
        </div>
      </div>
      ${rows.length ? `
        <table class="methods-table">
          <thead><tr><th>Moyen</th><th>Encaissé</th><th>Payé</th></tr></thead>
          <tbody>
            ${rows.map(row => `<tr><td>${escapeHTML(SikaI18n.tr(row.method))}</td><td>${formatAmount(row.income)}</td><td>${formatAmount(row.expense)}</td></tr>`).join('')}
          </tbody>
        </table>` : `<p class="partner-muted">Aucun paiement ce mois-ci.</p>`}
    </section>`;
}

function renderPartners() {
  const page = $('.page[data-page="partners"]');
  if (!page || !state) return;
  const rows = contactBalances();
  const clients = rows.filter(row => row.contact.kind === 'client');
  const suppliers = rows.filter(row => row.contact.kind === 'supplier');
  const clientsOwe = roundMoney(clients.reduce((sum, row) => sum + row.remaining, 0));
  const suppliersOwed = roundMoney(suppliers.reduce((sum, row) => sum + row.remaining, 0));
  const overdue = rows.reduce((sum, row) => sum + row.overdueCount, 0);
  const kind = partnerFilters.kind === 'supplier' ? 'supplier' : 'client';

  page.innerHTML = `
    <div class="page-head">
      <div class="page-head-main">
        <h1 class="page-title" id="partnersTitle">Clients & fournisseurs<em>.</em></h1>
      </div>
      <div class="page-actions">
        <button type="button" class="btn btn-secondary" data-action="partner-add" data-kind="supplier">${icon('plus', 'icon-sm')} Fournisseur</button>
        <button type="button" class="btn btn-primary" data-action="partner-add" data-kind="client">${icon('plus', 'icon-sm')} Client</button>
      </div>
    </div>

    <div class="partners-summary">
      <article class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">Les clients vous doivent</span><span class="kpi-icon income">${icon('arrow-down-left')}</span></div>
        <div class="kpi-value">${formatNumber(clientsOwe)}<small>${CURRENCY}</small></div>
      </article>
      <article class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">Vous devez aux fournisseurs</span><span class="kpi-icon expense">${icon('arrow-up-right')}</span></div>
        <div class="kpi-value">${formatNumber(suppliersOwed)}<small>${CURRENCY}</small></div>
      </article>
      <article class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">Échéances en retard</span><span class="kpi-icon">${icon('clock')}</span></div>
        <div class="kpi-value">${overdue}</div>
      </article>
    </div>

    <div class="partners-toolbar">
      <div class="segmented" role="group" aria-label="Type de fiche">
        <button type="button" class="segmented-btn ${kind === 'client' ? 'is-active' : ''}" data-action="partner-kind" data-value="client">${escapeHTML(SikaI18n.trf('Clients ({count})', { count: clients.length }))}</button>
        <button type="button" class="segmented-btn ${kind === 'supplier' ? 'is-active' : ''}" data-action="partner-kind" data-value="supplier">${escapeHTML(SikaI18n.trf('Fournisseurs ({count})', { count: suppliers.length }))}</button>
      </div>
      <label class="search-field">
        ${icon('search')}
        <input type="search" id="partnerSearch" placeholder="Rechercher un nom ou un téléphone" value="${escapeHTML(partnerFilters.search)}" autocomplete="off">
      </label>
    </div>

    <div class="partner-list" id="partnerList">${partnerListHTML(kind)}</div>

    ${paymentMethodsCardHTML()}`;

  $('#partnerSearch', page)?.addEventListener('input', event => {
    partnerFilters.search = event.target.value;
    const list = $('#partnerList');
    if (list) {
      list.innerHTML = partnerListHTML(partnerFilters.kind === 'supplier' ? 'supplier' : 'client');
      SikaI18n.refresh();
    }
  });
}

/* ---------- Fiche détaillée ---------- */
function partnerItemHTML(item, isClient) {
  const amount = item.settled ? item.amount : item.remaining;
  return `
    <div class="partner-item ${item.settled ? 'is-settled' : ''} ${item.overdue ? 'is-overdue' : ''}">
      <div class="partner-item-copy">
        ${item.label ? `<strong data-no-translate>${escapeHTML(item.label)}</strong>` : '<strong>Échéance</strong>'}
        <small>${item.settled
          ? escapeHTML(SikaI18n.tr('Réglé'))
          : `${escapeHTML(formatDate(item.dueDate))} · <span class="${item.overdue ? 'partner-state overdue' : ''}">${escapeHTML(SikaI18n.tr(item.dueLabel))}</span>`}</small>
      </div>
      <div class="partner-item-amount">
        <strong>${formatAmount(amount)}</strong>
        ${!item.settled && item.paid > 0 ? `<small>${escapeHTML(SikaI18n.trf('sur {total}', { total: formatAmount(item.amount) }))}</small>` : ''}
      </div>
      <div class="partner-item-buttons">
        ${item.settled ? '' : `<button type="button" class="btn btn-secondary btn-sm" data-action="partner-pay-item" data-id="${escapeHTML(item.id)}">${isClient ? 'Encaisser' : 'Payer'}</button>`}
        <button type="button" class="icon-button icon-button-small" data-action="edit-due" data-id="${escapeHTML(item.id)}" aria-label="Modifier">${icon('edit')}</button>
      </div>
    </div>`;
}

function partnerPaymentHTML(entry) {
  return `
    <div class="partner-payment">
      <div class="partner-item-copy">
        <strong>${formatAmount(entry.amount)}</strong>
        <small>${escapeHTML(formatDate(entry.date))} · ${escapeHTML(SikaI18n.tr(entry.method || 'Autre'))}${entry.item.label ? ` · <span data-no-translate>${escapeHTML(entry.item.label)}</span>` : ''}</small>
      </div>
      <span></span>
      <button type="button" class="icon-button icon-button-small" data-action="payment-delete" data-id="${escapeHTML(entry.id)}" aria-label="Supprimer le paiement">${icon('trash')}</button>
    </div>`;
}

function renderPartnerDialog() {
  const body = $('#partnerDialogBody');
  if (!body || !state) return;
  const contact = findContact(openPartnerId);
  if (!contact) {
    body.innerHTML = '';
    closeDialog('partnerDialog');
    return;
  }
  const row = contactBalances().find(entry => entry.contact.id === contact.id);
  const isClient = contact.kind === 'client';
  const title = $('#partnerDialogTitle');
  if (title) title.textContent = contact.name;
  const eyebrow = $('#partnerDialogEyebrow');
  if (eyebrow) eyebrow.textContent = SikaI18n.tr(isClient ? 'Client' : 'Fournisseur');
  const items = row.items.slice().sort((a, b) => (Number(a.settled) - Number(b.settled)) || String(a.dueDate).localeCompare(String(b.dueDate)));
  const payments = items
    .flatMap(item => (item.payments || []).map(payment => ({ ...payment, item })))
    .sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.createdAt).localeCompare(String(a.createdAt)));
  const contactLines = [
    contact.phone ? `<span>${icon('phone', 'icon-sm')} <span data-no-translate>${escapeHTML(contact.phone)}</span></span>` : '',
    contact.email ? `<span>${icon('send', 'icon-sm')} <span data-no-translate>${escapeHTML(contact.email)}</span></span>` : ''
  ].filter(Boolean).join('');

  body.innerHTML = `
    <div class="modal-body partner-detail">
      ${contactLines || contact.note ? `
        <div class="partner-detail-meta">
          ${contactLines}
          ${contact.note ? `<p data-no-translate>${escapeHTML(contact.note)}</p>` : ''}
        </div>` : ''}
      <div class="partner-balance-grid">
        <div><span>Total</span><strong>${formatAmount(row.total)}</strong></div>
        <div><span>${isClient ? 'Encaissé' : 'Payé'}</span><strong>${formatAmount(row.paid)}</strong></div>
        <div class="${row.remaining > 0 ? 'is-due' : ''}"><span>Reste</span><strong>${formatAmount(row.remaining)}</strong></div>
      </div>
      <div class="partner-detail-actions">
        <button type="button" class="btn btn-primary btn-sm" data-action="partner-pay" data-id="${escapeHTML(contact.id)}" ${row.remaining > 0 ? '' : 'disabled'}>${icon('coins', 'icon-sm')} ${isClient ? 'Encaisser' : 'Payer'}</button>
        <button type="button" class="btn btn-secondary btn-sm" data-action="partner-add-due" data-id="${escapeHTML(contact.id)}">${icon('plus', 'icon-sm')} ${isClient ? 'À recevoir' : 'À payer'}</button>
        <button type="button" class="btn btn-secondary btn-sm" data-action="partner-edit" data-id="${escapeHTML(contact.id)}">${icon('edit', 'icon-sm')} Modifier</button>
        <button type="button" class="btn btn-danger-ghost btn-sm" data-action="partner-delete" data-id="${escapeHTML(contact.id)}">${icon('trash', 'icon-sm')} Supprimer</button>
      </div>
      <h3 class="partner-section-title">${isClient ? 'Ce que ce client vous doit' : 'Ce que vous lui devez'}</h3>
      ${items.length ? `<div class="partner-items">${items.map(item => partnerItemHTML(item, isClient)).join('')}</div>` : '<p class="partner-muted">Aucune échéance enregistrée.</p>'}
      <h3 class="partner-section-title">Paiements</h3>
      ${payments.length ? `<div class="partner-payments">${payments.map(partnerPaymentHTML).join('')}</div>` : '<p class="partner-muted">Aucun paiement enregistré.</p>'}
    </div>`;
  SikaI18n.refresh();
}

function openPartnerDialog(id) {
  if (!findContact(id)) {
    showToast('Fiche introuvable', 'Cette fiche n’existe pas dans votre espace.', 'error');
    return;
  }
  openPartnerId = id;
  renderPartnerDialog();
  const dialog = $('#partnerDialog');
  if (dialog && !dialog.open) dialog.showModal();
}

/* ---------- Fiche : création, modification, suppression ---------- */
function openContactDialog(contact = null, kind = 'client') {
  const dialog = $('#contactDialog');
  const form = $('#contactForm');
  if (!dialog || !form) return;
  form.reset();
  $('#contactFormError').hidden = true;
  const resolvedKind = contact ? contact.kind : (kind === 'supplier' ? 'supplier' : 'client');
  const locked = Boolean(contact && allDueItems().some(item => item.contactId === contact.id));
  $('#contactId').value = contact ? contact.id : '';
  $('#contactKindClient').checked = resolvedKind === 'client';
  $('#contactKindSupplier').checked = resolvedKind === 'supplier';
  $('#contactKindClient').disabled = locked && resolvedKind !== 'client';
  $('#contactKindSupplier').disabled = locked && resolvedKind !== 'supplier';
  $('#contactName').value = contact ? contact.name : '';
  $('#contactPhone').value = contact ? contact.phone : '';
  $('#contactEmail').value = contact ? contact.email : '';
  $('#contactNote').value = contact ? contact.note : '';
  $('#contactDialogTitle').textContent = SikaI18n.tr(contact ? 'Modifier la fiche' : resolvedKind === 'client' ? 'Ajouter un client' : 'Ajouter un fournisseur');
  $('#contactDialogEyebrow').textContent = SikaI18n.tr(contact ? 'Mise à jour' : 'Nouvelle fiche');
  if (!dialog.open) dialog.showModal();
  setTimeout(() => $('#contactName')?.focus(), 80);
}

function saveContactForm() {
  const form = $('#contactForm');
  if (!form || !state) return;
  const errorElement = $('#contactFormError');
  errorElement.hidden = true;
  const id = $('#contactId').value;
  const kind = $('#contactKindSupplier').checked ? 'supplier' : 'client';
  const name = $('#contactName').value.trim();
  const phone = $('#contactPhone').value.trim();
  const email = $('#contactEmail').value.trim();
  const note = $('#contactNote').value.trim();
  if (!name) return showFormError(errorElement, 'Indiquez le nom du client ou du fournisseur.');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showFormError(errorElement, 'Adresse e-mail invalide.');
  const duplicate = (state.contacts || []).find(contact => (
    contact.kind === kind && contact.id !== id && normalizeName(contact.name) === normalizeName(name)
  ));
  if (duplicate) return showFormError(errorElement, 'Une fiche porte déjà ce nom.');

  state.contacts = Array.isArray(state.contacts) ? state.contacts : [];
  if (id) {
    const contact = findContact(id);
    if (!contact) return showFormError(errorElement, 'Cette fiche n’existe pas dans votre espace.');
    const hasItems = allDueItems().some(item => item.contactId === id);
    Object.assign(contact, {
      kind: hasItems ? contact.kind : kind,
      name,
      phone,
      email,
      note,
      updatedAt: new Date().toISOString()
    });
    ['debts', 'receivables'].forEach(listName => {
      (state[listName] || []).forEach(item => { if (item.contactId === id) item.party = name; });
    });
    partnerFilters.kind = contact.kind;
    showToast('Fiche mise à jour', name);
  } else {
    state.contacts.push(newContact(kind, name, { phone, email, note }));
    partnerFilters.kind = kind;
    showToast(kind === 'client' ? 'Client ajouté' : 'Fournisseur ajouté', name);
  }
  saveState();
  closeDialog('contactDialog');
  refreshPartnerViews();
}

function deleteContact(id) {
  const row = contactBalances().find(entry => entry.contact.id === id);
  if (!row) return;
  if (row.remaining > 0) {
    showToast('Suppression impossible', 'Cette fiche a encore un solde en cours. Réglez ou supprimez ses échéances d’abord.', 'error');
    return;
  }
  const message = SikaI18n.trf('Supprimer la fiche « {name} » ?\n\nLes paiements déjà enregistrés restent dans votre journal.', { name: row.contact.name });
  if (!window.confirm(message)) return;
  state.contacts = (state.contacts || []).filter(contact => contact.id !== id);
  state.debts = (state.debts || []).filter(item => item.contactId !== id);
  state.receivables = (state.receivables || []).filter(item => item.contactId !== id);
  saveState();
  openPartnerId = null;
  closeDialog('partnerDialog');
  refreshPartnerViews();
  showToast('Fiche supprimée', row.contact.name);
}

/* ---------- Paiements ---------- */
function dueOptionLabel(item) {
  return `${item.party} · ${item.label || SikaI18n.tr('Échéance')} · ${formatAmount(item.remaining)}`;
}

function fillPaymentFor(dueId) {
  const item = allDueItems().find(entry => entry.id === dueId);
  if (!item) return;
  const isDebt = item.kind === 'debt';
  $('#paymentAmount').value = item.remaining;
  $('#paymentHint').textContent = SikaI18n.trf('Reste à régler : {amount}', { amount: formatAmount(item.remaining) });
  $('#paymentDialogTitle').textContent = SikaI18n.tr(isDebt ? 'Payer un fournisseur' : 'Encaisser un client');
  $('#paymentSubmitButton').textContent = SikaI18n.tr(isDebt ? 'Enregistrer le paiement' : 'Enregistrer l’encaissement');
}

function openPaymentDialog({ dueId = '', contactId = '' } = {}) {
  if (!state) return;
  const open = allDueItems().filter(item => !item.settled);
  let candidates = [];
  let selected = '';
  if (dueId) {
    const target = open.find(item => item.id === dueId);
    if (!target) {
      showToast('Rien à régler', 'Cette échéance est déjà soldée.', 'info');
      return;
    }
    candidates = open.filter(item => item.kind === target.kind && (target.contactId ? item.contactId === target.contactId : item.id === target.id));
    selected = dueId;
  } else {
    candidates = contactId ? open.filter(item => item.contactId === contactId) : open;
    if (!candidates.length) {
      showToast('Rien à régler', 'Aucune échéance en cours pour cette fiche.', 'info');
      return;
    }
    selected = candidates[0].id;
  }
  const dialog = $('#paymentDialog');
  const form = $('#paymentForm');
  if (!dialog || !form) return;
  form.reset();
  $('#paymentFormError').hidden = true;
  $('#paymentDue').innerHTML = candidates.map(item => (
    `<option value="${escapeHTML(item.id)}" ${item.id === selected ? 'selected' : ''}>${escapeHTML(dueOptionLabel(item))}</option>`
  )).join('');
  $('#paymentMethod').innerHTML = paymentMethodOptionsHTML('Espèces');
  $('#paymentDate').value = todayISO();
  $('#paymentDate').max = todayISO();
  fillPaymentFor(selected);
  if (!dialog.open) dialog.showModal();
  setTimeout(() => $('#paymentAmount')?.focus(), 80);
}

function savePaymentForm() {
  const form = $('#paymentForm');
  if (!form || !state) return;
  const errorElement = $('#paymentFormError');
  errorElement.hidden = true;
  const found = findRawDue($('#paymentDue').value);
  if (!found) return showFormError(errorElement, 'Choisissez l’échéance concernée.');
  const { item, listName } = found;
  const isDebt = listName === 'debts';
  const remaining = roundMoney((Number(item.amount) || 0) - dueItemPaid(item));
  const amount = roundMoney($('#paymentAmount').value);
  const date = $('#paymentDate').value;
  const methodValue = $('#paymentMethod').value;
  const method = PAYMENT_METHODS.includes(methodValue) ? methodValue : 'Autre';
  const note = $('#paymentNote').value.trim();
  if (!amount || amount <= 0) return showFormError(errorElement, 'Indiquez un montant supérieur à zéro.');
  if (amount - remaining > 0.004) {
    return showFormError(errorElement, SikaI18n.trf('Le montant dépasse le reste à régler ({amount}).', { amount: formatAmount(remaining) }));
  }
  if (!date) return showFormError(errorElement, 'Choisissez une date.');
  if (date > todayISO()) return showFormError(errorElement, 'La date ne peut pas être dans le futur.');

  const now = new Date().toISOString();
  const paymentId = uid('pay');
  const transactionId = uid('tx');
  const label = `${item.label || (isDebt ? 'Paiement fournisseur' : 'Paiement client')} — ${item.party}`;
  state.transactions.unshift({
    id: transactionId,
    type: isDebt ? 'expense' : 'income',
    label,
    amount,
    date,
    category: isDebt ? guessExpenseCategory(`${item.label || ''} ${item.party}`) : 'Ventes',
    method,
    party: item.party,
    note: note || (isDebt ? 'Paiement fournisseur enregistré depuis sa fiche.' : 'Paiement client enregistré depuis sa fiche.'),
    source: 'manuel',
    documentId: null,
    dueId: item.id,
    paymentId,
    createdAt: now
  });
  item.payments = Array.isArray(item.payments) ? item.payments : [];
  item.payments.push({ id: paymentId, amount, date, method, note, transactionId, createdAt: now });
  recomputeDueStatus(item);
  const left = roundMoney(remaining - amount);
  saveState();
  closeDialog('paymentDialog');
  refreshPartnerViews();
  const title = left <= 0 ? (isDebt ? 'Dette réglée' : 'Créance encaissée') : 'Paiement enregistré';
  showToast(title, `${formatAmount(amount)} · ${item.party}${left > 0 ? ` · ${SikaI18n.trf('reste {amount}', { amount: formatAmount(left) })}` : ''}`);
}

function deletePayment(paymentId) {
  const found = findPayment(paymentId);
  if (!found) return;
  if (!window.confirm(SikaI18n.tr('Supprimer ce paiement ?\n\nL’opération liée sera aussi retirée du journal.'))) return;
  const { item, payment } = found;
  item.payments = (item.payments || []).filter(entry => entry.id !== paymentId);
  if (payment.transactionId) state.transactions = state.transactions.filter(tx => tx.id !== payment.transactionId);
  recomputeDueStatus(item);
  saveState();
  refreshPartnerViews();
  showToast('Paiement supprimé', `${formatAmount(payment.amount)} · ${item.party}`);
}

/* ---------- Actions ---------- */
function handlePartnerAction(action, target) {
  const id = target.dataset.id;
  switch (action) {
    case 'partner-add':
      openContactDialog(null, target.dataset.kind);
      return true;
    case 'partner-kind':
      partnerFilters.kind = target.dataset.value === 'supplier' ? 'supplier' : 'client';
      renderPartners();
      SikaI18n.refresh();
      return true;
    case 'partner-open':
      openPartnerDialog(id);
      return true;
    case 'partner-edit': {
      const contact = findContact(id);
      if (contact) openContactDialog(contact);
      return true;
    }
    case 'partner-delete':
      deleteContact(id);
      return true;
    case 'partner-pay':
      openPaymentDialog({ contactId: id });
      return true;
    case 'partner-pay-item':
      openPaymentDialog({ dueId: id });
      return true;
    case 'partner-add-due': {
      const contact = findContact(id);
      if (contact) openDueDialog(null, dueKindForContact(contact.kind), contact.name);
      return true;
    }
    case 'payment-delete':
      deletePayment(id);
      return true;
    default:
      return false;
  }
}
