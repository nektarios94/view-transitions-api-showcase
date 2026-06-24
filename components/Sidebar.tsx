"use client";

import React from "react";
import { useVta } from "./VtaProvider";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

interface SidebarProps {
  activeTab?: string;
}

export default function Sidebar({ activeTab = "overview" }: SidebarProps) {
  const { slowMo, setSlowMo, transitionDuration, setTransitionDuration, theme, toggleThemeWithRipple } = useVta();
  const router = useRouter();
  const pathname = usePathname();

  const handleNavClick = (id: string, isRoute: boolean = false, routePath: string = "") => {
    if (isRoute) {
      router.push(routePath);
    } else {
      router.push(`/?tab=${id}`);
    }
  };

  const isTabActive = (id: string) => {
    if (pathname === "/") {
      return activeTab === id;
    }
    return false;
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-title" onClick={() => router.push("/")} style={{ cursor: "pointer" }}>
        VTA Showcase
      </div>

      <nav className="sidebar-nav">
        <div
          className={`nav-link ${isTabActive("overview") ? "active" : ""}`}
          onClick={() => handleNavClick("overview")}
        >
          ✨ VTA Overview
        </div>
        <div
          className={`nav-link ${isTabActive("case1") ? "active" : ""}`}
          onClick={() => handleNavClick("case1")}
        >
          🎴 Case 1: Card Expand
        </div>
        <div
          className={`nav-link ${isTabActive("case2") ? "active" : ""}`}
          onClick={() => handleNavClick("case2")}
        >
          📊 Case 2: List Reorder
        </div>
        <div
          className={`nav-link ${isTabActive("case3") ? "active" : ""}`}
          onClick={() => handleNavClick("case3")}
        >
          🎨 Case 3: Circular Theme
        </div>
        <div
          className={`nav-link ${pathname.startsWith("/mpa") ? "active" : ""}`}
          onClick={() => handleNavClick("case4", true, "/mpa-a")}
        >
          🌐 Case 4: Native MPA
        </div>
        <div
          className={`nav-link ${pathname.startsWith("/spa-route") ? "active" : ""}`}
          onClick={() => handleNavClick("case5", true, "/spa-route-a")}
        >
          ⚡ Case 5: Client SPA Router
        </div>
      </nav>

      <div className="sidebar-footer">
        <button className="btn btn-secondary" onMouseDown={toggleThemeWithRipple}>
          {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>

        <div className="slow-mo-control" style={{ display: "flex", flexDirection: "column", gap: "0.5rem", alignItems: "stretch" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
            <span>🐢 Slow Motion</span>
            <label className="switch">
              <input
                type="checkbox"
                checked={slowMo}
                onChange={(e) => setSlowMo(e.target.checked)}
              />
              <span className="slider"></span>
            </label>
          </div>
          {slowMo && (
            <div style={{
              marginTop: "0.25rem",
              paddingTop: "0.5rem",
              borderTop: "1px solid var(--border-color)",
              display: "flex",
              flexDirection: "column",
              gap: "0.35rem"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", fontWeight: "500" }}>
                <span>Speed:</span>
                <strong style={{ fontFamily: "var(--font-mono)", color: "var(--accent-secondary)" }}>{transitionDuration.toFixed(1)}s</strong>
              </div>
              <input
                type="range"
                className="duration-slider"
                min="0.2"
                max="5.0"
                step="0.1"
                value={transitionDuration}
                onChange={(e) => setTransitionDuration(parseFloat(e.target.value))}
              />
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
