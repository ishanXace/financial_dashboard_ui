import { useDashboard } from "./dashboard-context";
import {
  balanceTrend,
  spendingBreakdown,
  summaryCards,
} from "./data/dashboard-data";
import BalanceTrendChart from "./components/BalanceTrendChart";
import HeroSection from "./components/HeroSection";
import InsightsSection from "./components/InsightsSection";
import SpendingBreakdownChart from "./components/SpendingBreakdownChart";
import SummaryCard from "./components/SummaryCard";
import TransactionsSection from "./components/TransactionsSection";

export default function App() {
  const { role, theme, isLoading, setRole, toggleTheme, transactions } =
    useDashboard();

  return (
    <main className="dashboard-shell">
      <HeroSection
        role={role}
        theme={theme}
        setRole={setRole}
        toggleTheme={toggleTheme}
      />

      <section className="summary-grid">
        {summaryCards.map((card) => (
          <SummaryCard key={card.title} {...card} />
        ))}
      </section>

      <section className="chart-grid">
        <BalanceTrendChart data={isLoading ? [] : balanceTrend} />
        <SpendingBreakdownChart data={isLoading ? [] : spendingBreakdown} />
      </section>

      <TransactionsSection />

      <InsightsSection
        spendingData={isLoading ? [] : spendingBreakdown}
        trendData={isLoading ? [] : balanceTrend}
        transactionData={transactions}
      />
    </main>
  );
}
