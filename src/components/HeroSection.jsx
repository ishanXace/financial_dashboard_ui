import { roleDetails } from "../data/dashboard-data";

export default function HeroSection({
  role,
  theme,
  setRole,
  toggleTheme,
}) {
  return (
    <section className="hero">
      <div>
        <p className="hero-kicker">Personal finance dashboard</p>
        <h1>See your money clearly, without extra clutter.</h1>
        <p className="hero-copy">
          This overview brings together your balance, cash flow, and category
          spending so a user can understand their financial activity at a glance.
        </p>
      </div>
      <div className="hero-chip role-chip">
        <button
          className={`theme-toggle ${theme}`}
          type="button"
          onClick={toggleTheme}
          aria-label={
            theme === "light" ? "Switch to dark mode" : "Switch to light mode"
          }
        >
          <span className="theme-toggle-track" aria-hidden="true">
            <span className="theme-toggle-stars" />
            <span className="theme-toggle-cloud" />
            <span className="theme-toggle-thumb">
              {theme === "light" ? "☀" : "☾"}
            </span>
          </span>
          <span className="theme-toggle-label">
            {theme === "light" ? "Light mode" : "Dark mode"}
          </span>
        </button>
        <label className="field-group role-switcher">
          <span>Role demo</span>
          <select value={role} onChange={(event) => setRole(event.target.value)}>
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </label>
        <strong>{roleDetails[role].label} active</strong>
        <small>{roleDetails[role].message}</small>
      </div>
    </section>
  );
}
