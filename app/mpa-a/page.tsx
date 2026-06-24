"use client";

import React from "react";
import Sidebar from "@/components/Sidebar";

export default function MpaPageA() {
  return (
    <div className="layout-container">
      {/* Give the sidebar a view transition name to keep it persistent across full document reloads */}
      <div style={{ viewTransitionName: "sidebar-container" } as React.CSSProperties}>
        <Sidebar />
      </div>

      <main
        className="main-content"
        style={{ viewTransitionName: "mpa-main-area" } as React.CSSProperties}
      >
        <header className="header">
          <div className="header-title">Case 4: Cross-Document Transitions (MPA)</div>
        </header>

        <div className="content-body">
          <h1>🌐 Cross-Document View Transitions</h1>
          <p className="subtitle">
            Demonstrating native, browser-driven view transitions between two entirely separate HTML documents.
          </p>

          <div className="grid-2col">
            <div className="panel" style={{ background: "rgba(6, 182, 212, 0.05)", borderColor: "rgba(6, 182, 212, 0.2)" }}>
              <h2 className="panel-title" style={{ color: "var(--accent-secondary)" }}>🏠 MPA Page A</h2>
              <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem", lineHeight: "1.6" }}>
                You are currently on <strong>Page A</strong>. When you click the button below, the browser will perform a full-page navigation to Page B.
              </p>

              <div style={{ padding: "1.5rem", background: "var(--bg-tertiary)", borderRadius: "12px", marginBottom: "1.5rem" }}>
                <h3 style={{ fontSize: "1rem", fontWeight: "700", marginBottom: "0.5rem" }}>Notice:</h3>
                <ul style={{ paddingLeft: "1.25rem", color: "var(--text-secondary)", fontSize: "0.9rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  <li>We are using a standard HTML <code>&lt;a&gt;</code> anchor tag.</li>
                  <li>A full HTTP page request is triggered.</li>
                  <li>No client-side JavaScript router handles this click!</li>
                </ul>
              </div>

              {/* Native anchor tag to bypass Next.js client-side router */}
              <a href="/mpa-b" className="btn btn-primary">
                Navigate to Page B &rarr;
              </a>
            </div>

            <div className="tips-panel">
              <h3 className="tips-title">💡 VTA Case: `@view-transition` Rule</h3>

              <div className="tip-item">
                <strong>Native MPA Transitions:</strong> Chrome 126+ and Safari 18+ support view transitions between two distinct documents (Multi-Page Applications). No single-page app framework is required.
              </div>

              <div className="tip-item">
                <strong>The CSS Trigger:</strong> To enable this, both the source document and the destination document must include the following CSS rule in their global styles:
                <pre className="code-block" style={{ fontSize: "0.8rem", marginTop: "0.5rem" }}>
                  @view-transition &#123;{"\n"}
                  {"  "}navigation: auto;{"\n"}
                  &#125;
                </pre>
              </div>

              <div className="tip-item">
                <strong>Sidebar Persistence:</strong> Notice how the sidebar does not reload or flicker during navigation. Both Page A and Page B wraps their sidebar with <code>view-transition-name: sidebar-container</code>, causing the browser to morph it smoothly across the full document reload!
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
