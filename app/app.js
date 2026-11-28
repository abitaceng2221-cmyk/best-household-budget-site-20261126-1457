// The Bennett household budget app: routing, views and interactions.
// One page, five views reached by links (#/, #/transactions, #/budgets,
// #/bills, #/goals). Every change is saved to localStorage at once.

let state = loadBudget();
let txFilter = { text: '', category: 'all', type: 'all' };

const main = document.getElementById('view');
const navLinks = Array.prototype.slice.call(document.querySelectorAll('nav a'));

function go() {
  const route = window.location.hash || '#/';
  for (const link of navLinks) {
    link.classList.toggle('active', link.getAttribute('href') === route);
  }
  if (route === '#/transactions') renderTransactions();
  else if (route === '#/budgets') renderBudgets();
  else if (route === '#/bills') renderBills();
  else if (route === '#/goals') renderGoals();
  else renderDashboard();
  window.scrollTo(0, 0);
}

function save() {
  saveBudget(state);
}

function summaryCards() {
  const t = totalsFor(state);
  const savingsRate = t.income > 0 ? Math.round(((t.income - t.expenses) / t.income) * 100) : 0;
  const unpaid = state.bills.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0);
  return '<section class="cards">'
    + card('Income in November', money(t.income), '2 paydays + freelance work')
    + card('Spent in November', money(t.expenses), 'across ' + state.transactions.filter((x) => x.type === 'expense').length + ' purchases')
    + card('Left over', money(t.balance), savingsRate + '% of income saved')
    + card('Bills still to pay', money(unpaid), state.bills.filter((b) => !b.paid).length + ' bills due in December')
    + '</section>';
}

function card(label, value, note) {
  return '<div class="card"><p class="card-label">' + label + '</p><p class="card-value">' + value + '</p><p class="card-note">' + note + '</p></div>';
}

function renderDashboard() {
  const t = totalsFor(state);
  const rows = state.budgets.map((b) => ({
    label: categoryName(state, b.category),
    value: spentInCategory(state, b.category),
    color: categoryColor(state, b.category)
  })).sort((a, b) => b.value - a.value);
  const recent = state.transactions.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  const upcoming = state.bills.filter((b) => !b.paid).sort((a, b) => a.due.localeCompare(b.due)).slice(0, 4);
  main.innerHTML = '<h1>November budget at a glance</h1>'
    + '<p class="lede">Your household earned ' + money(t.income) + ' and spent ' + money(t.expenses) + ' so far this month. '
    + money(t.balance) + ' is still in the pot.</p>'
    + summaryCards()
    + '<div class="two-col"><section class="panel"><h2>Spending by category</h2>'
    + barChart(rows, 560, 300) + '</section>'
    + '<section class="panel"><h2>Where the money went</h2><div class="donut-wrap">'
    + donutChart(rows, 220)
    + '<ul class="legend">' + rows.map((r) => '<li><span class="dot" style="background:' + r.color + '"></span>' + escapeHtml(r.label) + ' — ' + money(r.value) + '</li>').join('') + '</ul>'
    + '</div></section></div>'
    + '<div class="two-col"><section class="panel"><h2>Recent transactions</h2>' + transactionTable(recent, false)
    + '<p><a class="button" href="#/transactions">See all transactions</a></p></section>'
    + '<section class="panel"><h2>Bills coming up</h2>' + billList(upcoming)
    + '<p><a class="button" href="#/bills">See all bills</a></p></section></div>';
}

function transactionTable(list, withActions) {
  if (list.length === 0) return '<p class="empty">No transactions match.</p>';
  let html = '<table><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th>';
  if (withActions) html += '<th>Actions</th>';
  html += '</tr></thead><tbody>';
  for (const t of list) {
    const sign = t.type === 'income' ? '+' : '−';
    const cls = t.type === 'income' ? 'income' : 'expense';
    html += '<tr><td>' + t.date + '</td><td>' + escapeHtml(t.description) + '</td><td>' + escapeHtml(categoryName(state, t.category)) + '</td>'
      + '<td class="num ' + cls + '">' + sign + money(t.amount) + '</td>';
    if (withActions) {
      html += '<td><button data-edit-tx="' + t.id + '">Edit</button> <button data-del-tx="' + t.id + '">Delete</button></td>';
    }
    html += '</tr>';
  }
  return html + '</tbody></table>';
}

function renderTransactions() {
  const cats = state.categories.filter((c) => c.id !== 'income');
  const filtered = state.transactions.filter((t) => {
    const textOk = txFilter.text === '' || t.description.toLowerCase().includes(txFilter.text.toLowerCase());
    const catOk = txFilter.category === 'all' || t.category === txFilter.category;
    const typeOk = txFilter.type === 'all' || t.type === txFilter.type;
    return textOk && catOk && typeOk;
  }).sort((a, b) => b.date.localeCompare(a.date));
  main.innerHTML = '<h1>Transactions</h1>'
    + '<p class="lede">Every dollar in and out, in one ledger. Add a transaction below and it is saved at once.</p>'
    + '<section class="panel"><h2>Add a transaction</h2>'
    + '<form id="tx-form" class="form-grid">'
    + '<label>Description <input name="description" required maxlength="80" placeholder="e.g. Green Mart weekly shop"></label>'
    + '<label>Amount ($) <input name="amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></label>'
    + '<label>Type <select name="type"><option value="expense">Expense</option><option value="income">Income</option></select></label>'
    + '<label>Category <select name="category">' + cats.map((c) => '<option value="' + c.id + '">' + escapeHtml(c.name) + '</option>').join('') + '<option value="income">Income</option></select></label>'
    + '<label>Date <input name="date" type="date" value="2026-11-28" required></label>'
    + '<button class="button primary" type="submit">Add transaction</button></form></section>'
    + '<section class="panel"><h2>Filter</h2><form id="tx-filter" class="form-grid">'
    + '<label>Search <input name="text" value="' + escapeHtml(txFilter.text) + '" placeholder="Search descriptions"></label>'
    + '<label>Category <select name="category"><option value="all">All categories</option>' + state.categories.map((c) => '<option value="' + c.id + '"' + (txFilter.category === c.id ? ' selected' : '') + '>' + escapeHtml(c.name) + '</option>').join('') + '</select></label>'
    + '<label>Type <select name="type"><option value="all">Income and expenses</option><option value="income"' + (txFilter.type === 'income' ? ' selected' : '') + '>Income only</option><option value="expense"' + (txFilter.type === 'expense' ? ' selected' : '') + '>Expenses only</option></select></label>'
    + '<button class="button" type="submit">Apply filter</button></form></section>'
    + '<section class="panel"><h2>' + filtered.length + ' transactions</h2>' + transactionTable(filtered, true) + '</section>';
  document.getElementById('tx-form').addEventListener('submit', onAddTransaction);
  document.getElementById('tx-filter').addEventListener('submit', onFilterTransactions);
}

function onAddTransaction(event) {
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);
  const id = 't' + Date.now().toString(36);
  state.transactions.push({
    id: id,
    date: String(data.get('date')),
    description: String(data.get('description')).trim(),
    amount: Math.round(Number(data.get('amount')) * 100) / 100,
    type: String(data.get('type')),
    category: String(data.get('category'))
  });
  save();
  renderTransactions();
}

function onFilterTransactions(event) {
  event.preventDefault();
  const data = new FormData(event.target);
  txFilter = { text: String(data.get('text')), category: String(data.get('category')), type: String(data.get('type')) };
  renderTransactions();
}

function renderBudgets() {
  let html = '<h1>Budgets for November</h1>'
    + '<p class="lede">Set a monthly limit for each category and watch the bar fill as you spend. Limits are saved with the site.</p>'
    + '<div class="budget-grid">';
  for (const b of state.budgets) {
    const spent = spentInCategory(state, b.category);
    const pct = b.limit > 0 ? Math.min(100, Math.round((spent / b.limit) * 100)) : 0;
    const over = spent > b.limit;
    html += '<section class="panel budget-card"><h2>' + escapeHtml(categoryName(state, b.category)) + '</h2>'
      + '<p class="big">' + money(spent) + ' <span class="muted">of ' + money(b.limit) + '</span></p>'
      + '<div class="bar"><div class="bar-fill' + (over ? ' over' : '') + '" style="width:' + pct + '%"></div></div>'
      + '<p class="' + (over ? 'over-text' : 'muted') + '">' + (over ? 'Over budget by ' + money(spent - b.limit) : pct + '% used — ' + money(b.limit - spent) + ' left') + '</p>'
      + '<form class="inline-form" data-budget="' + b.category + '"><label>Monthly limit ($) <input type="number" min="0" step="10" value="' + b.limit + '" required></label><button class="button" type="submit">Save limit</button></form>'
      + '</section>';
  }
  html += '</div>';
  main.innerHTML = html;
  const forms = main.querySelectorAll('form[data-budget]');
  for (const form of forms) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const cat = form.getAttribute('data-budget');
      const value = Number(form.querySelector('input').value);
      const budget = state.budgets.find((b) => b.category === cat);
      if (budget && value >= 0) budget.limit = value;
      save();
      renderBudgets();
    });
  }
}

function billList(list) {
  if (list.length === 0) return '<p class="empty">Nothing due here.</p>';
  let html = '<ul class="bill-list">';
  for (const b of list) {
    html += '<li><div><strong>' + escapeHtml(b.name) + '</strong><br><span class="muted">Due ' + b.due + ' · ' + escapeHtml(b.recurring) + '</span></div>'
      + '<div class="bill-right"><span class="bill-amount">' + money(b.amount) + '</span><br>'
      + (b.paid
        ? '<span class="paid">Paid</span> <button data-unpay-bill="' + b.id + '">Undo</button>'
        : '<button class="button primary" data-pay-bill="' + b.id + '">Mark paid</button>')
      + '</div></li>';
  }
  return html + '</ul>';
}

function renderBills() {
  const unpaid = state.bills.filter((b) => !b.paid).sort((a, b) => a.due.localeCompare(b.due));
  const paid = state.bills.filter((b) => b.paid).sort((a, b) => a.due.localeCompare(b.due));
  const dueTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  main.innerHTML = '<h1>Bills</h1>'
    + '<p class="lede">' + money(dueTotal) + ' still to pay across ' + unpaid.length + ' bills. Mark a bill paid and it moves to the paid list.</p>'
    + '<section class="panel"><h2>Upcoming bills</h2>' + billList(unpaid) + '</section>'
    + '<section class="panel"><h2>Add a bill</h2><form id="bill-form" class="form-grid">'
    + '<label>Bill name <input name="name" required maxlength="60" placeholder="e.g. Gym membership"></label>'
    + '<label>Amount ($) <input name="amount" type="number" min="0.01" step="0.01" required></label>'
    + '<label>Due date <input name="due" type="date" value="2026-12-01" required></label>'
    + '<label>Repeats <select name="recurring"><option>Monthly</option><option>Quarterly</option><option>Yearly</option><option>One-off</option></select></label>'
    + '<button class="button primary" type="submit">Add bill</button></form></section>'
    + '<section class="panel"><h2>Paid</h2>' + billList(paid) + '</section>';
  document.getElementById('bill-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(event.target);
    state.bills.push({
      id: 'b' + Date.now().toString(36),
      name: String(data.get('name')).trim(),
      amount: Math.round(Number(data.get('amount')) * 100) / 100,
      due: String(data.get('due')),
      paid: false,
      recurring: String(data.get('recurring'))
    });
    save();
    renderBills();
  });
}

function renderGoals() {
  let html = '<h1>Savings goals</h1>'
    + '<p class="lede">Put money aside for what matters. Add to a goal and watch its bar grow toward the target.</p>'
    + '<div class="budget-grid">';
  for (const g of state.goals) {
    const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
    html += '<section class="panel budget-card"><h2>' + escapeHtml(g.name) + '</h2>'
      + '<p class="muted">' + escapeHtml(g.note) + '</p>'
      + '<p class="big">' + money(g.saved) + ' <span class="muted">of ' + money(g.target) + '</span></p>'
      + '<div class="bar"><div class="bar-fill goal" style="width:' + pct + '%"></div></div>'
      + '<p class="muted">' + pct + '% saved — ' + money(g.target - g.saved) + ' to go</p>'
      + '<form class="inline-form" data-goal="' + g.id + '"><label>Add savings ($) <input type="number" min="0.01" step="1" required placeholder="50"></label><button class="button primary" type="submit">Add to goal</button></form>'
      + '</section>';
  }
  html += '</div><section class="panel"><h2>Start a new goal</h2><form id="goal-form" class="form-grid">'
    + '<label>Goal name <input name="name" required maxlength="60" placeholder="e.g. New washing machine"></label>'
    + '<label>Target ($) <input name="target" type="number" min="1" step="10" required></label>'
    + '<label>Saved so far ($) <input name="saved" type="number" min="0" step="10" value="0" required></label>'
    + '<label>Note <input name="note" maxlength="80" placeholder="Why this goal matters"></label>'
    + '<button class="button primary" type="submit">Add goal</button></form></section>';
  main.innerHTML = html;
  const forms = main.querySelectorAll('form[data-goal]');
  for (const form of forms) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const goal = state.goals.find((g) => g.id === form.getAttribute('data-goal'));
      if (goal) goal.saved = Math.round((goal.saved + Number(form.querySelector('input').value)) * 100) / 100;
      save();
      renderGoals();
    });
  }
  document.getElementById('goal-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(event.target);
    state.goals.push({
      id: 'g' + Date.now().toString(36),
      name: String(data.get('name')).trim(),
      target: Number(data.get('target')),
      saved: Number(data.get('saved')),
      note: String(data.get('note')).trim()
    });
    save();
    renderGoals();
  });
}

// One delegated click handler for every delete/edit/pay button in the views.
main.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const delTx = target.getAttribute('data-del-tx');
  if (delTx) {
    state.transactions = state.transactions.filter((t) => t.id !== delTx);
    save();
    renderTransactions();
    return;
  }
  const editTx = target.getAttribute('data-edit-tx');
  if (editTx) {
    const tx = state.transactions.find((t) => t.id === editTx);
    if (!tx) return;
    const amount = window.prompt('New amount for "' + tx.description + '" ($):', String(tx.amount));
    if (amount === null) return;
    const value = Number(amount);
    if (Number.isFinite(value) && value > 0) {
      tx.amount = Math.round(value * 100) / 100;
      save();
      renderTransactions();
    }
    return;
  }
  const payBill = target.getAttribute('data-pay-bill');
  if (payBill) {
    const bill = state.bills.find((b) => b.id === payBill);
    if (bill) bill.paid = true;
    save();
    renderBills();
    return;
  }
  const unpayBill = target.getAttribute('data-unpay-bill');
  if (unpayBill) {
    const bill = state.bills.find((b) => b.id === unpayBill);
    if (bill) bill.paid = false;
    save();
    renderBills();
  }
});

document.getElementById('reset-data').addEventListener('click', () => {
  if (window.confirm('Reset the budget to the November demo data? Your changes will be lost.')) {
    state = resetBudget();
    save();
    go();
  }
});

window.addEventListener('hashchange', go);
go();
