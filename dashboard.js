/* ═══════════════════════════════════════════
   LUMIÈRE PILATES — dashboard.js
═══════════════════════════════════════════ */

// ── Auth guard ──────────────────────────────
if (!localStorage.getItem('lp_admin')) {
  window.location.href = 'login.html';
}

// ── Date ────────────────────────────────────
const days = ['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'];
const months = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const now = new Date();
document.getElementById('pageDate').textContent =
  days[now.getDay()] + ' ' + now.getDate() + ' ' + months[now.getMonth()] + ' ' + now.getFullYear();

// ── DATA ─────────────────────────────────────
const reservations = [
  { id:1, nom:'Amira Benali',      email:'amira.benali@gmail.com',      tel:'0551234567', cours:'Pilates Reformer', date:'2025-05-15', heure:'10:00', abo:'Lumière',   statut:'en_attente',  notes:'Première venue, débutante' },
  { id:2, nom:'Sara Bouzid',       email:'sara.bouzid@gmail.com',       tel:'0662345678', cours:'Pilates Barre',    date:'2025-05-15', heure:'16:00', abo:'Premium',   statut:'confirme',    notes:'' },
  { id:3, nom:'Nour Haddad',       email:'nour.haddad@yahoo.fr',        tel:'0773456789', cours:'Yoga-Pilates',     date:'2025-05-16', heure:'17:00', abo:'Essentiel', statut:'en_attente',  notes:'Allergie au latex' },
  { id:4, nom:'Yasmine Kaci',      email:'yasmine.kaci@gmail.com',      tel:'0554567890', cours:'Pilates Reformer', date:'2025-05-16', heure:'10:00', abo:'Premium',   statut:'confirme',    notes:'' },
  { id:5, nom:'Lina Messaoud',     email:'lina.messaoud@gmail.com',     tel:'0665678901', cours:'Prénatal Pilates', date:'2025-05-17', heure:'11:00', abo:'Essentiel', statut:'confirme',    notes:'6ème mois de grossesse' },
  { id:6, nom:'Dalia Ferhat',      email:'dalia.ferhat@hotmail.com',    tel:'0776789012', cours:'Séance privée',    date:'2025-05-17', heure:'14:00', abo:'Premium',   statut:'en_attente',  notes:'Douleurs lombaires' },
  { id:7, nom:'Rania Boudia',      email:'rania.boudia@gmail.com',      tel:'0557890123', cours:'Stretching',       date:'2025-05-18', heure:'18:30', abo:'Lumière',   statut:'annule',      notes:'Annulée par la cliente' },
  { id:8, nom:'Asma Tlemcani',     email:'asma.t@gmail.com',            tel:'0668901234', cours:'Post-Partum',      date:'2025-05-19', heure:'11:00', abo:'Essentiel', statut:'en_attente',  notes:'Accouchement il y a 6 semaines' },
  { id:9, nom:'Hadjer Rahmani',    email:'hadjer.r@gmail.com',          tel:'0779012345', cours:'Pilates Reformer', date:'2025-05-19', heure:'17:00', abo:'Lumière',   statut:'confirme',    notes:'' },
  { id:10,nom:'Imène Ouali',       email:'imene.ouali@gmail.com',       tel:'0550123456', cours:'Pilates Barre',    date:'2025-05-20', heure:'16:00', abo:'Premium',   statut:'en_attente',  notes:'' },
];

const clients = [
  { nom:'Amira Benali',   email:'amira.benali@gmail.com',   abo:'Lumière',   seances:8,  depense:48000, depuis:'Jan 2025', note:'Très assidue' },
  { nom:'Sara Bouzid',    email:'sara.bouzid@gmail.com',    abo:'Premium',   seances:24, depense:144000,depuis:'Nov 2024', note:'Ambassadrice' },
  { nom:'Nour Haddad',    email:'nour.haddad@yahoo.fr',     abo:'Essentiel', seances:4,  depense:26000, depuis:'Mar 2025', note:'' },
  { nom:'Yasmine Kaci',   email:'yasmine.kaci@gmail.com',   abo:'Premium',   seances:22, depense:132000,depuis:'Déc 2024', note:'Référente' },
  { nom:'Lina Messaoud',  email:'lina.messaoud@gmail.com',  abo:'Essentiel', seances:6,  depense:36000, depuis:'Fév 2025', note:'Prénatal' },
  { nom:'Dalia Ferhat',   email:'dalia.ferhat@hotmail.com', abo:'Premium',   seances:18, depense:108000,depuis:'Jan 2025', note:'Kiné du dos' },
  { nom:'Rania Boudia',   email:'rania.boudia@gmail.com',   abo:'Lumière',   seances:10, depense:60000, depuis:'Jan 2025', note:'' },
  { nom:'Asma Tlemcani',  email:'asma.t@gmail.com',         abo:'Essentiel', seances:2,  depense:13000, depuis:'Avr 2025', note:'Post-partum' },
  { nom:'Hadjer Rahmani', email:'hadjer.r@gmail.com',       abo:'Lumière',   seances:14, depense:84000, depuis:'Déc 2024', note:'' },
  { nom:'Imène Ouali',    email:'imene.ouali@gmail.com',    abo:'Premium',   seances:20, depense:120000,depuis:'Nov 2024', note:'Coach fitness' },
  { nom:'Lyna Boukhalfa', email:'lyna.b@gmail.com',         abo:'Lumière',   seances:9,  depense:54000, depuis:'Fév 2025', note:'' },
  { nom:'Meriem Saadi',   email:'meriem.s@gmail.com',       abo:'Essentiel', seances:5,  depense:32500, depuis:'Mar 2025', note:'' },
];

const messages = [
  {
    id:1, nom:'Amira Benali', email:'amira.benali@gmail.com',
    sujet:'Réservation première séance', date:'15 Mai 2025 — 09:14',
    corps:`Bonjour,\n\nJe souhaite réserver ma première séance d'essai gratuite pour le cours de Pilates Reformer. Je suis débutante complète mais très motivée.\n\nMa disponibilité : Jeudi 15 mai à 10h00.\n\nMerci d'avance,\nAmira`,
    statut:'nouveau', resa: 1
  },
  {
    id:2, nom:'Dalia Ferhat', email:'dalia.ferhat@hotmail.com',
    sujet:'Question sur les séances privées', date:'14 Mai 2025 — 17:32',
    corps:`Bonjour,\n\nJ'ai des douleurs lombaires chroniques et je cherche un programme adapté. Pourriez-vous m'indiquer si vos coachs sont formées pour travailler avec ce type de problématique ?\n\nJe suis intéressée par des séances privées.\n\nCordialement,\nDalia Ferhat`,
    statut:'nouveau', resa: 6
  },
  {
    id:3, nom:'Asma Tlemcani', email:'asma.t@gmail.com',
    sujet:'Programme post-partum', date:'14 Mai 2025 — 11:05',
    corps:`Bonjour,\n\nJ'ai accouché il y a 6 semaines et je voudrais reprendre une activité physique douce. Votre programme post-partum m'intéresse beaucoup.\n\nEst-ce que je peux amener mon bébé avec moi lors des séances ?\n\nMerci,\nAsma`,
    statut:'nouveau', resa: 8
  },
  {
    id:4, nom:'Sara Bouzid', email:'sara.bouzid@gmail.com',
    sujet:'Renouvellement abonnement Premium', date:'12 Mai 2025 — 14:20',
    corps:`Bonjour,\n\nJe souhaite renouveler mon abonnement Premium pour 3 mois supplémentaires. Mon abonnement actuel se termine le 31 mai.\n\nPouvez-vous me confirmer le tarif et les modalités de paiement ?\n\nMerci beaucoup !\nSara`,
    statut:'lu', resa: null
  },
  {
    id:5, nom:'Yasmine Kaci', email:'yasmine.kaci@gmail.com',
    sujet:'Commande boutique — Legging', date:'11 Mai 2025 — 10:45',
    corps:`Bonjour,\n\nJ'ai commandé le Legging Align Taille Haute en taille M (coloris rose) et la Gourde Isotherme champagne.\n\nPouvez-vous me confirmer la disponibilité et le délai de livraison en studio ?\n\nMerci,\nYasmine`,
    statut:'lu', resa: null
  },
];

const transactions = [
  { client:'Sara Bouzid',    type:'Abonnement Premium',     montant:20000, date:'15 Mai 2025', statut:'confirme' },
  { client:'Yasmine Kaci',   type:'Abonnement Premium',     montant:20000, date:'14 Mai 2025', statut:'confirme' },
  { client:'Amira Benali',   type:'Abonnement Lumière',     montant:12000, date:'14 Mai 2025', statut:'confirme' },
  { client:'Hadjer Rahmani', type:'Pack 10 séances',        montant:20000, date:'13 Mai 2025', statut:'confirme' },
  { client:'Dalia Ferhat',   type:'Séance privée',          montant:4500,  date:'13 Mai 2025', statut:'en_attente' },
  { client:'Lyna Boukhalfa', type:'Boutique — Legging',     montant:3900,  date:'12 Mai 2025', statut:'confirme' },
  { client:'Nour Haddad',    type:'Abonnement Essentiel',   montant:6500,  date:'12 Mai 2025', statut:'confirme' },
  { client:'Imène Ouali',    type:'Abonnement Premium',     montant:20000, date:'11 Mai 2025', statut:'confirme' },
];

const stock = [
  { produit:'Legging Align Taille Haute', cat:'Vêtements',   prix:3900, stock:12, vendus:8  },
  { produit:'Brassière Flow Croisée',     cat:'Vêtements',   prix:2600, stock:8,  vendus:5  },
  { produit:'Tapis Pilates Premium 6mm',  cat:'Équipement',  prix:4500, stock:6,  vendus:11 },
  { produit:'Chaussettes Grip (pack×2)',  cat:'Équipement',  prix:1200, stock:25, vendus:18 },
  { produit:'Foam Roller Grid',           cat:'Bien-être',   prix:2800, stock:4,  vendus:6  },
  { produit:'Gourde Isotherme 750ml',     cat:'Accessoires', prix:2200, stock:15, vendus:9  },
  { produit:'Élastiques résistance ×5',   cat:'Bien-être',   prix:1500, stock:20, vendus:7  },
  { produit:'Sac Canvas Pilates',         cat:'Accessoires', prix:2900, stock:8,  vendus:4  },
];

// ── Current selected ──────────────────────
let currentResa = null;
let currentMsg  = null;
let filteredResas = [...reservations];

// ── Page navigation ──────────────────────
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  document.querySelector(`[data-page="${name}"]`)?.classList.add('active');
  const titles = { overview:'Vue d\'ensemble', reservations:'Réservations', clients:'Clientes', messages:'Messages', planning:'Planning', revenus:'Revenus', boutique:'Boutique' };
  document.getElementById('pageTitle').textContent = titles[name] || name;
}

document.querySelectorAll('.nav-item[data-page]').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    showPage(item.dataset.page);
  });
});

document.getElementById('logoutBtn').addEventListener('click', () => {
  if (confirm('Se déconnecter ?')) {
    localStorage.removeItem('lp_admin');
    window.location.href = 'login.html';
  }
});

// ── Sidebar mobile ──────────────────────
document.getElementById('sidebarToggle').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});

// ── KPI counter animation ──────────────
function animateCounters() {
  document.querySelectorAll('.kpi-value[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target);
    let current = 0;
    const step = Math.ceil(target / 50);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current;
      if (current >= target) clearInterval(timer);
    }, 25);
  });
}

// ── Mini lists on overview ─────────────
function renderMiniLists() {
  // Réservations
  const el = document.getElementById('miniResaList');
  el.innerHTML = reservations.slice(0,5).map(r => `
    <div class="mini-item">
      <div class="mini-avatar">${r.nom[0]}</div>
      <div class="mini-info">
        <div class="mini-name">${r.nom}</div>
        <div class="mini-sub">${r.cours} — ${r.heure}</div>
      </div>
      <div class="mini-meta">
        <span class="status ${r.statut}">${fmtStatus(r.statut)}</span>
        <span class="mini-time">${r.date}</span>
      </div>
    </div>`).join('');

  // Messages
  const el2 = document.getElementById('miniMsgList');
  el2.innerHTML = messages.slice(0,5).map(m => `
    <div class="mini-item" onclick="showPage('messages');" style="cursor:pointer">
      <div class="mini-avatar">${m.nom[0]}</div>
      <div class="mini-info">
        <div class="mini-name" style="${m.statut==='nouveau'?'font-weight:500':''}">
          ${m.statut==='nouveau'?'<span class="msg-unread-dot"></span>':''}${m.nom}
        </div>
        <div class="mini-sub">${m.sujet}</div>
      </div>
      <div class="mini-meta">
        <span class="status ${m.statut==='nouveau'?'nouveau':'lu'}">${m.statut==='nouveau'?'Nouveau':'Lu'}</span>
        <span class="mini-time">${m.date.split('—')[0].trim()}</span>
      </div>
    </div>`).join('');
}

function fmtStatus(s) {
  return {confirme:'Confirmée', en_attente:'En attente', annule:'Annulée', nouveau:'Nouveau', lu:'Lu'}[s] || s;
}

// ── Réservations table ─────────────────
function renderResas(data) {
  const body = document.getElementById('resaBody');
  body.innerHTML = data.map(r => `
    <tr>
      <td>
        <div class="client-cell">
          <div class="table-avatar">${r.nom[0]}</div>
          <div>
            <div>${r.nom}</div>
            <div style="font-size:0.73rem;color:var(--taupe)">${r.email}</div>
          </div>
        </div>
      </td>
      <td>${r.cours}</td>
      <td>${r.date}<br><span style="color:var(--taupe);font-size:0.8rem">${r.heure}</span></td>
      <td><span style="font-size:0.8rem">${r.abo}</span></td>
      <td><span class="status ${r.statut}">${fmtStatus(r.statut)}</span></td>
      <td>
        <button class="btn-action confirm" onclick="quickConfirm(${r.id})">✓</button>
        <button class="btn-action cancel" onclick="quickCancel(${r.id})">✕</button>
        <button class="btn-action" onclick="openDetail(${r.id})">Détail</button>
      </td>
    </tr>`).join('');
}

function openDetail(id) {
  currentResa = reservations.find(r => r.id === id);
  if (!currentResa) return;
  document.getElementById('detailName').textContent = currentResa.nom;
  document.getElementById('detailBody').innerHTML = `
    <div class="detail-field"><label>Cours</label><span>${currentResa.cours}</span></div>
    <div class="detail-field"><label>Date</label><span>${currentResa.date}</span></div>
    <div class="detail-field"><label>Heure</label><span>${currentResa.heure}</span></div>
    <div class="detail-field"><label>Abonnement</label><span>${currentResa.abo}</span></div>
    <div class="detail-field"><label>Téléphone</label><span>${currentResa.tel}</span></div>
    <div class="detail-field"><label>Email</label><span>${currentResa.email}</span></div>
    <div class="detail-field"><label>Statut</label><span class="status ${currentResa.statut}">${fmtStatus(currentResa.statut)}</span></div>
    <div class="detail-field"><label>Notes</label><span>${currentResa.notes || '—'}</span></div>
    <div class="detail-field"><label>Statut actuel</label><span class="status ${currentResa.statut}">${fmtStatus(currentResa.statut)}</span></div>
  `;
  document.getElementById('resaDetail').style.display = 'block';
  document.getElementById('resaDetail').scrollIntoView({ behavior:'smooth' });
}

function closeDetail() {
  document.getElementById('resaDetail').style.display = 'none';
  currentResa = null;
}

function quickConfirm(id) {
  const r = reservations.find(x => x.id === id);
  if (r) { r.statut = 'confirme'; renderResas(filteredResas); showToast('✓ Réservation de ' + r.nom + ' confirmée'); }
}
function quickCancel(id) {
  const r = reservations.find(x => x.id === id);
  if (r) { r.statut = 'annule'; renderResas(filteredResas); showToast('✕ Réservation annulée'); }
}
function confirmResa() {
  if (currentResa) { quickConfirm(currentResa.id); closeDetail(); }
}
function cancelResa() {
  if (currentResa) { quickCancel(currentResa.id); closeDetail(); }
}

// Filters
document.querySelectorAll('[data-resa-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-resa-filter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.resaFilter;
    filteredResas = f === 'all' ? [...reservations] : reservations.filter(r => r.statut === f);
    renderResas(filteredResas);
  });
});

document.getElementById('resaSearch').addEventListener('input', function() {
  const q = this.value.toLowerCase();
  filteredResas = reservations.filter(r =>
    r.nom.toLowerCase().includes(q) || r.cours.toLowerCase().includes(q) || r.email.toLowerCase().includes(q)
  );
  renderResas(filteredResas);
});

function exportCSV() {
  const header = ['Nom','Email','Téléphone','Cours','Date','Heure','Abonnement','Statut','Notes'];
  const rows = reservations.map(r => [r.nom,r.email,r.tel,r.cours,r.date,r.heure,r.abo,fmtStatus(r.statut),r.notes]);
  const csv = [header, ...rows].map(r => r.join(',')).join('\n');
  const a = document.createElement('a');
  a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
  a.download = 'reservations-lumiere.csv';
  a.click();
  showToast('⬇ Export CSV téléchargé');
}

// ── Clients ─────────────────────────────
function renderClients(data) {
  document.getElementById('clientsGrid').innerHTML = data.map(c => `
    <div class="client-card">
      <div class="client-card-top">
        <div class="client-card-avatar">${c.nom[0]}</div>
        <div>
          <div class="client-card-name">${c.nom}</div>
          <div class="client-card-email">${c.email}</div>
        </div>
      </div>
      <div class="client-card-stats">
        <div class="client-stat">
          <span class="cs-num">${c.seances}</span>
          <span class="cs-lbl">Séances</span>
        </div>
        <div class="client-stat">
          <span class="cs-num">${(c.depense/1000).toFixed(0)}K</span>
          <span class="cs-lbl">DZD</span>
        </div>
        <div class="client-stat">
          <span class="cs-num">${c.abo[0]}</span>
          <span class="cs-lbl">Abo</span>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span class="status ${c.abo.toLowerCase().replace(' ','_')}">${c.abo}</span>
        <span style="font-size:0.72rem;color:var(--taupe)">Depuis ${c.depuis}</span>
      </div>
      ${c.note ? `<div style="margin-top:0.6rem;font-size:0.75rem;color:var(--rose-dark)">✦ ${c.note}</div>` : ''}
    </div>`).join('');
}

document.querySelectorAll('[data-client-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-client-filter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.clientFilter;
    const filtered = f === 'all' ? clients : clients.filter(c => c.abo.toLowerCase() === f);
    renderClients(filtered);
  });
});

document.getElementById('clientSearch').addEventListener('input', function() {
  const q = this.value.toLowerCase();
  renderClients(clients.filter(c => c.nom.toLowerCase().includes(q) || c.email.includes(q)));
});

// ── Messages ─────────────────────────────
function renderMsgList() {
  document.getElementById('msgList').innerHTML = messages.map(m => `
    <div class="msg-item ${m.statut==='nouveau'?'unread':''}" onclick="openMsg(${m.id})">
      <div class="msg-item-top">
        <span class="msg-sender">
          ${m.statut==='nouveau'?'<span class="msg-unread-dot"></span>':''}${m.nom}
        </span>
        <span class="msg-time">${m.date.split('—')[0].trim()}</span>
      </div>
      <div class="msg-preview">${m.sujet}</div>
    </div>`).join('');
}

function openMsg(id) {
  currentMsg = messages.find(m => m.id === id);
  if (!currentMsg) return;
  currentMsg.statut = 'lu';
  renderMsgList();
  updateUnreadCount();

  const content = document.getElementById('msgContent');
  content.innerHTML = `
    <div class="msg-view">
      <div class="msg-view-header">
        <div class="msg-view-from">De : ${currentMsg.nom} &lt;${currentMsg.email}&gt;</div>
        <div class="msg-view-subject">${currentMsg.sujet}</div>
        <div class="msg-view-meta">${currentMsg.date}</div>
      </div>
      <div class="msg-view-body">${currentMsg.corps.replace(/\n/g,'<br>')}</div>
      <div class="msg-reply-area">
        <span class="reply-label">Répondre</span>
        <textarea class="reply-input" id="replyText" placeholder="Votre réponse à ${currentMsg.nom}…"></textarea>
        <div class="reply-actions">
          ${currentMsg.resa ? `<button class="btn-confirm-resa" onclick="confirmFromMsg(${currentMsg.resa})">✓ Confirmer la réservation</button>` : ''}
          <button class="btn-send" onclick="sendReply()">Envoyer ✉</button>
        </div>
      </div>
    </div>`;
}

function sendReply() {
  const text = document.getElementById('replyText').value.trim();
  if (!text) { showToast('⚠ Écrivez votre réponse'); return; }
  showToast('✉ Réponse envoyée à ' + currentMsg.nom);
  document.getElementById('replyText').value = '';
}

function confirmFromMsg(resaId) {
  quickConfirm(resaId);
  showToast('✓ Réservation confirmée depuis le message');
}

function updateUnreadCount() {
  const count = messages.filter(m => m.statut === 'nouveau').length;
  document.getElementById('unreadCount').textContent = count + ' non lu' + (count > 1 ? 's' : '');
  document.getElementById('badge-msg').textContent = count;
  if (!count) document.getElementById('badge-msg').style.display = 'none';
}

// ── Planning ─────────────────────────────
const planningData = {
  'Lun 12 Mai': [
    { time:'09:00', name:'Pilates Tapis', count:'6/8' },
    { time:'10:00', name:'Pilates Reformer', count:'5/6' },
    { time:'11:00', name:'Prénatal', count:'3/5' },
    { time:'17:00', name:'Pilates Reformer', count:'6/6' },
  ],
  'Mar 13 Mai': [
    { time:'10:00', name:'Pilates Reformer', count:'4/6' },
    { time:'11:00', name:'Post-Partum', count:'4/5' },
    { time:'16:00', name:'Pilates Barre', count:'7/8' },
    { time:'18:00', name:'Pilates Reformer', count:'6/6' },
  ],
  'Mer 14 Mai': [
    { time:'09:00', name:'Pilates Tapis', count:'5/8' },
    { time:'10:00', name:'Pilates Reformer', count:'6/6' },
    { time:'11:00', name:'Prénatal', count:'2/5' },
    { time:'17:00', name:'Yoga-Pilates', count:'7/8' },
  ],
  'Jeu 15 Mai': [
    { time:'10:00', name:'Pilates Reformer', count:'5/6' },
    { time:'11:00', name:'Post-Partum', count:'3/5' },
    { time:'16:00', name:'Pilates Barre', count:'8/8' },
    { time:'17:00', name:'Pilates Reformer', count:'6/6' },
    { time:'18:30', name:'Stretching', count:'5/8' },
  ],
  'Ven 16 Mai': [
    { time:'09:00', name:'Pilates Tapis', count:'6/8' },
    { time:'10:00', name:'Pilates Reformer', count:'6/6' },
    { time:'11:00', name:'Prénatal', count:'4/5' },
    { time:'17:00', name:'Yoga-Pilates', count:'6/8' },
    { time:'18:00', name:'Pilates Reformer', count:'4/6' },
  ],
  'Sam 17 Mai': [
    { time:'09:00', name:'Pilates Reformer', count:'6/6' },
    { time:'10:00', name:'Pilates Tapis', count:'7/8' },
    { time:'11:00', name:'Pilates Reformer', count:'5/6' },
    { time:'14:00', name:'Pilates Barre', count:'6/8' },
    { time:'16:00', name:'Stretching', count:'5/8' },
  ],
};

function renderPlanning() {
  const grid = document.getElementById('planningGrid');
  document.getElementById('planningWeekLabel').textContent = 'Semaine du 12 au 17 Mai 2025';
  grid.innerHTML = Object.entries(planningData).map(([day, slots]) => `
    <div class="plan-day">
      <div class="plan-day-header">${day}</div>
      <div class="plan-day-body">
        ${slots.map(s => `
          <div class="plan-slot">
            <div class="slot-time">${s.time}</div>
            <div class="slot-name">${s.name}</div>
            <div class="slot-count">👤 ${s.count}</div>
          </div>`).join('')}
      </div>
    </div>`).join('');
}

// ── Transactions & Stock ─────────────────
function renderTransactions() {
  document.getElementById('transactionBody').innerHTML = transactions.map(t => `
    <tr>
      <td><div class="client-cell"><div class="table-avatar">${t.client[0]}</div>${t.client}</div></td>
      <td>${t.type}</td>
      <td style="font-weight:500;color:var(--rose-dark)">${t.montant.toLocaleString('fr-DZ')} DZD</td>
      <td>${t.date}</td>
      <td><span class="status ${t.statut}">${fmtStatus(t.statut)}</span></td>
    </tr>`).join('');
}

function renderStock() {
  document.getElementById('stockBody').innerHTML = stock.map(s => {
    const stockStatus = s.stock <= 4 ? 'annule' : s.stock <= 10 ? 'en_attente' : 'confirme';
    const stockLabel = s.stock <= 4 ? 'Stock bas' : s.stock <= 10 ? 'Moyen' : 'OK';
    return `<tr>
      <td>${s.produit}</td>
      <td>${s.cat}</td>
      <td>${s.prix.toLocaleString('fr-DZ')} DZD</td>
      <td>${s.stock}</td>
      <td>${s.vendus}</td>
      <td><span class="status ${stockStatus}">${stockLabel}</span></td>
    </tr>`;
  }).join('');
}

// ── Toast ─────────────────────────────────
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ── Charts (vanilla canvas) ──────────────
function drawBarChart(canvasId, labels, datasets, maxVal) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.offsetWidth || 600;
  const H = canvas.height;
  canvas.width = W;
  ctx.clearRect(0,0,W,H);

  const pad = { top:20, bottom:40, left:40, right:20 };
  const chartW = W - pad.left - pad.right;
  const chartH = H - pad.top - pad.bottom;
  const numBars = labels.length;
  const barGroupW = chartW / numBars;
  const barW = (barGroupW * 0.6) / datasets.length;
  const gap = barGroupW * 0.2;

  // Grid lines
  const steps = 5;
  ctx.strokeStyle = 'rgba(197,122,90,0.1)';
  ctx.fillStyle = 'rgba(139,123,114,0.5)';
  ctx.font = '10px Jost, sans-serif';
  ctx.lineWidth = 1;
  for (let i = 0; i <= steps; i++) {
    const y = pad.top + chartH - (chartH * i / steps);
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(W - pad.right, y);
    ctx.stroke();
    ctx.fillText(Math.round(maxVal * i / steps), 2, y + 4);
  }

  // Bars
  const colors = ['#c47676','#c9a96e','#6a9e6a','#7a9ec0'];
  datasets.forEach((dataset, di) => {
    dataset.data.forEach((val, li) => {
      const x = pad.left + gap/2 + li * barGroupW + di * barW;
      const barH = (val / maxVal) * chartH;
      const y = pad.top + chartH - barH;
      const r = 6;
      ctx.fillStyle = colors[di] + (di === 0 ? '' : 'aa');
      ctx.beginPath();
      ctx.moveTo(x + r, y); ctx.lineTo(x + barW - r, y);
      ctx.quadraticCurveTo(x + barW, y, x + barW, y + r);
      ctx.lineTo(x + barW, y + barH); ctx.lineTo(x, y + barH);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
      ctx.fill();
    });
  });

  // Labels
  ctx.fillStyle = '#8c7b72';
  ctx.font = '11px Jost, sans-serif';
  ctx.textAlign = 'center';
  labels.forEach((lbl, i) => {
    ctx.fillText(lbl, pad.left + gap/2 + i * barGroupW + barGroupW/2, H - 8);
  });
}

function drawLineChart(canvasId, labels, datasets, maxVal) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.offsetWidth || 600;
  const H = canvas.height;
  canvas.width = W;
  ctx.clearRect(0,0,W,H);

  const pad = { top:20, bottom:40, left:60, right:20 };
  const chartW = W - pad.left - pad.right;
  const chartH = H - pad.top - pad.bottom;
  const colors = ['#c47676','#c9a96e','#6a9e6a'];

  // Grid
  ctx.font = '10px Jost';
  const steps = 5;
  for (let i = 0; i <= steps; i++) {
    const y = pad.top + chartH - (chartH * i / steps);
    ctx.strokeStyle = 'rgba(197,122,90,0.1)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(W - pad.right, y);
    ctx.stroke();
    ctx.fillStyle = '#8c7b72';
    const v = Math.round(maxVal * i / steps);
    ctx.fillText(v >= 1000 ? (v/1000).toFixed(0)+'K' : v, 2, y+4);
  }

  datasets.forEach((ds, di) => {
    const pts = ds.data.map((v, i) => ({
      x: pad.left + (i / (labels.length-1)) * chartW,
      y: pad.top + chartH - (v / maxVal) * chartH
    }));
    // Fill area
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pad.top + chartH);
    pts.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.lineTo(pts[pts.length-1].x, pad.top + chartH);
    ctx.closePath();
    ctx.fillStyle = colors[di] + '22';
    ctx.fill();
    // Line
    ctx.beginPath();
    ctx.strokeStyle = colors[di];
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    pts.forEach((p,i) => i === 0 ? ctx.moveTo(p.x,p.y) : ctx.lineTo(p.x,p.y));
    ctx.stroke();
    // Dots
    pts.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI*2);
      ctx.fillStyle = colors[di];
      ctx.fill();
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 2;
      ctx.stroke();
    });
  });

  // X labels
  ctx.fillStyle = '#8c7b72';
  ctx.textAlign = 'center';
  ctx.font = '11px Jost';
  labels.forEach((lbl, i) => {
    const x = pad.left + (i / (labels.length-1)) * chartW;
    ctx.fillText(lbl, x, H - 8);
  });
}

function drawDonut(canvasId, data, colors, labels) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.offsetWidth || 300;
  const H = canvas.height;
  canvas.width = W;
  ctx.clearRect(0,0,W,H);

  const total = data.reduce((a,b) => a+b, 0);
  const cx = W/2 - 30, cy = H/2;
  const outerR = Math.min(cx, cy) - 15;
  const innerR = outerR * 0.6;
  let angle = -Math.PI/2;

  data.forEach((val, i) => {
    const slice = (val/total) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx, cy, outerR, angle, angle+slice);
    ctx.arc(cx, cy, innerR, angle+slice, angle, true);
    ctx.closePath();
    ctx.fillStyle = colors[i];
    ctx.fill();
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 2;
    ctx.stroke();
    angle += slice;
  });

  // Center text
  ctx.fillStyle = '#2d1f1f';
  ctx.font = `bold 1.1rem Cormorant Garamond, serif`;
  ctx.textAlign = 'center';
  ctx.fillText(total, cx, cy + 4);
  ctx.font = '0.6rem Jost, sans-serif';
  ctx.fillStyle = '#8c7b72';
  ctx.fillText('Total', cx, cy + 18);

  // Legend
  const lx = W - 90;
  labels.forEach((lbl, i) => {
    const y = cy - (labels.length/2 * 22) + i * 22;
    ctx.fillStyle = colors[i];
    ctx.fillRect(lx, y, 12, 12);
    ctx.fillStyle = '#2d1f1f';
    ctx.textAlign = 'left';
    ctx.font = '11px Jost';
    ctx.fillText(lbl + ' (' + Math.round(data[i]/total*100) + '%)', lx + 16, y + 10);
  });
}

function initCharts() {
  setTimeout(() => {
    drawBarChart('chartCours',
      ['Lun','Mar','Mer','Jeu','Ven','Sam'],
      [
        { data:[12,10,14,16,13,18] },
        { data:[4,6,3,5,4,7] },
      ], 20);

    drawDonut('chartAbos', [19,16,12], ['#c47676','#c9a96e','#7a9ec0'], ['Lumière','Premium','Essentiel']);

    drawLineChart('chartRevenu',
      ['Jan','Fév','Mar','Avr','Mai'],
      [
        { data:[180000,195000,210000,240000,284500] },
        { data:[22000,28000,31000,35000,38400] },
        { data:[8000,11000,12500,14000,16200] },
      ], 320000);

    if (document.getElementById('chartRevenu2')) {
      drawLineChart('chartRevenu2',
        ['Jan','Fév','Mar','Avr','Mai'],
        [
          { data:[180000,195000,210000,240000,284500] },
          { data:[22000,28000,31000,35000,38400] },
          { data:[8000,11000,12500,14000,16200] },
        ], 320000);
    }
    if (document.getElementById('chartSources')) {
      drawDonut('chartSources', [231900,38400,14200], ['#c47676','#c9a96e','#6a9e6a'], ['Cours/Abo','Boutique','Café']);
    }
  }, 100);
}

// ── Global search ────────────────────────
document.getElementById('globalSearch').addEventListener('input', function() {
  const q = this.value.toLowerCase();
  if (!q) return;
  const found = reservations.filter(r => r.nom.toLowerCase().includes(q));
  if (found.length) {
    showPage('reservations');
    filteredResas = found;
    renderResas(filteredResas);
  }
});

// ── Init ─────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderMiniLists();
  renderResas(reservations);
  renderClients(clients);
  renderMsgList();
  renderPlanning();
  renderTransactions();
  renderStock();
  updateUnreadCount();
  animateCounters();
  initCharts();
});