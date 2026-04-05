import React from "react";
import { useSummary } from "../../hooks/useFinance";
import { formatCurrency } from "../../utils/helpers";
import "./SummaryCards.css";

const CARDS = [
  {
    key: "balance",
    label: "Total Balance",
    icon: "◈",
    sub: "Net position",
    variant: "balance",
  },
  {
    key: "totalIncome",
    label: "Total Income",
    icon: "↑",
    sub: "All credits",
    variant: "income",
  },
  {
    key: "totalExpense",
    label: "Total Expenses",
    icon: "↓",
    sub: "All debits",
    variant: "expense",
  },
];

export default function SummaryCards() {
  const summary = useSummary();

  return (
    <div className="summary-cards">
      {CARDS.map((card, i) => (
        <div
          key={card.key}
          className={`summary-card summary-card--${card.variant} animate-fade`}
          style={{ animationDelay: `${i * 0.07}s` }}
        >
          <div className="summary-card__icon">{card.icon}</div>
          <div className="summary-card__label">{card.label}</div>
          <div className="summary-card__value">
            {formatCurrency(summary[card.key])}
          </div>
          <div className="summary-card__sub">{card.sub}</div>
        </div>
      ))}
    </div>
  );
}