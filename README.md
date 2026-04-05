# 💰 FinTrack — Finance Dashboard

A clean, interactive personal finance dashboard built with **React** and **vanilla CSS**. Designed to help users track income, expenses, and understand spending patterns — with role-based access control, dark/light mode, and data persistence.

> Built as a frontend assignment submission. No backend required — runs entirely on static/mock data with localStorage persistence.

---

## 🖼️ Preview

| Dark Mode | Light Mode |
|-----------|------------|
| ![Dark](https://placehold.co/600x360/0D0F12/C8F064?text=Dark+Mode) | ![Light](https://placehold.co/600x360/F2F0EC/5A7A0A?text=Light+Mode) |

---

## ✨ Features

### 📊 Dashboard Overview
- **Summary cards** — Total Balance, Income, and Expenses at a glance
- **Monthly bar chart** — Income vs Expenses comparison across 3 months
- **Donut chart** — Visual spending breakdown by category
- Staggered fade-in animations on load

### 💳 Transactions Section
- Full transaction table with **Date, Description, Category, Type, Amount**
- **Search** by description or category name
- **Filter** by type (Income / Expense) and category
- **Sort** by date, amount, or category (ascending / descending)
- **Add / Edit / Delete** transactions (Admin only)
- **Export** as CSV or JSON with one click
- Graceful empty state when no results match filters

### 🔐 Role-Based UI (RBAC)
| Feature | Admin | Viewer |
|---|---|---|
| View all data | ✅ | ✅ |
| Add transaction | ✅ | ❌ |
| Edit transaction | ✅ | ❌ |
| Delete transaction | ✅ | ❌ |
| Export data | ✅ | ✅ |

Switch roles via the dropdown in the top navigation bar.

### 🔍 Insights Section
- **Top spending category** with percentage of total spend
- **Savings rate** with visual indicator and health check (≥20% is healthy)
- **Month-over-month** expense comparison (Feb vs Mar)
- **Category breakdown** — horizontal progress bars for top 5 categories

### 🎨 UI / UX
- **Dark mode** (default) and **Light mode** — toggled via sun/moon button
- Fully **responsive** — collapses gracefully on tablets and mobile
- Smooth **CSS animations** (fade-in, scale-in, slide-in) on page transitions
- Accessible color system using CSS custom properties
- Custom scrollbar styling

### 💾 Data Persistence
- Transactions are saved to **localStorage** automatically on every change
- Data survives page refresh and browser restarts

---

## 🗂️ Project Structure

```
finance-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Topbar.jsx          # Top navigation bar
│   │   │   ├── Topbar.css
│   │   │   ├── Sidebar.jsx         # Left nav with mobile drawer
│   │   │   └── Sidebar.css
│   │   ├── dashboard/
│   │   │   ├── Overview.jsx        # Main dashboard page
│   │   │   ├── SummaryCards.jsx    # Balance / Income / Expense cards
│   │   │   ├── SummaryCards.css
│   │   │   ├── Charts.jsx          # Bar chart + Donut chart
│   │   │   └── Charts.css
│   │   ├── transactions/
│   │   │   ├── Transactions.jsx    # Transactions table + filters
│   │   │   ├── Transactions.css
│   │   │   └── TransactionModal.jsx # Add / Edit modal form
│   │   ├── insights/
│   │   │   ├── Insights.jsx        # Insights & analytics cards
│   │   │   └── Insights.css
│   │   └── ui/
│   │       ├── UI.jsx              # Reusable: Card, Button, Modal, EmptyState
│   │       └── UI.css
│   ├── context/
│   │   └── AppContext.jsx          # Global state via React Context
│   ├── data/
│   │   └── mockData.js             # Static transactions + chart data
│   ├── hooks/
│   │   └── useFinance.js           # Custom hooks: useSummary, useFilteredTransactions
│   ├── utils/
│   │   └── helpers.js              # formatCurrency, exportCSV, applyFilters, etc.
│   ├── styles/
│   │   └── globals.css             # CSS variables, reset, animations
│   ├── App.jsx                     # Root component + routing logic
│   ├── App.css
│   └── index.js
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js **v16+**
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/finance-dashboard.git
cd finance-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app will open at **http://localhost:3000**

### Build for Production

```bash
npm run build
```

Output goes to the `/build` folder — ready to deploy on Vercel, Netlify, or GitHub Pages.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| React Context API | Global state management |
| Vanilla CSS + CSS Variables | Styling and theming |
| localStorage | Client-side data persistence |
| Google Fonts (DM Serif Display + DM Sans) | Typography |
| SVG (hand-crafted) | Donut chart |
| CSS-only animations | Page transitions and micro-interactions |

> No external UI library, no charting library, no state management library. Everything is built from scratch.

---

## 🧠 Approach & Design Decisions

### State Management
Global state lives in a single React Context (`AppContext`). It holds transactions, active role, dark mode flag, active tab, and filter state. Derived values (summary totals, filtered list, spending breakdown) are computed with `useMemo` in custom hooks (`useFinance.js`), keeping components clean and re-renders minimal.

### Component Architecture
Each section (Overview, Transactions, Insights) is a self-contained feature folder. Reusable primitives (Button, Card, Modal, EmptyState, ProgressBar) live in `components/ui/` and are shared across features. Business logic stays in `utils/helpers.js` and custom hooks — components only handle rendering.

### Styling
Pure CSS with custom properties (`--bg`, `--surface`, `--accent`, etc.) that switch between dark and light values via a `data-theme` attribute on the `<html>` element. No Tailwind, no CSS-in-JS — just well-scoped class names per component file.

### RBAC Simulation
Role is stored in Context as a simple string (`"admin"` or `"viewer"`). An `isAdmin` boolean derived from it is passed wherever gating is needed. UI elements (Add, Edit, Delete buttons) conditionally render based on this flag. No routing changes — just conditional rendering.

### Charts
Both charts are built without any charting library. The bar chart uses CSS `height` on `<div>` elements. The donut chart is hand-crafted SVG using arc path calculations. This keeps the bundle lean and gives full visual control.

---

## 📦 Mock Data

The app ships with **34 realistic transactions** across 3 months (January–March 2024), covering 10 categories: Food, Transport, Shopping, Health, Entertainment, Salary, Freelance, Utilities, Rent, Investment.

Data is pre-loaded from `src/data/mockData.js` on first load and synced to localStorage on every change. Clearing localStorage resets to the original mock data on next load.

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|---|---|
| > 900px | Full sidebar + multi-column grids |
| 768px – 900px | Sidebar hidden, 2-column cards, stacked charts |
| < 600px | Single column, hamburger menu drawer |

---

## 🔮 Possible Enhancements

- [ ] Date range filter for transactions
- [ ] Pagination or infinite scroll for large transaction lists
- [ ] Real API integration (mock API via `json-server` or `msw`)
- [ ] Animated line chart for balance trend over time
- [ ] Budget limits per category with alert indicators
- [ ] Multi-currency support
- [ ] Unit tests with React Testing Library

---

## 📄 License

MIT — free to use, modify, and distribute.

---

## 👤 Author

Built with care as a frontend evaluation submission.  
Feel free to reach out with questions or feedback.
