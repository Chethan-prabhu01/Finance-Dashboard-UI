import { useMemo } from "react";
import { useApp } from "../context/AppContext";
import {
  getSummary,
  getSpendByCategory,
  applyFilters,
} from "../utils/helpers";

/**
 * Derived financial summary
 */
export function useSummary() {
  const { transactions } = useApp();
  return useMemo(() => getSummary(transactions), [transactions]);
}

/**
 * Spending breakdown by category
 */
export function useSpendByCategory() {
  const { transactions } = useApp();
  return useMemo(() => getSpendByCategory(transactions), [transactions]);
}

/**
 * Filtered + sorted transactions
 */
export function useFilteredTransactions() {
  const { transactions, filters } = useApp();
  return useMemo(
    () => applyFilters(transactions, filters),
    [transactions, filters]
  );
}