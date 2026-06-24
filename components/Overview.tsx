"use client";

import React from "react";
import { useVta } from "./VtaProvider";

export default function Overview() {
  const { toggleThemeWithRipple, theme, transitionDuration } = useVta();

  return (
    <div className="grid-2col">
      <div className="panel">
        <h2 className="panel-title">👋 Welcome to the VTA Sandbox</h2>
        <p style={{ color: "var(--text-secondary)", lineHeight: "1.6", marginBottom: "1.5rem" }}>
          The <strong>View Transitions API (VTA)</strong> is a game-changing standard built into modern browsers. It lets developers animate between different DOM states in a single, simple step without loading heavy Javascript-based animation frameworks.
        </p>

        <h3 style={{ fontSize: "1.1rem", fontWeight: "700", marginBottom: "1rem" }}>🚀 Quick Start Checklist</h3>
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
            marginBottom: "1.5rem",
          }}
        >
          <li style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
            <span>🐢</span>
            <span>
              Toggle <strong>Slow Motion</strong> in the sidebar. This slows transitions down to {transitionDuration.toFixed(1)}s, letting you inspect the exact visual snapshot morphing details!
            </span>
          </li>
          <li style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
            <span>🌓</span>
            <span>
              Click the <strong>Light/Dark Mode</strong> button in the sidebar. Watch a beautiful circular ripple roll out from your mouse cursor location.
            </span>
          </li>
          <li style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
            <span>🎴</span>
            <span>
              Go to <strong>Case 1 (Card Expand)</strong> to see how a small thumbnail transforms dynamically into a rich overlay card.
            </span>
          </li>
          <li style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
            <span>📊</span>
            <span>
              Go to <strong>Case 2 (List Reorder)</strong> to see items slide and animate automatic positions without writing manual layout calculations.
            </span>
          </li>
        </ul>

        <button className="btn btn-primary" onMouseDown={toggleThemeWithRipple}>
          Try Theme Ripple ({theme === "dark" ? "Light" : "Dark"})
        </button>
      </div>

      <div className="tips-panel">
        <h3 className="tips-title">💡 How VTA Works (A Summary)</h3>
        
        <div className="tip-item">
          <strong>1. Screenshot Phase:</strong> When you call <code>document.startViewTransition()</code>, the browser freezes the current layout and takes a screenshot of the page.
        </div>

        <div className="tip-item">
          <strong>2. Mutation Phase:</strong> The callback is executed, where you update your React state, modifying the DOM.
        </div>

        <div className="tip-item">
          <strong>3. Match & Capture Phase:</strong> The browser takes a screenshot of the new DOM. It matches any elements that have a matching <code>view-transition-name</code> property.
        </div>

        <div className="tip-item">
          <strong>4. Composite Transition:</strong> The browser animates the old states to the new states on the compositor thread.
        </div>

        <div className="tip-item">
          <strong>Browser Compatibility:</strong> View Transitions are supported in Chrome/Edge 111+ (SPA), Chrome 126+ (MPA), Safari 18+, and Opera. Unsupported browsers degrade gracefully by updating the DOM instantly without animations.
        </div>
      </div>
    </div>
  );
}
