import React from "react";

export default function Panel({
  title,
  subtitle,
  actions,
  children,
  className = "",
}) {
  return (
    <section className={`panel ${className}`.trim()}>
      <div className="panel-head">
        <div className="substack">
          <h3>{title}</h3>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
        {actions ? <div>{actions}</div> : null}
      </div>
      {children}
    </section>
  );
}
