/**
 * Format number as Indian Rupee string
 * @param {number} amount
 * @returns {string}
 */
export const formatCurrency = (amount) =>
  "₹" + Math.abs(amount).toLocaleString("en-IN");

/**
 * Format date string to readable format
 * @param {string} dateStr
 * @returns {string}
 */
export const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};

/**
 * Get summary totals from transactions array
 * @param {Array} transactions
 * @returns {{ totalIncome, totalExpense, balance }}
 */
export const getSummary = (transactions) => {
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
  return { totalIncome, totalExpense, balance: totalIncome - totalExpense };
};

/**
 * Get spending grouped by category
 * @param {Array} transactions
 * @returns {Array<{cat, val}>}
 */
export const getSpendByCategory = (transactions) => {
  const map = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });
  return Object.entries(map)
    .sort((a, b) => b[1] - a[1])
    .map(([cat, val]) => ({ cat, val }));
};

/**
 * Apply filters and sorting to transactions
 * @param {Array} transactions
 * @param {Object} filters
 * @returns {Array}
 */
export const applyFilters = (transactions, filters) => {
  let result = transactions.filter((t) => {
    if (filters.type !== "all" && t.type !== filters.type) return false;
    if (filters.category !== "all" && t.category !== filters.category) return false;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (
        !t.desc.toLowerCase().includes(q) &&
        !t.category.toLowerCase().includes(q)
      )
        return false;
    }
    return true;
  });

  result = [...result].sort((a, b) => {
    const av = filters.sortField === "amount" ? a.amount : a[filters.sortField];
    const bv = filters.sortField === "amount" ? b.amount : b[filters.sortField];
    return filters.sortDir === "asc" ? (av > bv ? 1 : -1) : av < bv ? 1 : -1;
  });

  return result;
};

/**
 * Export data as CSV file download
 * @param {Array} transactions
 */
export const exportCSV = (transactions) => {
  const headers = ["Date", "Description", "Category", "Type", "Amount"];
  const rows = transactions.map((t) =>
    [t.date, t.desc, t.category, t.type, t.amount].join(",")
  );
  const csv = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "transactions.csv";
  a.click();
  URL.revokeObjectURL(url);
};

/**
 * Export data as JSON file download
 * @param {Array} transactions
 */
export const exportJSON = (transactions) => {
  const blob = new Blob([JSON.stringify(transactions, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "transactions.json";
  a.click();
  URL.revokeObjectURL(url);
};