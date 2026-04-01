export default function EmptyPanel({ title, message, compact = false }) {
  return (
    <div className={`empty-panel ${compact ? "compact" : ""}`}>
      <strong>{title}</strong>
      <p>{message}</p>
    </div>
  );
}
