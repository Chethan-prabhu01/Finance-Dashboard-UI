import React from "react";
import { useSpendByCategory } from "../../hooks/useFinance";
import { formatCurrency } from "../../utils/helpers";
import { MONTHLY_DATA, CATEGORY_COLORS } from "../../data/mockData";
import "./Charts.css";

/* ─── BAR CHART ─── */
function BarChart() {
  const max = Math.max(...MONTHLY_DATA.flatMap((d) => [d.income, d.expense]));

  return (
    <div>
      <div className="bar-chart">
        {MONTHLY_DATA.map((d) => (
          <div key={d.month} className="bar-group">
            <div className="bar-group__bars">
              <div
                className="bar bar--income"
                style={{ height: (d.income / max) * 130 }}
                title={`Income: ${formatCurrency(d.income)}`}
              />
              <div
                className="bar bar--expense"
                style={{ height: (d.expense / max) * 130 }}
                title={`Expense: ${formatCurrency(d.expense)}`}
              />
            </div>
            <span className="bar-group__label">{d.month}</span>
          </div>
        ))}
      </div>

      <div className="bar-legend">
        <span className="legend-item">
          <span className="legend-dot" style={{ background: "var(--income)" }} />
          Income
        </span>
        <span className="legend-item">
          <span className="legend-dot" style={{ background: "var(--expense)" }} />
          Expense
        </span>
      </div>
    </div>
  );
}

/* ─── DONUT CHART (SVG) ─── */
function DonutChart({ data }) {
  const total = data.reduce((s, d) => s + d.val, 0);
  let cumulative = 0;
  const r = 55, cx = 65, cy = 65, sw = 18;

  const segments = data.slice(0, 6).map((d) => {
    const pct = d.val / total;
    const start = cumulative * 2 * Math.PI - Math.PI / 2;
    cumulative += pct;
    const end = cumulative * 2 * Math.PI - Math.PI / 2;
    const x1 = cx + r * Math.cos(start), y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end),   y2 = cy + r * Math.sin(end);
    return {
      path: `M ${x1} ${y1} A ${r} ${r} 0 ${pct > 0.5 ? 1 : 0} 1 ${x2} ${y2}`,
      color: CATEGORY_COLORS[d.cat] || "#888",
    };
  });

  return (
    <div className="donut-wrap">
      <svg width="130" height="130" viewBox="0 0 130 130">
        {segments.map((s, i) => (
          <path
            key={i}
            d={s.path}
            fill="none"
            stroke={s.color}
            strokeWidth={sw}
            strokeLinecap="butt"
          />
        ))}
        <circle cx={cx} cy={cy} r={r - sw / 2 - 2} fill="var(--surface)" />
        <text x={cx} y={cy - 5} textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontFamily="DM Sans" fontWeight="600">Total</text>
        <text x={cx} y={cy + 9} textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="DM Sans">spend</text>
      </svg>

      <div className="donut-list">
        {data.slice(0, 5).map((d) => (
          <div key={d.cat} className="donut-row">
            <span className="donut-cat">
              <span className="donut-swatch" style={{ background: CATEGORY_COLORS[d.cat] || "#888" }} />
              {d.cat}
            </span>
            <span className="donut-amount">{formatCurrency(d.val)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── CHARTS ROW ─── */
export default function Charts() {
  const spendByCat = useSpendByCategory();

  return (
    <div className="charts-row">
      <div className="chart-card animate-fade" style={{ animationDelay: "0.1s" }}>
        <div className="chart-card__header">
          <div>
            <div className="chart-card__title">Monthly Income vs Expenses</div>
            <div className="chart-card__sub">Last 3 months comparison</div>
          </div>
        </div>
        <BarChart />
      </div>

      <div className="chart-card animate-fade" style={{ animationDelay: "0.18s" }}>
        <div className="chart-card__header">
          <div className="chart-card__title">Spending Breakdown</div>
        </div>
        {spendByCat.length === 0 ? (
          <p style={{ color: "var(--text-muted)", fontSize: 13 }}>No expense data yet.</p>
        ) : (
          <DonutChart data={spendByCat} />
        )}
      </div>
    </div>
  );
}