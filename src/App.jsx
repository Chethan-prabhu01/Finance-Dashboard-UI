import React, { useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import Topbar from "./components/layout/Topbar";
import Sidebar from "./components/layout/Sidebar";
import Overview from "./components/dashboard/Overview";
import Transactions from "./components/transactions/Transactions";
import Insights from "./components/insights/Insights";
import "./styles/globals.css";
import "./App.css";

const PAGE_TITLES = {
  overview:     { title: "Overview",     sub: "Your financial summary at a glance" },
  transactions: { title: "Transactions", sub: "Browse, filter and manage all activity" },
  insights:     { title: "Insights",     sub: "Understand your spending patterns" },
};

function Dashboard() {
  const { activeTab } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const page = PAGE_TITLES[activeTab];

  const renderPage = () => {
    if (activeTab === "overview")     return <Overview />;
    if (activeTab === "transactions") return <Transactions />;
    if (activeTab === "insights")     return <Insights />;
    return null;
  };

  return (
    <div className="app-layout">
      <Topbar onMenuToggle={() => setSidebarOpen((o) => !o)} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="app-content">
        <div className="page-header">
          <h1>{page.title}</h1>
          <p>{page.sub}</p>
        </div>
        {renderPage()}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  );
}