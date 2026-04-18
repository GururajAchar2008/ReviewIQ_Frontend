import React from "react";
import Logo from "./Logo";

export default function NavBar({ activeView, onNavigate, navItems = [] }) {
  return (
    <header className="topbar">
      <button
        type="button"
        className="topbar-brand"
        onClick={() => onNavigate("home")}
      >
        <Logo size={32} />
        <div className="topbar-copy">
          <strong>ReviewIQ</strong>
          <small>AI Intelligence</small>
        </div>
      </button>

      <nav className="topbar-nav" aria-label="Primary">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`topbar-link ${activeView === item.id ? "active" : ""}`}
            onClick={() => onNavigate(item.id)}
            aria-current={activeView === item.id ? "page" : undefined}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
