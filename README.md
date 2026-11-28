# Bennett Budget — Household Budget Site

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/abitaceng2221-cmyk/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/abitaceng2221-cmyk/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

Entry for the make.fun bounty [Make the best household budget site](https://make.fun/bounty/best-household-budget-site-20261126-1457).

Bennett Budget is a working household budget site for the Bennett household,
November 2026. It runs entirely from static files in `app/` — no build step,
no network, no account. Open `app/index.html` in a browser and it works.

What it does:

- **Dashboard** — income, spending, balance and savings rate at a glance,
  spending by category as a bar chart and a donut, recent transactions and
  upcoming bills.
- **Transactions** — a full income/expense ledger. Add, edit and delete
  transactions; filter by text, category or type.
- **Budgets** — a monthly limit per category with a progress bar that fills
  as you spend, and a warning when a category goes over.
- **Bills** — upcoming bills with due dates; mark a bill paid and it moves
  to the paid list. Add your own bills too.
- **Goals** — savings goals with progress toward a target; add savings and
  start new goals.

Everything is saved in the browser's localStorage, so changes survive a
reload. The site ships with realistic November demo data so every section
shows real figures on first load; a "Reset demo data" button in the footer
restores it.

## Run

Serve `app/` with any static server, or open `app/index.html` directly:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library.
