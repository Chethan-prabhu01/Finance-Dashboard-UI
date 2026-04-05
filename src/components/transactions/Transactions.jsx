import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { useFilteredTransactions } from "../../hooks/useFinance";
import { formatCurrency, formatDate, exportCSV, exportJSON } from "../../utils/helpers";
import { CATEGORIES, CATEGORY_COLORS } from "../../data/mockData";
import { Button, EmptyState } from "../ui/UI";
import TransactionModal from "./TransactionModel";
import "./Transactions.css";

export default function Transactions() {
  const { filters, updateFilter, deleteTransaction, isAdmin } = useApp();
  const filtered = useFilteredTransactions();
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);

  const toggleSort = (field) => {
    if (filters.sortField === field) {
      updateFilter("sortDir", filters.sortDir === "asc" ? "desc" : "asc");
    } else {
      updateFilter("sortField", field);
      updateFilter("sortDir", "desc");
    }
  };

  const sortIcon = (field) => {
    if (filters.sortField !== field) return "";
    return filters.sortDir === "asc" ? " ↑" : " ↓";
  };

  const handleEdit = (txn) => {
    setEditData(txn);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditData(null);
  };

  return (
    <>
      <div className="txn-section">
        {/* Header */}
        <div className="txn-header">
          <div className="txn-header__left">
            <h2>Transactions</h2>
            <p>{filtered.length} records found</p>
          </div>
          <div className="txn-header__actions">
            <Button variant="secondary" size="sm" onClick={() => exportCSV(filtered)}>
              ↓ CSV
            </Button>
            <Button variant="secondary" size="sm" onClick={() => exportJSON(filtered)}>
              ↓ JSON
            </Button>
            {isAdmin && (
              <Button variant="primary" size="sm" onClick={() => setShowModal(true)}>
                + Add
              </Button>
            )}
          </div>
        </div>

        {/* Filter Bar */}
        <div className="filter-bar">
          <div className="search-wrap">
            <span className="search-icon">⌕</span>
            <input
              className="search-input"
              placeholder="Search transactions..."
              value={filters.search}
              onChange={(e) => updateFilter("search", e.target.value)}
            />
          </div>

          <select
            className="filter-select"
            value={filters.type}
            onChange={(e) => updateFilter("type", e.target.value)}
          >
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <select
            className="filter-select"
            value={filters.category}
            onChange={(e) => updateFilter("category", e.target.value)}
          >
            <option value="all">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Sort Row */}
        <div className="sort-row">
          <span style={{ fontSize: 11, color: "var(--text-muted)", alignSelf: "center" }}>Sort by:</span>
          {["date", "amount", "category"].map((field) => (
            <button
              key={field}
              className={`sort-btn${filters.sortField === field ? " active" : ""}`}
              onClick={() => toggleSort(field)}
            >
              {field.charAt(0).toUpperCase() + field.slice(1)}{sortIcon(field)}
            </button>
          ))}
        </div>

        {/* Table */}
        {filtered.length === 0 ? (
          <EmptyState
            icon="◎"
            title="No transactions found"
            desc="Try adjusting your search or filters."
          />
        ) : (
          <div className="txn-table-wrap">
            <table className="txn-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Type</th>
                  <th>Amount</th>
                  {isAdmin && <th></th>}
                </tr>
              </thead>
              <tbody>
                {filtered.map((t) => (
                  <tr key={t.id}>
                    <td className="td-muted">{formatDate(t.date)}</td>
                    <td>{t.desc}</td>
                    <td>
                      <span
                        className="cat-pill"
                        style={{
                          background: (CATEGORY_COLORS[t.category] || "#888") + "22",
                          color: CATEGORY_COLORS[t.category] || "#888",
                        }}
                      >
                        {t.category}
                      </span>
                    </td>
                    <td className="td-muted" style={{ textTransform: "capitalize" }}>{t.type}</td>
                    <td className={t.type === "income" ? "amount-income" : "amount-expense"}>
                      {t.type === "income" ? "+" : "−"}{formatCurrency(t.amount)}
                    </td>
                    {isAdmin && (
                      <td>
                        <div className="row-actions">
                          <Button variant="ghost" size="sm" onClick={() => handleEdit(t)}>✏</Button>
                          <Button variant="danger" size="sm" onClick={() => deleteTransaction(t.id)}>✕</Button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="results-info">
          Showing {filtered.length} transaction{filtered.length !== 1 ? "s" : ""}
        </div>
      </div>

      {showModal && (
        <TransactionModal editData={editData} onClose={handleCloseModal} />
      )}
    </>
  );
}