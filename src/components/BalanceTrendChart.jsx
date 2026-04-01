import EmptyPanel from "./EmptyPanel";
import { currency } from "../data/dashboard-data";

export default function BalanceTrendChart({ data }) {
  if (!data.length) {
    return (
      <section className="panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Time-based visualization</p>
            <h3>Balance Trend</h3>
          </div>
        </div>
        <EmptyPanel
          title="No trend data available"
          message="Add monthly balance values to display how the balance changes over time."
        />
      </section>
    );
  }

  const chartWidth = 520;
  const chartHeight = 220;
  const padding = 24;
  const maxValue = Math.max(...data.map((item) => item.value));
  const minValue = Math.min(...data.map((item) => item.value));
  const range = maxValue - minValue || 1;

  const points = data.map((item, index) => {
    const x =
      padding + (index * (chartWidth - padding * 2)) / (data.length - 1 || 1);
    const y =
      chartHeight -
      padding -
      ((item.value - minValue) / range) * (chartHeight - padding * 2);

    return { ...item, x, y };
  });

  const path = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Time-based visualization</p>
          <h3>Balance Trend</h3>
        </div>
        <span className="badge">Last 6 months</span>
      </div>

      <svg
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        className="trend-chart"
        role="img"
        aria-label="Balance trend over six months"
      >
        {[0, 1, 2, 3].map((step) => {
          const y = padding + (step * (chartHeight - padding * 2)) / 3;

          return (
            <line
              key={step}
              x1={padding}
              y1={y}
              x2={chartWidth - padding}
              y2={y}
              className="grid-line"
            />
          );
        })}

        <path d={path} className="trend-path" />

        {points.map((point) => (
          <g key={point.label}>
            <circle cx={point.x} cy={point.y} r="5" className="trend-dot" />
            <text
              x={point.x}
              y={chartHeight - 6}
              textAnchor="middle"
              className="axis-label"
            >
              {point.label}
            </text>
          </g>
        ))}
      </svg>

      <div className="chart-footer">
        <p>Lowest: {currency.format(minValue)}</p>
        <p>Highest: {currency.format(maxValue)}</p>
      </div>
    </section>
  );
}
