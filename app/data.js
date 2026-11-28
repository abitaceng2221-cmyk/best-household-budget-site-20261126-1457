// Seed data and storage for the Bennett household budget.
// All money is in US dollars, for the month of November 2026.
// The app keeps its own copy in localStorage under KEY; the seed below
// is only used the first time the site loads, so the site always shows
// real figures right away and every later change is saved.

const STORAGE_KEY = 'bennett-budget-v1';

const SEED = {
  household: 'The Bennett Household',
  month: 'November 2026',
  categories: [
    { id: 'groceries', name: 'Groceries', color: '#2e7d5b' },
    { id: 'housing', name: 'Housing', color: '#5b6abf' },
    { id: 'transport', name: 'Transport', color: '#b7791f' },
    { id: 'utilities', name: 'Utilities', color: '#0e7c86' },
    { id: 'dining', name: 'Dining out', color: '#c0392b' },
    { id: 'health', name: 'Health', color: '#7d5ba6' },
    { id: 'fun', name: 'Entertainment', color: '#d35400' },
    { id: 'shopping', name: 'Shopping', color: '#616a6b' },
    { id: 'income', name: 'Income', color: '#2e7d5b' },
    { id: 'other', name: 'Other', color: '#95a5a6' }
  ],
  budgets: [
    { category: 'groceries', limit: 650 },
    { category: 'housing', limit: 1650 },
    { category: 'transport', limit: 320 },
    { category: 'utilities', limit: 280 },
    { category: 'dining', limit: 240 },
    { category: 'health', limit: 180 },
    { category: 'fun', limit: 150 },
    { category: 'shopping', limit: 300 }
  ],
  transactions: [
    { id: 't01', date: '2026-11-01', description: 'Payroll — Northwind Studio', amount: 2700, type: 'income', category: 'income' },
    { id: 't02', date: '2026-11-01', description: 'Rent — Maple Court Apartments', amount: 1650, type: 'expense', category: 'housing' },
    { id: 't03', date: '2026-11-02', description: 'Green Mart weekly shop', amount: 142.60, type: 'expense', category: 'groceries' },
    { id: 't04', date: '2026-11-03', description: 'City power bill', amount: 118.40, type: 'expense', category: 'utilities' },
    { id: 't05', date: '2026-11-04', description: 'Metro card top-up', amount: 60, type: 'expense', category: 'transport' },
    { id: 't06', date: '2026-11-05', description: 'Corner Bistro dinner', amount: 48.25, type: 'expense', category: 'dining' },
    { id: 't07', date: '2026-11-06', description: 'Freelance — logo design', amount: 425, type: 'income', category: 'income' },
    { id: 't08', date: '2026-11-07', description: 'Green Mart weekly shop', amount: 128.90, type: 'expense', category: 'groceries' },
    { id: 't09', date: '2026-11-08', description: 'Cinema tickets', amount: 32, type: 'expense', category: 'fun' },
    { id: 't10', date: '2026-11-09', description: 'Pharmacy — prescriptions', amount: 64.75, type: 'expense', category: 'health' },
    { id: 't11', date: '2026-11-10', description: 'Fuel — Route 9 station', amount: 45.30, type: 'expense', category: 'transport' },
    { id: 't12', date: '2026-11-12', description: 'Internet — Fiberline', amount: 59, type: 'expense', category: 'utilities' },
    { id: 't13', date: '2026-11-13', description: 'Green Mart weekly shop', amount: 151.20, type: 'expense', category: 'groceries' },
    { id: 't14', date: '2026-11-14', description: 'Kids’ shoes — Outlet Row', amount: 86.50, type: 'expense', category: 'shopping' },
    { id: 't15', date: '2026-11-15', description: 'Payroll — Northwind Studio', amount: 2700, type: 'income', category: 'income' },
    { id: 't16', date: '2026-11-16', description: 'Takeaway — Noodle House', amount: 27.80, type: 'expense', category: 'dining' },
    { id: 't17', date: '2026-11-18', description: 'Water bill', amount: 42.10, type: 'expense', category: 'utilities' },
    { id: 't18', date: '2026-11-19', description: 'Green Mart weekly shop', amount: 134.55, type: 'expense', category: 'groceries' },
    { id: 't19', date: '2026-11-20', description: 'Dentist check-up', amount: 95, type: 'expense', category: 'health' },
    { id: 't20', date: '2026-11-21', description: 'Streaming — River TV', amount: 14.99, type: 'expense', category: 'fun' },
    { id: 't21', date: '2026-11-22', description: 'Fuel — Route 9 station', amount: 52.40, type: 'expense', category: 'transport' },
    { id: 't22', date: '2026-11-23', description: 'Green Mart weekly shop', amount: 119.75, type: 'expense', category: 'groceries' },
    { id: 't23', date: '2026-11-24', description: 'Birthday gift — Aunt May', amount: 38, type: 'expense', category: 'shopping' },
    { id: 't24', date: '2026-11-25', description: 'Freelance — flyer design', amount: 425, type: 'income', category: 'income' },
    { id: 't25', date: '2026-11-26', description: 'Thanksgiving groceries', amount: 96.40, type: 'expense', category: 'groceries' },
    { id: 't26', date: '2026-11-27', description: 'Lunch — Corner Bistro', amount: 41.60, type: 'expense', category: 'dining' }
  ],
  bills: [
    { id: 'b1', name: 'Rent — Maple Court', amount: 1650, due: '2026-12-01', paid: true, recurring: 'Monthly' },
    { id: 'b2', name: 'City power', amount: 118.40, due: '2026-12-03', paid: false, recurring: 'Monthly' },
    { id: 'b3', name: 'Internet — Fiberline', amount: 59, due: '2026-12-05', paid: false, recurring: 'Monthly' },
    { id: 'b4', name: 'Mobile — two lines', amount: 85, due: '2026-12-07', paid: false, recurring: 'Monthly' },
    { id: 'b5', name: 'Home insurance', amount: 96.25, due: '2026-12-10', paid: false, recurring: 'Monthly' },
    { id: 'b6', name: 'Water', amount: 42.10, due: '2026-12-12', paid: false, recurring: 'Monthly' },
    { id: 'b7', name: 'Car insurance', amount: 132, due: '2026-12-15', paid: false, recurring: 'Monthly' }
  ],
  goals: [
    { id: 'g1', name: 'Emergency fund', target: 6000, saved: 4250, note: 'Three months of essentials' },
    { id: 'g2', name: 'Summer holiday', target: 2400, saved: 980, note: 'Lake cabin, July 2027' },
    { id: 'g3', name: 'New laptop', target: 1200, saved: 640, note: 'For the freelance work' }
  ]
};

function loadBudget() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions)) return parsed;
    }
  } catch (err) {
    // A damaged save falls back to the seed instead of breaking the site.
  }
  return JSON.parse(JSON.stringify(SEED));
}

function saveBudget(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    // Private mode can refuse storage; the site still works in memory.
  }
}

function resetBudget() {
  window.localStorage.removeItem(STORAGE_KEY);
  return JSON.parse(JSON.stringify(SEED));
}

function money(amount) {
  return '$' + Number(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function categoryName(state, id) {
  const found = state.categories.find((c) => c.id === id);
  return found ? found.name : id;
}

function categoryColor(state, id) {
  const found = state.categories.find((c) => c.id === id);
  return found ? found.color : '#95a5a6';
}

function totalsFor(state) {
  let income = 0;
  let expenses = 0;
  for (const t of state.transactions) {
    if (t.type === 'income') income += t.amount;
    else expenses += t.amount;
  }
  return { income, expenses, balance: income - expenses };
}

function spentInCategory(state, categoryId) {
  let sum = 0;
  for (const t of state.transactions) {
    if (t.type === 'expense' && t.category === categoryId) sum += t.amount;
  }
  return sum;
}
