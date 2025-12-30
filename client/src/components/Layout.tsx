import React from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>EVE ESI Client</h1>
          <small>React + TypeScript</small>
        </div>
      </header>

      <div className="card">{children}</div>
    </div>
  );
}
