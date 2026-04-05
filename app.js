/* ============================================================
   Finio — Finance Dashboard
   app.js — All state, logic, rendering
   ============================================================ */

// ─── INITIAL DATA ───────────────────────────────────────────
const SEED_TRANSACTIONS = [
  { id:1,  date:'2025-03-01', desc:'Monthly Salary',         category:'Salary',        type:'income',  amount:5500 },
  { id:2,  date:'2025-03-03', desc:'Apartment Rent',          category:'Housing',       type:'expense', amount:1400 },
  { id:3,  date:'2025-03-05', desc:'Freelance Project',       category:'Freelance',     type:'income',  amount:1200 },
  { id:4,  date:'2025-03-08', desc:'Grocery Run',             category:'Food',          type:'expense', amount:180 },
  { id:5,  date:'2025-03-10', desc:'Netflix & Spotify',       category:'Entertainment', type:'expense', amount:25 },
  { id:6,  date:'2025-03-12', desc:'Uber Rides',              category:'Transport',     type:'expense', amount:65 },
  { id:7,  date:'2025-03-14', desc:'Dividend Income',         category:'Investment',    type:'income',  amount:320 },
  { id:8,  date:'2025-03-16', desc:'Doctor Visit',            category:'Health',        type:'expense', amount:90 },
  { id:9,  date:'2025-03-18', desc:'Online Shopping',         category:'Shopping',      type:'expense', amount:220 },
  { id:10, date:'2025-03-20', desc:'Electricity Bill',        category:'Utilities',     type:'expense', amount:75 },
  { id:11, date:'2025-03-22', desc:'Freelance Bonus',         category:'Freelance',     type:'income',  amount:800 },
  { id:12, date:'2025-03-24', desc:'Restaurant Dinner',       category:'Food',          type:'expense', amount:95 },
  { id:13, date:'2025-03-26', desc:'Gym Membership',          category:'Health',        type:'expense', amount:50 },
  { id:14, date:'2025-03-28', desc:'Internet Bill',           category:'Utilities',     type:'expense', amount:40 },
  { id:15, date:'2025-02-01', desc:'Monthly Salary',         category:'Salary',        type:'income',  amount:5500 },
  { id:16, date:'2025-02-04', desc:'Apartment Rent',          category:'Housing',       type:'expense', amount:1400 },
  { id:17, date:'2025-02-07', desc:'Grocery Run',             category:'Food',          type:'expense', amount:210 },
  { id:18, date:'2025-02-10', desc:'Freelance Project',       category:'Freelance',     type:'income',  amount:950 },
  { id:19, date:'2025-02-12', desc:'Concert Tickets',         category:'Entertainment', type:'expense', amount:180 },
  { id:20, date:'2025-02-15', desc:'Car Insurance',           category:'Transport',     type:'expense', amount:145 },
  { id:21, date:'2025-02-18', desc:'Dividend Income',         category:'Investment',    type:'income',  amount:290 },
  { id:22, date:'2025-02-20', desc:'Clothing Haul',           category:'Shopping',      type:'expense', amount:310 },
  { id:23, date:'2025-02-22', desc:'Water Bill',              category:'Utilities',     type:'expense', amount:30 },
  { id:24, date:'2025-02-25', desc:'Birthday Dinner',         category:'Food',          type:'expense', amount:130 },
  { id:25, date:'2025-01-01', desc:'Monthly Salary',         category:'Salary',        type:'income',  amount:5500 },
  { id:26, date:'2025-01-03', desc:'Apartment Rent',          category:'Housing',       type:'expense', amount:1400 },
  { id:27, date:'2025-01-06', desc:'Grocery Run',             category:'Food',          type:'expense', amount:160 },
  { id:28, date:'2025-01-09', desc:'Side Project Income',     category:'Freelance',     type:'income',  amount:600 },
  { id:29, date:'2025-01-12', desc:'Streaming Services',      category:'Entertainment', type:'expense', amount:45 },
  { id:30, date:'2025-01-15', desc:'Dividend Income',         category:'Investment',    type:'income',  amount:280 },
  { id:31, date:'2025-01-18', desc:'Petrol',                  category:'Transport',     type:'expense', amount:55 },
  { id:32, date:'2025-01-21', desc:'Pharmacy',                category:'Health',        type:'expense', amount:35 },
  { id:33, date:'2025-01-24', desc:'Books & Courses',         category:'Shopping',      type:'expense', amount:90 },
  { id:34, date:'2025-01-27', desc:'Electricity Bill',        category:'Utilities',     type:'expense', amount:80 },
  { id:35, date:'2024-12-01', desc:'Monthly Salary',         category:'Salary',        type:'income',  amount:5500 },
  { id:36, date:'2024-12-03', desc:'Apartment Rent',          category:'Housing',       type:'expense', amount:1400 },
  { id:37, date:'2024-12-06', desc:'Holiday Shopping',        category:'Shopping',      type:'expense', amount:520 },
  { id:38, date:'2024-12-10', desc:'Freelance Project',       category:'Freelance',     type:'income',  amount:1500 },
  { id:39, date:'2024-12-15', desc:'Christmas Dinner',        category:'Food',          type:'expense', amount:200 },
  { id:40, date:'2024-12-18', desc:'Dividend Income',         category:'Investment',    type:'income',  amount:310 },
  { id:41, date:'2024-12-22', desc:'Travel Tickets',          category:'Transport',     type:'expense', amount:240 },
  { id:42, date:'2024-12-26', desc:'Year-End Bonus',          category:'Salary',        type:'income',  amount:2000 },
  { id:43, date:'2024-11-01', desc:'Monthly Salary',         category:'Salary',        type:'income',  amount:5500 },
  { id:44, date:'2024-11-04', desc:'Apartment Rent',          category:'Housing',       type:'expense', amount:1400 },
  { id:45, date:'2024-11-07', desc:'Grocery Run',             category:'Food',          type:'expense', amount:175 },
  { id:46, date:'2024-11-10', desc:'Freelance Project',       category:'Freelance',     type:'income',  amount:700 },
  { id:47, date:'2024-11-14', desc:'Phone Bill',              category:'Utilities',     type:'expense', amount:60 },
  { id:48, date:'2024-11-18', desc:'Dividend Income',         category:'Investment',    type:'income',  amount:295 },
  { id:49, date:'2024-11-22', desc:'Online Shopping',         category:'Shopping',      type:'expense', amount:145 },
  { id:50, date:'2024-10-01', desc:'Monthly Salary',         category:'Salary',        type:'income',  amount:5500 },
  { id:51, date:'2024-10-05', desc:'Apartment Rent',          category:'Housing',       type:'expense', amount:1400 },
  { id:52, date:'2024-10-10', desc:'Freelance Project',       category:'Freelance',     type:'income',  amount:850 },
  { id:53, date:'2024-10-15', desc:'Grocery Run',             category:'Food',          type:'expense', amount:155 },
  { id:54, date:'2024-10-20', desc:'Dividend Income',         category:'Investment',    type:'income',  amount:270 },
  { id:55, date:'2024-10-25', desc:'Gym Membership',          category:'Health',        type:'expense', amount:50 },
];

const CATEGORY_COLORS = {
  Salary:        '#C9A84C',
  Freelance:     '#79B8FF',
  Investment:    '#B392F0',
  Housing:       '#E8867A',
  Food:          '#4ECDC4',
  Transport:     '#F0C860',
  Entertainment: '#FF8FA3',
  Health:        '#56D364',
  Shopping:      '#FFA657',
  Utilities:     '#8B949E',
  Other:         '#6E7681',
};

const SEED_GOALS = [
  { id:1, category:'Housing',  limit: 1500 },
  { id:2, category:'Food',     limit: 400  },
  { id:3, category:'Shopping', limit: 300  },
];

// ─── STATE ──────────────────────────────────────────────────
let state = {
  transactions: [],
  goals: [],
  role: 'admin',
  theme: 'dark',
  section: 'dashboard',
  search: '',
  filterType: 'all',
  filterCategory: 'all',
  sortBy: 'date-desc',
  page: 1,
  pageSize: 10,
  editingId: null,
  editingGoalId: null,
  period: 'month',
};

// ─── STORAGE ────────────────────────────────────────────────
function loadState() {
  try {
    const saved = localStorage.getItem('finio_transactions');
    state.transactions = saved ? JSON.parse(saved) : [...SEED_TRANSACTIONS];

    const savedGoals = localStorage.getItem('finio_goals');
    state.goals = savedGoals ? JSON.parse(savedGoals) : [...SEED_GOALS];

    const savedRole = localStorage.getItem('finio_role');
    if (savedRole) state.role = savedRole;

    const savedTheme = localStorage.getItem('finio_theme');
    if (savedTheme) state.theme = savedTheme;
  } catch {
    state.transactions = [...SEED_TRANSACTIONS];
    state.goals = [...SEED_GOALS];
  }
}
function saveState() {
  try {
    localStorage.setItem('finio_transactions', JSON.stringify(state.transactions));
    localStorage.setItem('finio_goals', JSON.stringify(state.goals));
    localStorage.setItem('finio_role', state.role);
    localStorage.setItem('finio_theme', state.theme);
  } catch {}
}

// ─── THEME ───────────────────────────────────────────────────
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const mobileBtn = document.getElementById('mobile-theme-toggle');
  if (mobileBtn) mobileBtn.textContent = state.theme === 'dark' ? '🌙' : '☀️';
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  saveState();
  // Re-render charts to pick up correct text colors
  if (state.section === 'dashboard') renderDashboard();
  if (state.section === 'insights') renderInsights();
}

// ─── DERIVED DATA ────────────────────────────────────────────
function getMonthKey(dateStr) {
  const d = new Date(dateStr);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
}
function getMonthLabel(key) {
  const [y, m] = key.split('-');
  return new Date(+y, +m-1, 1).toLocaleDateString('en-US', { month:'short', year:'2-digit' });
}
function getLast6Months() {
  const now = new Date('2025-03-30');
  const months = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push(`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`);
  }
  return months;
}
function getPeriodTransactions() {
  const now = new Date('2025-03-30');
  return state.transactions.filter(tx => {
    const d = new Date(tx.date);
    if (state.period === 'month') return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
    if (state.period === 'quarter') {
      const qStart = new Date(now.getFullYear(), Math.floor(now.getMonth()/3)*3, 1);
      return d >= qStart && d <= now;
    }
    return d.getFullYear() === now.getFullYear();
  });
}
function getFilteredTransactions() {
  let txs = [...state.transactions];
  if (state.search) {
    const q = state.search.toLowerCase();
    txs = txs.filter(t => t.desc.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
  }
  if (state.filterType !== 'all') txs = txs.filter(t => t.type === state.filterType);
  if (state.filterCategory !== 'all') txs = txs.filter(t => t.category === state.filterCategory);
  txs.sort((a, b) => {
    switch (state.sortBy) {
      case 'date-asc':    return new Date(a.date) - new Date(b.date);
      case 'date-desc':   return new Date(b.date) - new Date(a.date);
      case 'amount-asc':  return a.amount - b.amount;
      case 'amount-desc': return b.amount - a.amount;
    }
  });
  return txs;
}

// ─── HELPERS ─────────────────────────────────────────────────
function fmt(n) {
  return new Intl.NumberFormat('en-US', { style:'currency', currency:'USD', minimumFractionDigits:2 }).format(n);
}
function fmtShort(n) {
  return new Intl.NumberFormat('en-US', { style:'currency', currency:'USD', maximumFractionDigits:0 }).format(n);
}
function fmtDate(str) {
  return new Date(str).toLocaleDateString('en-US', { month:'short', day:'numeric', year:'2-digit' });
}
function nextId() {
  return state.transactions.reduce((m, t) => Math.max(m, t.id), 0) + 1;
}
function nextGoalId() {
  return state.goals.reduce((m, g) => Math.max(m, g.id), 0) + 1;
}
function getCSSVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

// ─── TOAST ───────────────────────────────────────────────────
function showToast(msg, type = 'success') {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.className = `toast ${type} show`;
  setTimeout(() => { el.classList.remove('show'); }, 2500);
}

// ─── ROLE ────────────────────────────────────────────────────
function applyRole() {
  document.body.className = `role-${state.role}`;
  document.getElementById('role-display').textContent = state.role === 'admin' ? 'Administrator' : 'Viewer';
  document.getElementById('mobile-role-badge').textContent = state.role === 'admin' ? 'Admin' : 'Viewer';
  document.querySelectorAll('.role-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.role === state.role);
  });
}

// ─── NAVIGATION ──────────────────────────────────────────────
function navigate(section) {
  state.section = section;
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.section === section));
  const el = document.getElementById(`section-${section}`);
  if (el) el.classList.add('active');
  if (section === 'insights') renderInsights();
  if (section === 'transactions') renderTransactions();
  if (section === 'dashboard') renderDashboard();
  if (section === 'budget') renderBudgetGoals();
  closeMobileSidebar();
}

// ─── DASHBOARD ───────────────────────────────────────────────
function renderDashboard() {
  const txs = getPeriodTransactions();
  const income = txs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = txs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = income - expense;
  const all = state.transactions;
  const totalBalance = all.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
    - all.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  document.getElementById('total-balance').textContent = fmt(totalBalance);
  document.getElementById('total-income').textContent = fmt(income);
  document.getElementById('total-expense').textContent = fmt(expense);
  const savingsRate = income > 0 ? ((balance / income) * 100).toFixed(1) : 0;
  document.getElementById('savings-rate').textContent = `${savingsRate}%`;

  renderTrendChart();
  renderDonutChart(txs);
  renderMiniTxList();
  renderNetWorthChart();
}

function renderTrendChart() {
  const months = getLast6Months();
  const monthData = months.map(m => {
    const txs = state.transactions.filter(t => getMonthKey(t.date) === m);
    const income = txs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = txs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    return { label: getMonthLabel(m), income, expense, balance: income - expense };
  });

  const container = document.getElementById('trend-chart');
  const W = container.clientWidth || 500, H = 200;
  const PADL = 40, PADR = 16, PADT = 16, PADB = 28;
  const chartW = W - PADL - PADR, chartH = H - PADT - PADB;

  const allVals = monthData.flatMap(d => [d.income, d.expense, d.balance]);
  const minV = Math.min(0, ...allVals);
  const maxV = Math.max(...allVals) * 1.1 || 1;
  const scaleY = v => PADT + chartH - ((v - minV) / (maxV - minV)) * chartH;
  const scaleX = i => PADL + (i / (monthData.length - 1)) * chartW;

  const makePolyline = (key, color, dash = '') => {
    const pts = monthData.map((d, i) => `${scaleX(i)},${scaleY(d[key])}`).join(' ');
    return `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
  };
  const makeDots = (key, color) => monthData.map((d, i) =>
    `<circle cx="${scaleX(i)}" cy="${scaleY(d[key])}" r="4" fill="${color}" stroke="var(--bg-card)" stroke-width="2"/>`
  ).join('');
  const makeArea = (key, color) => {
    const pts = monthData.map((d, i) => `${scaleX(i)},${scaleY(d[key])}`).join(' ');
    const base = scaleY(0);
    const first = `${scaleX(0)},${base}`;
    const last = `${scaleX(monthData.length - 1)},${base}`;
    return `<polygon points="${first} ${pts} ${last}" fill="${color}" opacity="0.07"/>`;
  };

  const ySteps = 5;
  let grids = '', yLabels = '';
  for (let i = 0; i <= ySteps; i++) {
    const v = minV + (maxV - minV) * (i / ySteps);
    const y = scaleY(v);
    grids += `<line x1="${PADL}" y1="${y}" x2="${W - PADR}" y2="${y}" stroke="var(--grid-line)" stroke-width="1"/>`;
    yLabels += `<text x="${PADL - 6}" y="${y + 4}" text-anchor="end" fill="var(--text-muted)" font-size="10" font-family="DM Mono">${v >= 1000 ? Math.round(v/1000) + 'k' : Math.round(v)}</text>`;
  }
  const xLabels = monthData.map((d, i) =>
    `<text x="${scaleX(i)}" y="${H - 4}" text-anchor="middle" fill="var(--text-muted)" font-size="10" font-family="DM Sans">${d.label}</text>`
  ).join('');

  container.innerHTML = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    ${grids}${yLabels}${xLabels}
    ${makeArea('income','#4ECDC4')}${makeArea('expense','#E8867A')}
    ${makePolyline('income','#4ECDC4')}
    ${makePolyline('expense','#E8867A')}
    ${makePolyline('balance','#C9A84C','6,3')}
    ${makeDots('income','#4ECDC4')}${makeDots('expense','#E8867A')}${makeDots('balance','#C9A84C')}
  </svg>`;
}

function renderNetWorthChart() {
  // Build cumulative net worth over all months
  const months = getLast6Months();
  let running = 0;
  const netData = months.map(m => {
    const txs = state.transactions.filter(t => getMonthKey(t.date) === m);
    const inc = txs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const exp = txs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    running += (inc - exp);
    return { label: getMonthLabel(m), value: running };
  });

  const lastValue = netData[netData.length - 1]?.value || 0;
  document.getElementById('networth-value').textContent = fmt(lastValue);

  const container = document.getElementById('networth-chart');
  const W = container.clientWidth || 600, H = 200;
  const PADL = 40, PADR = 16, PADT = 16, PADB = 28;
  const chartW = W - PADL - PADR, chartH = H - PADT - PADB;

  const vals = netData.map(d => d.value);
  const minV = Math.min(0, ...vals);
  const maxV = Math.max(...vals) * 1.15 || 1;
  const scaleY = v => PADT + chartH - ((v - minV) / (maxV - minV)) * chartH;
  const scaleX = i => PADL + (i / (netData.length - 1)) * chartW;

  let grids = '', yLabels = '';
  for (let i = 0; i <= 4; i++) {
    const v = minV + (maxV - minV) * (i / 4);
    const y = scaleY(v);
    grids += `<line x1="${PADL}" y1="${y}" x2="${W - PADR}" y2="${y}" stroke="var(--grid-line)" stroke-width="1"/>`;
    yLabels += `<text x="${PADL - 6}" y="${y + 4}" text-anchor="end" fill="var(--text-muted)" font-size="10" font-family="DM Mono">${v >= 1000 ? Math.round(v/1000) + 'k' : Math.round(v)}</text>`;
  }
  const xLabels = netData.map((d, i) =>
    `<text x="${scaleX(i)}" y="${H - 4}" text-anchor="middle" fill="var(--text-muted)" font-size="10" font-family="DM Sans">${d.label}</text>`
  ).join('');

  // Gradient area fill
  const pts = netData.map((d, i) => `${scaleX(i)},${scaleY(d.value)}`).join(' ');
  const base = scaleY(0);
  const gradId = 'nw-grad';

  const lineColor = '#B392F0';
  const line = `<polyline points="${pts}" fill="none" stroke="${lineColor}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  const area = `<polygon points="${scaleX(0)},${base} ${pts} ${scaleX(netData.length-1)},${base}" fill="${lineColor}" opacity="0.1"/>`;
  const dots = netData.map((d, i) =>
    `<circle cx="${scaleX(i)}" cy="${scaleY(d.value)}" r="4" fill="${lineColor}" stroke="var(--bg-card)" stroke-width="2"/>`
  ).join('');

  container.innerHTML = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    ${grids}${yLabels}${xLabels}${area}${line}${dots}
  </svg>`;
}

function renderDonutChart(txs) {
  const expenses = txs.filter(t => t.type === 'expense');
  const total = expenses.reduce((s, t) => s + t.amount, 0) || 1;
  const byCategory = {};
  expenses.forEach(t => { byCategory[t.category] = (byCategory[t.category] || 0) + t.amount; });
  const sorted = Object.entries(byCategory).sort((a, b) => b[1] - a[1]).slice(0, 6);

  const R = 80, CX = 100, CY = 100, GAP = 2;
  let startAngle = 0;
  let paths = '';
  sorted.forEach(([cat, val]) => {
    const pct = val / total;
    const angle = pct * 360 - GAP;
    const rad = startAngle * Math.PI / 180;
    const endRad = (startAngle + angle) * Math.PI / 180;
    const x1 = CX + R * Math.cos(rad), y1 = CY + R * Math.sin(rad);
    const x2 = CX + R * Math.cos(endRad), y2 = CY + R * Math.sin(endRad);
    const lg = angle > 180 ? 1 : 0;
    const color = CATEGORY_COLORS[cat] || '#6E7681';
    paths += `<path d="M${CX},${CY} L${x1},${y1} A${R},${R} 0 ${lg} 1 ${x2},${y2} Z" fill="${color}" opacity="0.85"/>`;
    startAngle += pct * 360;
  });

  document.getElementById('donut-svg').innerHTML = paths;

  const legendEl = document.getElementById('donut-legend');
  legendEl.innerHTML = sorted.map(([cat, val]) => {
    const pct = ((val / total) * 100).toFixed(0);
    const color = CATEGORY_COLORS[cat] || '#6E7681';
    return `<div class="donut-legend-item">
      <span class="donut-legend-left"><span class="donut-legend-dot" style="background:${color}"></span>${cat}</span>
      <span class="donut-legend-pct">${pct}%</span>
    </div>`;
  }).join('');
}

function renderMiniTxList() {
  const recent = [...state.transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);
  const el = document.getElementById('mini-tx-list');
  if (!recent.length) {
    el.innerHTML = '<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px">No transactions yet</div>';
    return;
  }
  el.innerHTML = recent.map(t => {
    const color = CATEGORY_COLORS[t.category] || '#6E7681';
    return `<div class="mini-tx-item">
      <span class="mini-tx-cat-dot" style="background:${color}"></span>
      <span class="mini-tx-desc">${t.desc}</span>
      <span class="mini-tx-meta">${fmtDate(t.date)}</span>
      <span class="mini-tx-amt ${t.type}">${t.type === 'income' ? '+' : '-'}${fmt(t.amount)}</span>
    </div>`;
  }).join('');
}

// ─── TRANSACTIONS ─────────────────────────────────────────────
function renderTransactions() {
  populateCategoryFilter();
  const filtered = getFilteredTransactions();
  renderTxStatsStrip(filtered);
  const total = filtered.length;
  const totalPages = Math.ceil(total / state.pageSize) || 1;
  if (state.page > totalPages) state.page = 1;
  const start = (state.page - 1) * state.pageSize;
  const paged = filtered.slice(start, start + state.pageSize);

  const tbody = document.getElementById('tx-tbody');
  const empty = document.getElementById('tx-empty');
  const countEl = document.getElementById('tx-count');

  if (!paged.length) {
    tbody.innerHTML = '';
    empty.style.display = 'block';
    document.querySelector('.tx-table').style.display = 'none';
  } else {
    empty.style.display = 'none';
    document.querySelector('.tx-table').style.display = '';
    tbody.innerHTML = paged.map(t => {
      const color = CATEGORY_COLORS[t.category] || '#6E7681';
      return `<tr>
        <td class="tx-date">${fmtDate(t.date)}</td>
        <td class="tx-desc">${escHtml(t.desc)}</td>
        <td><span class="tx-cat-badge" style="background:${color}22;color:${color}">
          <span style="width:5px;height:5px;border-radius:50%;background:${color};display:inline-block"></span>
          ${t.category}
        </span></td>
        <td><span class="tx-type-badge ${t.type}">${t.type}</span></td>
        <td class="tx-amount ${t.type}">${t.type === 'income' ? '+' : '-'}${fmt(t.amount)}</td>
        <td class="tx-actions admin-only">
          <button class="action-btn" onclick="openEdit(${t.id})" title="Edit">✎</button>
          <button class="action-btn delete" onclick="deleteTransaction(${t.id})" title="Delete">✕</button>
        </td>
      </tr>`;
    }).join('');
  }

  countEl.textContent = `Showing ${start + 1}–${Math.min(start + paged.length, total)} of ${total} transaction${total !== 1 ? 's' : ''}`;
  renderPagination(totalPages);
}

function renderTxStatsStrip(filtered) {
  const el = document.getElementById('tx-stats-strip');
  const inc = filtered.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const exp = filtered.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const count = filtered.length;
  el.innerHTML = `
    <div class="tx-stat-pill"><span>${count} transaction${count !== 1 ? 's' : ''}</span></div>
    <div class="tx-stat-pill income-pill">↑ Income <span class="pill-val">${fmtShort(inc)}</span></div>
    <div class="tx-stat-pill expense-pill">↓ Expenses <span class="pill-val">${fmtShort(exp)}</span></div>
    <div class="tx-stat-pill">Net <span class="pill-val" style="color:${inc - exp >= 0 ? 'var(--income-green)' : 'var(--expense-red)'}">${fmtShort(inc - exp)}</span></div>
  `;
}

function populateCategoryFilter() {
  const cats = [...new Set(state.transactions.map(t => t.category))].sort();
  const sel = document.getElementById('filter-category');
  const cur = sel.value;
  sel.innerHTML = '<option value="all">All Categories</option>' +
    cats.map(c => `<option value="${c}"${c === cur ? ' selected' : ''}>${c}</option>`).join('');
}

function renderPagination(totalPages) {
  const el = document.getElementById('pagination');
  if (totalPages <= 1) { el.innerHTML = ''; return; }
  let html = '';
  for (let i = 1; i <= totalPages; i++) {
    html += `<button class="page-btn${i === state.page ? ' active' : ''}" onclick="goPage(${i})">${i}</button>`;
  }
  el.innerHTML = html;
}

function goPage(p) { state.page = p; renderTransactions(); }

function escHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ─── TRANSACTION CRUD ────────────────────────────────────────
function openAdd() {
  state.editingId = null;
  document.getElementById('modal-title').textContent = 'Add Transaction';
  document.getElementById('form-desc').value = '';
  document.getElementById('form-amount').value = '';
  document.getElementById('form-type').value = 'expense';
  document.getElementById('form-category').value = 'Food';
  document.getElementById('form-date').value = new Date().toISOString().split('T')[0];
  document.getElementById('modal-overlay').classList.add('open');
}
function openEdit(id) {
  const t = state.transactions.find(tx => tx.id === id);
  if (!t) return;
  state.editingId = id;
  document.getElementById('modal-title').textContent = 'Edit Transaction';
  document.getElementById('form-desc').value = t.desc;
  document.getElementById('form-amount').value = t.amount;
  document.getElementById('form-type').value = t.type;
  document.getElementById('form-category').value = t.category;
  document.getElementById('form-date').value = t.date;
  document.getElementById('modal-overlay').classList.add('open');
}
function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  state.editingId = null;
}
function saveTransaction() {
  const desc = document.getElementById('form-desc').value.trim();
  const amount = parseFloat(document.getElementById('form-amount').value);
  const type = document.getElementById('form-type').value;
  const category = document.getElementById('form-category').value;
  const date = document.getElementById('form-date').value;
  if (!desc || isNaN(amount) || amount <= 0 || !date) {
    showToast('Please fill all fields correctly', 'error'); return;
  }
  if (state.editingId) {
    const idx = state.transactions.findIndex(t => t.id === state.editingId);
    state.transactions[idx] = { ...state.transactions[idx], desc, amount, type, category, date };
    showToast('Transaction updated ✓');
  } else {
    state.transactions.unshift({ id: nextId(), desc, amount, type, category, date });
    showToast('Transaction added ✓');
  }
  saveState();
  closeModal();
  renderTransactions();
  renderDashboard();
}
function deleteTransaction(id) {
  if (!confirm('Delete this transaction?')) return;
  state.transactions = state.transactions.filter(t => t.id !== id);
  saveState();
  renderTransactions();
  renderDashboard();
  showToast('Transaction deleted');
}

// ─── INSIGHTS ────────────────────────────────────────────────
function renderInsights() {
  const months = getLast6Months();
  const monthData = months.map(m => {
    const txs = state.transactions.filter(t => getMonthKey(t.date) === m);
    const income = txs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = txs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    return { label: getMonthLabel(m), income, expense };
  });

  const expenses = state.transactions.filter(t => t.type === 'expense');
  const totalExp = expenses.reduce((s, t) => s + t.amount, 0) || 1;
  const byCat = {};
  expenses.forEach(t => byCat[t.category] = (byCat[t.category] || 0) + t.amount);
  const topCatEntry = Object.entries(byCat).sort((a, b) => b[1] - a[1])[0] || ['N/A', 0];

  document.getElementById('top-category').textContent = topCatEntry[0];
  document.getElementById('top-category-pct').textContent = `${((topCatEntry[1] / totalExp) * 100).toFixed(0)}% of total expenses`;

  const bestIncome = monthData.reduce((best, m) => m.income > best.income ? m : best, monthData[0]);
  document.getElementById('best-income-month').textContent = bestIncome.label;
  document.getElementById('best-income-amt').textContent = `${fmt(bestIncome.income)} total income`;

  const worstExp = monthData.reduce((worst, m) => m.expense > worst.expense ? m : worst, monthData[0]);
  document.getElementById('worst-expense-month').textContent = worstExp.label;
  document.getElementById('worst-expense-amt').textContent = `${fmt(worstExp.expense)} total expenses`;

  const avgSavings = monthData.reduce((s, m) => s + (m.income - m.expense), 0) / monthData.length;
  document.getElementById('avg-savings').textContent = fmt(avgSavings);

  renderBarChart(monthData);
  renderCategoryTable(byCat, totalExp);
}

function renderBarChart(monthData) {
  const container = document.getElementById('bar-chart');
  const W = container.clientWidth || 600, H = 220;
  const PADL = 48, PADR = 16, PADT = 16, PADB = 28;
  const chartW = W - PADL - PADR, chartH = H - PADT - PADB;
  const n = monthData.length;
  const groupW = chartW / n;
  const barW = Math.min((groupW - 16) / 2, 28);
  const maxV = Math.max(...monthData.flatMap(d => [d.income, d.expense]), 1) * 1.1;
  const scaleY = v => PADT + chartH - (v / maxV) * chartH;

  let bars = '', xLabels = '', grids = '', yLabels = '';
  for (let i = 0; i <= 4; i++) {
    const v = (maxV / 4) * i;
    const y = scaleY(v);
    grids += `<line x1="${PADL}" y1="${y}" x2="${W - PADR}" y2="${y}" stroke="var(--grid-line)" stroke-width="1"/>`;
    yLabels += `<text x="${PADL - 6}" y="${y + 4}" text-anchor="end" fill="var(--text-muted)" font-size="10" font-family="DM Mono">${v >= 1000 ? Math.round(v/1000) + 'k' : Math.round(v)}</text>`;
  }
  monthData.forEach((d, i) => {
    const cx = PADL + (i + 0.5) * groupW;
    const iy = scaleY(d.income), ey = scaleY(d.expense), base = PADT + chartH;
    bars += `<rect x="${cx - barW - 2}" y="${iy}" width="${barW}" height="${base - iy}" rx="3" fill="#4ECDC4" opacity="0.8"/>`;
    bars += `<rect x="${cx + 2}" y="${ey}" width="${barW}" height="${base - ey}" rx="3" fill="#E8867A" opacity="0.8"/>`;
    xLabels += `<text x="${cx}" y="${H - 4}" text-anchor="middle" fill="var(--text-muted)" font-size="10" font-family="DM Sans">${d.label}</text>`;
  });
  container.innerHTML = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">${grids}${yLabels}${bars}${xLabels}</svg>`;
}

function renderCategoryTable(byCat, totalExp) {
  const el = document.getElementById('category-table');
  const sorted = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
  if (!sorted.length) { el.innerHTML = '<p style="color:var(--text-muted);padding:16px;font-size:13px">No expense data</p>'; return; }
  el.innerHTML = sorted.map(([cat, val]) => {
    const pct = ((val / totalExp) * 100).toFixed(1);
    const color = CATEGORY_COLORS[cat] || '#6E7681';
    return `<div class="cat-row">
      <span class="cat-name">${cat}</span>
      <div class="cat-bar-track"><div class="cat-bar-fill" style="width:${pct}%;background:${color}"></div></div>
      <span class="cat-amount">${fmt(val)}</span>
      <span class="cat-pct">${pct}%</span>
    </div>`;
  }).join('');
}

// ─── BUDGET GOALS ─────────────────────────────────────────────
function renderBudgetGoals() {
  const el = document.getElementById('budget-goals-grid');
  if (!state.goals.length) {
    el.innerHTML = `<div class="budget-empty">
      <div class="empty-icon">🎯</div>
      <p>No budget goals yet</p>
      <span>Add a goal to start tracking your spending limits</span>
    </div>`;
    return;
  }

  // Get current month spending by category
  const now = new Date('2025-03-30');
  const currentMonthTx = state.transactions.filter(t => {
    const d = new Date(t.date);
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && t.type === 'expense';
  });
  const spentByCat = {};
  currentMonthTx.forEach(t => { spentByCat[t.category] = (spentByCat[t.category] || 0) + t.amount; });

  el.innerHTML = state.goals.map(goal => {
    const spent = spentByCat[goal.category] || 0;
    const pct = Math.min((spent / goal.limit) * 100, 100);
    const remaining = goal.limit - spent;
    let statusClass = 'ok';
    let statusText = `${fmt(remaining)} left`;
    if (pct >= 100) { statusClass = 'over'; statusText = `${fmt(Math.abs(remaining))} over budget!`; }
    else if (pct >= 75) { statusClass = 'warn'; statusText = `Only ${fmt(remaining)} remaining`; }
    const color = CATEGORY_COLORS[goal.category] || '#6E7681';

    return `<div class="budget-goal-card">
      <div class="budget-goal-header">
        <div class="budget-goal-cat">
          <span class="budget-goal-cat-dot" style="background:${color}"></span>
          ${goal.category}
        </div>
        <button class="budget-goal-delete admin-only" onclick="deleteGoal(${goal.id})" title="Remove goal">✕</button>
      </div>
      <div class="budget-goal-amounts">
        <span class="budget-spent">${fmtShort(spent)}</span>
        <span class="budget-limit">/ ${fmtShort(goal.limit)} limit</span>
      </div>
      <div class="budget-track">
        <div class="budget-fill ${statusClass}" style="width:${pct}%"></div>
      </div>
      <div class="budget-status ${statusClass}">${statusText}</div>
    </div>`;
  }).join('');
}

function openAddGoal() {
  state.editingGoalId = null;
  document.getElementById('goal-modal-title').textContent = 'Add Budget Goal';
  document.getElementById('goal-category').value = 'Food';
  document.getElementById('goal-amount').value = '';
  document.getElementById('goal-modal-overlay').classList.add('open');
}
function closeGoalModal() {
  document.getElementById('goal-modal-overlay').classList.remove('open');
  state.editingGoalId = null;
}
function saveGoal() {
  const category = document.getElementById('goal-category').value;
  const limit = parseFloat(document.getElementById('goal-amount').value);
  if (!category || isNaN(limit) || limit <= 0) {
    showToast('Please fill all fields correctly', 'error'); return;
  }
  // Prevent duplicate categories
  const exists = state.goals.find(g => g.category === category && g.id !== state.editingGoalId);
  if (exists) { showToast('A goal for this category already exists', 'error'); return; }

  state.goals.push({ id: nextGoalId(), category, limit });
  showToast('Budget goal added ✓');
  saveState();
  closeGoalModal();
  renderBudgetGoals();
}
function deleteGoal(id) {
  if (!confirm('Remove this budget goal?')) return;
  state.goals = state.goals.filter(g => g.id !== id);
  saveState();
  renderBudgetGoals();
  showToast('Budget goal removed');
}

// ─── EXPORT ──────────────────────────────────────────────────
function exportCSV() {
  const header = 'Date,Description,Category,Type,Amount\n';
  const rows = state.transactions.map(t =>
    `${t.date},"${t.desc}",${t.category},${t.type},${t.amount}`
  ).join('\n');
  const blob = new Blob([header + rows], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'finio-transactions.csv';
  a.click();
  showToast('CSV exported ✓');
}

// ─── MOBILE SIDEBAR ───────────────────────────────────────────
function openMobileSidebar() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('sidebar-overlay').classList.add('open');
}
function closeMobileSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebar-overlay').classList.remove('open');
}

// ─── INIT ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadState();

  // Sidebar overlay for mobile
  const overlay = document.createElement('div');
  overlay.className = 'sidebar-overlay';
  overlay.id = 'sidebar-overlay';
  overlay.addEventListener('click', closeMobileSidebar);
  document.body.appendChild(overlay);

  applyTheme();
  applyRole();
  renderDashboard();

  // Theme toggles
  document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
  document.getElementById('mobile-theme-toggle').addEventListener('click', toggleTheme);

  // Nav clicks
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', e => {
      e.preventDefault();
      navigate(item.dataset.section);
    });
  });

  // "View All" link
  document.querySelectorAll('.btn-link[data-section]').forEach(btn => {
    btn.addEventListener('click', () => navigate(btn.dataset.section));
  });

  // Role toggle
  document.querySelectorAll('.role-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.role = btn.dataset.role;
      applyRole();
      saveState();
      showToast(`Switched to ${state.role === 'admin' ? 'Admin' : 'Viewer'} mode`);
      if (state.section === 'transactions') renderTransactions();
      if (state.section === 'budget') renderBudgetGoals();
    });
  });

  // Period select
  document.getElementById('period-select').addEventListener('change', e => {
    state.period = e.target.value;
    renderDashboard();
  });

  // Search & filters
  document.getElementById('search-input').addEventListener('input', e => {
    state.search = e.target.value; state.page = 1; renderTransactions();
  });
  document.getElementById('filter-type').addEventListener('change', e => {
    state.filterType = e.target.value; state.page = 1; renderTransactions();
  });
  document.getElementById('filter-category').addEventListener('change', e => {
    state.filterCategory = e.target.value; state.page = 1; renderTransactions();
  });
  document.getElementById('sort-by').addEventListener('change', e => {
    state.sortBy = e.target.value; state.page = 1; renderTransactions();
  });

  // Transaction CRUD
  document.getElementById('add-tx-btn').addEventListener('click', openAdd);
  document.getElementById('export-btn').addEventListener('click', exportCSV);
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-cancel').addEventListener('click', closeModal);
  document.getElementById('modal-save').addEventListener('click', saveTransaction);
  document.getElementById('modal-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
  });

  // Budget goals
  document.getElementById('add-goal-btn').addEventListener('click', openAddGoal);
  document.getElementById('goal-modal-close').addEventListener('click', closeGoalModal);
  document.getElementById('goal-modal-cancel').addEventListener('click', closeGoalModal);
  document.getElementById('goal-modal-save').addEventListener('click', saveGoal);
  document.getElementById('goal-modal-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('goal-modal-overlay')) closeGoalModal();
  });

  // Mobile hamburger
  document.getElementById('hamburger').addEventListener('click', openMobileSidebar);

  // Resize re-renders charts
  window.addEventListener('resize', () => {
    if (state.section === 'dashboard') renderDashboard();
    if (state.section === 'insights') renderInsights();
  });
});
