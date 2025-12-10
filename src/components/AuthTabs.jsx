import { useState } from "react";

export default function AuthTabs({ tabs }) {
  const names = Object.keys(tabs);
  const [active, setActive] = useState(names[0]);

  return (
    <div className="auth-tabs">
      <div className="auth-tab-buttons">
        {names.map((n) => (
          <button
            key={n}
            className={`auth-tab-btn ${active === n ? "active" : ""}`}
            onClick={() => setActive(n)}
          >
            {n}
          </button>
        ))}
      </div>

      <div className="auth-tab-content">{tabs[active]}</div>
    </div>
  );
}
