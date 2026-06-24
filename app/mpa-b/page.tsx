"use client";

import React from "react";
import Sidebar from "@/components/Sidebar";

export default function MpaPageB() {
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
            <div className="panel" style={{ background: "rgba(236, 72, 153, 0.05)", borderColor: "rgba(236, 72, 153, 0.2)" }}>
              <h2 className="panel-title" style={{ color: "var(--accent-pink)" }}>🚀 MPA Page B</h2>
              <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem", lineHeight: "1.6" }}>
                You have successfully navigated to <strong>Page B</strong>! Notice the transition effect (cross-fade or layout shifts) that occurred during the full-page load.
              </p>

              <div style={{ padding: "1.5rem", background: "var(--bg-tertiary)", borderRadius: "12px", marginBottom: "1.5rem" }}>
                <h3 style={{ fontSize: "1rem", fontWeight: "700", marginBottom: "0.5rem" }}>Under the Hood:</h3>
                <ul style={{ paddingLeft: "1.25rem", color: "var(--text-secondary)", fontSize: "0.9rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  <li>The browser paused rendering Page B until the first print cycle.</li>
                  <li>It matched the sidebar and header layouts.</li>
                  <li>It automatically interpolated the differences in content.</li>
                </ul>
              </div>

              {/* Native anchor tag to bypass Next.js client-side router */}
              <a href="/mpa-a" className="btn btn-secondary">
                &larr; Return to Page A
              </a>
            </div>

            <div className="tips-panel">
              <h3 className="tips-title">💡 VTA Case: `@view-transition` Rule</h3>

              <div className="tip-item">
                <strong>Layout Morphing:</strong> The browser automatically detects changes in layout between pages. Since the content area has a slightly different border and accent colors, the browser interpolates the style modifications.
              </div>

              <div className="tip-item">
                <strong>Native Performance:</strong> Since the transition is handled by the browser directly, it is highly optimized and works even if the server takes time to respond (the browser holds the old page snapshot visible instead of showing a blank loading flash!).
              </div>

              <div className="tip-item">
                <strong>How to Customize:</strong> You can write custom animations in CSS for the cross-document pseudo-elements just like you do in single-page applications.
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
