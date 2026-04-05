import React from "react";
import { useSummary, useSpendByCategory } from "../../hooks/useFinance";
import { formatCurrency } from "../../utils/helpers";
import { CATEGORY_COLORS, MONTHLY_DATA } from "../../data/mockData";
import { ProgressBar } from "../ui/UI";
import "./Insights.css";

export default function Insights() {
  const { totalIncome, totalExpense } = useSummary();
  const spendByCat = useSpendByCategory();

  const topCat = spendByCat[0];
  const savingsRate = totalIncome > 0
    ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100) : 0;

  const lastMonth = MONTHLY_DATA[1];
  const thisMonth = MONTHLY_DATA[2];
  const expenseDiff = Math.round(
    ((thisMonth.expense - lastMonth.expense) / lastMonth.expense) * 100
  );

  return (
    <div className="insights-grid">
      {/* Top Category */}
      <div className="insight-card animate-fade">
        <div className="insight-card__icon">🏆</div>
        <div className="insight-card__label">Top Spending Category</div>
        <div
          className="insight-card__value"
          style={{ color: topCat ? CATEGORY_COLORS[topCat.cat] : "var(--text)" }}
        >
          {topCat ? topCat.cat : "—"}
        </div>
        <div className="insight-card__desc">
          {topCat
            ? `${formatCurrency(topCat.val)} spent — ${Math.round((topCat.val / totalExpense) * 100)}% of total expenses`
            : "No expense data available."}
        </div>
        {topCat && (
          <ProgressBar value={topCat.val} max={totalExpense} color={CATEGORY_COLORS[topCat.cat]} />
        )}
      </div>

      {/* Savings Rate */}
      <div className="insight-card animate-fade" style={{ animationDelay: "0.07s" }}>
        <div className="insight-card__icon">💰</div>
        <div className="insight-card__label">Savings Rate</div>
        <div
          className="insight-card__value"
          style={{ color: savingsRate >= 20 ? "var(--income)" : "var(--expense)" }}
        >
          {savingsRate}%
        </div>
        <div className="insight-card__desc">
          {savingsRate >= 20
            ? "You're saving above the recommended 20%. Keep it up!"
            : "Try to save at least 20% of your monthly income."}
        </div>
        <ProgressBar
          value={savingsRate}
          max={100}
          color={savingsRate >= 20 ? "var(--income)" : "var(--expense)"}
        />
      </div>

      {/* Monthly Comparison */}
      <div className="insight-card animate-fade" style={{ animationDelay: "0.14s" }}>
        <div className="insight-card__icon">📊</div>
        <div className="insight-card__label">Monthly Expense Change</div>
        <div
          className="insight-card__value"
          style={{ color: expenseDiff > 0 ? "var(--expense)" : "var(--income)" }}
        >
          {expenseDiff > 0 ? "+" : ""}{expenseDiff}%
        </div>
        <div className="insight-card__desc">
          March ({formatCurrency(thisMonth.expense)}) vs February ({formatCurrency(lastMonth.expense)}).
          Expenses are {expenseDiff > 0 ? "higher" : "lower"} this month.
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="insight-card animate-fade" style={{ animationDelay: "0.21s" }}>
        <div className="insight-card__icon">📋</div>
        <div className="insight-card__label">Category Breakdown</div>
        <div className="insight-card__value">{spendByCat.length} categories</div>
        <div className="insight-card__desc">Distribution of your spending</div>
        <div className="insight-bar-list">
          {spendByCat.slice(0, 5).map((d) => (
            <div key={d.cat} className="insight-bar-row">
              <span className="insight-bar-label">{d.cat}</span>
              <div className="insight-bar-track">
                <div
                  className="insight-bar-fill"
                  style={{
                    width: `${Math.round((d.val / totalExpense) * 100)}%`,
                    background: CATEGORY_COLORS[d.cat] || "#888",
                  }}
                />
              </div>
              <span className="insight-bar-pct">
                {Math.round((d.val / totalExpense) * 100)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}