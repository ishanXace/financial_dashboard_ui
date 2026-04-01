export default function LoadingPanel() {
  return (
    <div className="loading-panel" aria-live="polite">
      <span className="loading-dot" />
      <p>Loading dashboard data from mock API...</p>
    </div>
  );
}
