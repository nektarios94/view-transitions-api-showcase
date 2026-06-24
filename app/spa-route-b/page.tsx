"use client";

import React from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import { useVta } from "@/components/VtaProvider";

export default function SpaRouteB() {
  const { routeTransitionStyle, setRouteTransitionStyle } = useVta();

  const transitionClass =
    routeTransitionStyle === "fade" ? "route-fade-transition" : "route-slide-transition";

  return (
    <div className="layout-container">
      {/* Give the sidebar a view transition name to keep it persistent */}
      <div style={{ viewTransitionName: "sidebar-container" } as React.CSSProperties}>
        <Sidebar />
      </div>

      <main className="main-content">
        <header className="header">
          <div className="header-title">Case 5: SPA Client Route Transitions</div>
        </header>

        <div className="content-body">
          <h1>⚡ Client-Side Router View Transitions</h1>
          <p className="subtitle">
            Demonstrating how view transitions work seamlessly with client-side SPA routing (Next.js App Router).
          </p>

          <div className="grid-2col">
            <div className="panel" style={{ background: "rgba(139, 92, 246, 0.05)", borderColor: "rgba(139, 92, 246, 0.2)" }}>
              <h2 className="panel-title" style={{ color: "var(--accent-primary)" }}>⚡ SPA Route B</h2>

              {/* Dynamic animation configuration */}
              <div
                className={transitionClass}
                style={{
                  viewTransitionName: "route-content",
                  background: "var(--bg-tertiary)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "12px",
                  padding: "2rem",
                  marginBottom: "2rem",
                  textAlign: "center",
                } as React.CSSProperties}
              >
                <h3 style={{ fontSize: "1.25rem", fontWeight: "700", marginBottom: "0.5rem" }}>
                  Active Transition Container
                </h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
                  This box is assigned <code>view-transition-name: route-content</code>.
                  It will transition using the <strong>{routeTransitionStyle.toUpperCase()}</strong> effect.
                </p>
              </div>

              <div style={{ marginBottom: "2rem" }}>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "700", color: "var(--text-secondary)", marginBottom: "0.5rem" }}>
                  Select Routing Transition Style:
                </label>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  {(["fade", "slide"] as const).map((style) => (
                    <button
                      key={style}
                      className="btn btn-secondary"
                      onClick={() => setRouteTransitionStyle(style)}
                      style={
                        routeTransitionStyle === style
                          ? {
                              border: "1px solid var(--accent-primary)",
                              background: "rgba(var(--accent-primary-rgb), 0.1)",
                              color: "var(--accent-primary)",
                            }
                          : {}
                      }
                    >
                      {style === "fade" ? "🎬 Smooth Fade" : "🛝 Slide-in / Slide-out"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Next.js standard client-side router navigation */}
              <Link href="/spa-route-a" className="btn btn-secondary">
                &larr; Return to SPA Route A
              </Link>
            </div>

            <div className="tips-panel">
              <h3 className="tips-title">💡 VTA Case: Client-Side Routers</h3>

              <div className="tip-item">
                <strong>State Synchronization:</strong> Because the active transition style is managed in our global <code>VtaProvider</code> context, the state is preserved across router navigation.
              </div>

              <div className="tip-item">
                <strong>Seamless Elements:</strong> Notice that only the content block (with <code>view-transition-name: route-content</code>) performs the slide or fade animation. The parent layout, sidebar, and header are kept in place!
              </div>

              <div className="tip-item">
                <strong>Try it in Slow-Mo:</strong> Toggle slow motion and watch how the container content fades/slides while the rest of the layout remains solid.
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
