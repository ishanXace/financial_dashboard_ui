import EmptyPanel from "./EmptyPanel";
import { currency } from "../data/dashboard-data";

export default function InsightsSection({
  spendingData,
  trendData,
  transactionData,
}) {
  if (!spendingData.length || trendData.length < 2 || !transactionData.length) {
    return (
      <section className="panel insights-panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Insights section</p>
            <h3>Smart Highlights</h3>
          </div>
        </div>
        <EmptyPanel
          title="Not enough data for insights"
          message="Insights appear once the dashboard has enough transaction, category, and month-over-month data."
        />
      </section>
    );
  }

  const topSpendingCategory = spendingData.reduce((highest, current) =>
    current.value > highest.value ? current : highest
  );

  const currentMonth = trendData[trendData.length - 1];
  const previousMonth = trendData[trendData.length - 2];
  const monthlyDifference = currentMonth.value - previousMonth.value;

  const expenseTransactions = transactionData.filter(
    (transaction) => transaction.type === "expense"
  );
  const incomeTransactions = transactionData.filter(
    (transaction) => transaction.type === "income"
  );

  const totalExpenses = expenseTransactions.reduce(
    (sum, transaction) => sum + transaction.amount,
    0
  );
  const totalIncome = incomeTransactions.reduce(
    (sum, transaction) => sum + transaction.amount,
    0
  );

  const insightCards = [
    {
      title: "Highest spending category",
      value: topSpendingCategory.label,
      description: `${currency.format(
        topSpendingCategory.value
      )} spent, making it the largest share of current expenses.`,
    },
    {
      title: "Monthly comparison",
      value: `${monthlyDifference >= 0 ? "+" : "-"}${currency.format(
        Math.abs(monthlyDifference)
      )}`,
      description: `Balance moved from ${currency.format(
        previousMonth.value
      )} in ${previousMonth.label} to ${currency.format(currentMonth.value)} in ${
        currentMonth.label
      }.`,
    },
    {
      title: "Useful observation",
      value:
        totalIncome > totalExpenses ? "Income is ahead" : "Expenses are ahead",
      description:
        totalIncome > totalExpenses
          ? `Income transactions total ${currency.format(
              totalIncome
            )}, which is higher than expense transactions at ${currency.format(
              totalExpenses
            )}.`
          : `Expense transactions total ${currency.format(
              totalExpenses
            )}, which is higher than income transactions at ${currency.format(
              totalIncome
            )}.`,
    },
  ];

  return (
    <section className="panel insights-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Insights section</p>
          <h3>Smart Highlights</h3>
        </div>
        <span className="badge">3 insights</span>
      </div>

      <div className="insights-grid">
        {insightCards.map((insight) => (
          <article className="insight-card" key={insight.title}>
            <p className="insight-title">{insight.title}</p>
            <h4>{insight.value}</h4>
            <p className="insight-copy">{insight.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
