import { currency } from "../data/dashboard-data";

export default function SummaryCard({ title, amount, note, tone }) {
  return (
    <article className={`summary-card ${tone}`}>
      <p className="card-label">{title}</p>
      <h2>{currency.format(amount)}</h2>
      <p className="card-note">{note}</p>
    </article>
  );
}
