import EmptyPanel from "./EmptyPanel";
import { currency } from "../data/dashboard-data";

export default function SpendingBreakdownChart({ data }) {
  if (!data.length) {
    return (
      <section className="panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Categorical visualization</p>
            <h3>Spending Breakdown</h3>
          </div>
        </div>
        <EmptyPanel
          title="No category data available"
          message="Spending categories will appear here once expense data is available."
        />
      </section>
    );
  }

  const total = data.reduce((sum, item) => sum + item.value, 0);
  let runningOffset = 0;

  const segments = data.map((item) => {
    const percentage = item.value / total;
    const start = runningOffset * 100;
    const size = percentage * 100;
    runningOffset += percentage;

    return {
      ...item,
      percentage,
      gradient: `${item.color} ${start}% ${start + size}%`,
    };
  });

  const donutBackground = `conic-gradient(${segments
    .map((segment) => segment.gradient)
    .join(", ")})`;

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Categorical visualization</p>
          <h3>Spending Breakdown</h3>
        </div>
        <span className="badge">By category</span>
      </div>

      <div className="breakdown-layout">
        <div className="donut-wrapper">
          <div className="donut-chart" style={{ background: donutBackground }}>
            <div className="donut-center">
              <span>Total</span>
              <strong>{currency.format(total)}</strong>
            </div>
          </div>
        </div>

        <div className="legend-list">
          {segments.map((item) => (
            <div className="legend-item" key={item.label}>
              <span
                className="legend-swatch"
                style={{ backgroundColor: item.color }}
                aria-hidden="true"
              />
              <div>
                <p>{item.label}</p>
                <small>
                  {currency.format(item.value)} ({Math.round(item.percentage * 100)}%)
                </small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
