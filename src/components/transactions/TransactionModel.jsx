import React, { useState } from "react";
import { Modal, Button } from "../ui/UI";
import { useApp } from "../../context/AppContext";
import { CATEGORIES } from "../../data/mockData";

const EMPTY_FORM = {
  date: new Date().toISOString().slice(0, 10),
  desc: "",
  amount: "",
  category: "Food",
  type: "expense",
};

export default function TransactionModal({ editData, onClose }) {
  const { addTransaction, updateTransaction } = useApp();
  const isEdit = Boolean(editData);
  const [form, setForm] = useState(isEdit ? { ...editData, amount: String(editData.amount) } : EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.desc.trim()) e.desc = "Required";
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) e.amount = "Enter valid amount";
    if (!form.date) e.date = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const txn = { ...form, amount: parseFloat(form.amount) };
    if (isEdit) {
      updateTransaction(editData.id, txn);
    } else {
      addTransaction(txn);
    }
    onClose();
  };

  return (
    <Modal title={isEdit ? "Edit Transaction" : "Add Transaction"} onClose={onClose}>
      <div className="modal__form-grid">
        <div className={`form-field full`}>
          <label className="form-label">Description</label>
          <input
            className="form-input"
            value={form.desc}
            onChange={(e) => set("desc", e.target.value)}
            placeholder="e.g. Grocery run"
          />
          {errors.desc && <span style={{ fontSize: 11, color: "var(--expense)" }}>{errors.desc}</span>}
        </div>

        <div className="form-field">
          <label className="form-label">Amount (₹)</label>
          <input
            className="form-input"
            type="number"
            min="0"
            value={form.amount}
            onChange={(e) => set("amount", e.target.value)}
            placeholder="0"
          />
          {errors.amount && <span style={{ fontSize: 11, color: "var(--expense)" }}>{errors.amount}</span>}
        </div>

        <div className="form-field">
          <label className="form-label">Date</label>
          <input
            className="form-input"
            type="date"
            value={form.date}
            onChange={(e) => set("date", e.target.value)}
          />
          {errors.date && <span style={{ fontSize: 11, color: "var(--expense)" }}>{errors.date}</span>}
        </div>

        <div className="form-field">
          <label className="form-label">Category</label>
          <select className="form-input" value={form.category} onChange={(e) => set("category", e.target.value)}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div className="form-field">
          <label className="form-label">Type</label>
          <select className="form-input" value={form.type} onChange={(e) => set("type", e.target.value)}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>
      </div>

      <div className="modal__actions">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button variant="primary" onClick={handleSubmit}>
          {isEdit ? "Save changes" : "Add transaction"}
        </Button>
      </div>
    </Modal>
  );
}