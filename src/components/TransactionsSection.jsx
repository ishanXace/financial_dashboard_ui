import { useDashboard } from "../dashboard-context";
import { currency, dateFormatter, roleDetails } from "../data/dashboard-data";
import EmptyPanel from "./EmptyPanel";
import LoadingPanel from "./LoadingPanel";

export default function TransactionsSection() {
  const {
    role,
    isLoading,
    filters,
    groupedTransactions,
    categories,
    setFilter,
    addTransaction,
    editTransaction,
  } = useDashboard();

  function exportTransactions(format) {
    const flatTransactions = groupedTransactions.flatMap((group) => group.items);

    if (!flatTransactions.length) {
      return;
    }

    const content =
      format === "json"
        ? JSON.stringify(flatTransactions, null, 2)
        : [
            "date,category,type,amount",
            ...flatTransactions.map((transaction) =>
              [
                transaction.date,
                transaction.category,
                transaction.type,
                transaction.amount,
              ].join(",")
            ),
          ].join("\n");

    const blob = new Blob([content], {
      type: format === "json" ? "application/json" : "text/csv;charset=utf-8;",
    });
    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = `transactions-export.${format}`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  return (
    <section className="panel transactions-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Transactions section</p>
          <h3>Recent Transactions</h3>
        </div>
        <div className="panel-actions">
          <span className="badge">
            {groupedTransactions.reduce(
              (count, group) => count + group.items.length,
              0
            )}{" "}
            shown
          </span>
          <button
            className="ghost-button"
            type="button"
            onClick={() => exportTransactions("csv")}
          >
            Export CSV
          </button>
          <button
            className="ghost-button"
            type="button"
            onClick={() => exportTransactions("json")}
          >
            Export JSON
          </button>
          {role === "admin" ? (
            <button className="action-button" type="button" onClick={addTransaction}>
              Add transaction
            </button>
          ) : null}
        </div>
      </div>

      <div className={`role-callout ${role}`}>
        <strong>{roleDetails[role].label} mode</strong>
        <p>{roleDetails[role].message}</p>
      </div>

      <div className="transactions-toolbar">
        <label className="field-group">
          <span>Search</span>
          <input
            type="text"
            placeholder="Search by category or type"
            value={filters.searchTerm}
            onChange={(event) => setFilter("searchTerm", event.target.value)}
          />
        </label>

        <label className="field-group">
          <span>Type</span>
          <select
            value={filters.typeFilter}
            onChange={(event) => setFilter("typeFilter", event.target.value)}
          >
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>

        <label className="field-group">
          <span>Category</span>
          <select
            value={filters.categoryFilter}
            onChange={(event) => setFilter("categoryFilter", event.target.value)}
          >
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="field-group">
          <span>Sort</span>
          <select
            value={filters.sortOrder}
            onChange={(event) => setFilter("sortOrder", event.target.value)}
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="highest">Highest amount</option>
            <option value="lowest">Lowest amount</option>
          </select>
        </label>

        <label className="field-group">
          <span>Group by</span>
          <select
            value={filters.groupBy}
            onChange={(event) => setFilter("groupBy", event.target.value)}
          >
            <option value="none">No grouping</option>
            <option value="category">Category</option>
            <option value="type">Type</option>
          </select>
        </label>
      </div>

      {isLoading ? (
        <LoadingPanel />
      ) : groupedTransactions.some((group) => group.items.length > 0) ? (
        <div className="transactions-table-wrapper">
          {groupedTransactions.map((group) => (
            <div className="group-block" key={group.label}>
              {filters.groupBy !== "none" ? (
                <div className="group-header">
                  <strong>{group.label}</strong>
                  <span>{group.items.length} transactions</span>
                </div>
              ) : null}

              <table className="transactions-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Category</th>
                    <th>Type</th>
                    <th>Amount</th>
                    {role === "admin" ? <th>Actions</th> : null}
                  </tr>
                </thead>
                <tbody>
                  {group.items.map((transaction) => (
                    <tr key={transaction.id}>
                      <td>{dateFormatter.format(new Date(transaction.date))}</td>
                      <td>{transaction.category}</td>
                      <td>
                        <span className={`type-pill ${transaction.type}`}>
                          {transaction.type}
                        </span>
                      </td>
                      <td
                        className={
                          transaction.type === "income"
                            ? "amount income-text"
                            : "amount expense-text"
                        }
                      >
                        {transaction.type === "income" ? "+" : "-"}
                        {currency.format(transaction.amount)}
                      </td>
                      {role === "admin" ? (
                        <td className="actions-cell">
                          <button
                            className="table-button"
                            type="button"
                            onClick={() => editTransaction(transaction)}
                          >
                            Edit
                          </button>
                        </td>
                      ) : null}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      ) : (
        <EmptyPanel
          title="No transactions to display"
          message="Try adjusting the filters, or add a transaction in admin mode to populate this section."
        />
      )}
    </section>
  );
}
