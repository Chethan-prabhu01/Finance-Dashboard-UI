import React, { createContext, useContext, useState, useEffect } from "react";
import { INITIAL_TRANSACTIONS, ROLES } from "../data/mockData";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem("fd_transactions");
      return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
    } catch {
      return INITIAL_TRANSACTIONS;
    }
  });

  const [role, setRole] = useState(ROLES.ADMIN);
  const [darkMode, setDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  // Filters state
  const [filters, setFilters] = useState({
    search: "",
    type: "all",
    category: "all",
    sortField: "date",
    sortDir: "desc",
  });

  useEffect(() => {
    localStorage.setItem("fd_transactions", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const addTransaction = (txn) => {
    setTransactions((prev) => [{ ...txn, id: Date.now() }, ...prev]);
  };

  const updateTransaction = (id, updated) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updated } : t))
    );
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const isAdmin = role === ROLES.ADMIN;

  return (
    <AppContext.Provider
      value={{
        transactions,
        role,
        setRole,
        darkMode,
        setDarkMode,
        activeTab,
        setActiveTab,
        filters,
        updateFilter,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        isAdmin,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}