"use client";

import React from "react";
import { useVta } from "./VtaProvider";

export default function Case3CircularTheme() {
  const { theme, toggleThemeWithRipple } = useVta();

  return (
    <div className="grid-2col">
      <div className="panel">
        <h2 className="panel-title">🎨 Circular Ripple Theme Playground</h2>
        <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem" }}>
          Click the button below to toggle the theme. The transition will expand as a circular ripple starting exactly from where your mouse cursor clicked!
        </p>

        <div className="ripple-demo-area">
          <button className="btn btn-primary" onMouseDown={toggleThemeWithRipple}>
            {theme === "dark" ? "☀️ Switch to Light Mode" : "🌙 Switch to Dark Mode"}
          </button>
          
          <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", textAlign: "center" }}>
            Current Theme: <strong style={{ color: "var(--accent-secondary)", textTransform: "capitalize" }}>{theme}</strong>
            <br />
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
              (Try enabling 🐢 Slow Motion in the sidebar to inspect the ripple outline)
            </span>
          </div>
        </div>

        <div style={{ marginTop: "2rem" }}>
          <h3 style={{ fontSize: "1.1rem", fontWeight: "700", marginBottom: "1rem" }}>
            The Pseudo-Element Hierarchy
          </h3>
          <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: "1rem", lineHeight: "1.5" }}>
            During a view transition, the browser inserts a temporary pseudo-element tree at the top level of the document:
          </p>
          <div
            style={{
              background: "rgba(0, 0, 0, 0.2)",
              padding: "1rem",
              borderRadius: "10px",
              border: "1px solid var(--border-color)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.8rem",
              lineHeight: "1.6",
            }}
          >
            <div style={{ color: "var(--accent-pink)" }}>::view-transition</div>
            <div style={{ paddingLeft: "1.5rem", color: "#fbbf24" }}>└─ ::view-transition-group(root)</div>
            <div style={{ paddingLeft: "3rem", color: "#60a5fa" }}>   └─ ::view-transition-image-pair(root)</div>
            <div style={{ paddingLeft: "4.5rem", color: "#34d399" }}>      ├─ ::view-transition-old(root) <span style={{ color: "var(--text-muted)", fontStyle: "italic" }}>(old screenshot)</span></div>
            <div style={{ paddingLeft: "4.5rem", color: "#34d399" }}>      └─ ::view-transition-new(root) <span style={{ color: "var(--text-muted)", fontStyle: "italic" }}>(new active state)</span></div>
          </div>
        </div>
      </div>

      <div className="tips-panel">
        <h3 className="tips-title">💡 VTA Case: Circular Clip-Path Ripples</h3>

        <div className="tip-item">
          <strong>Default Action Overriding:</strong> By default, the browser animates the root transition with a simple cross-fade (opacity scales out on `old` and scales in on `new`). We override this by setting <code>animation: none</code> on both root pseudo-elements in CSS.
        </div>

        <div className="tip-item">
          <strong>Interactive Ripple:</strong> In the click handler, we read the mouse coordinates <code>(clientX, clientY)</code>. Using these, we calculate the distance to the furthest corner of the viewport (the radius needed to cover the entire screen).
        </div>

        <div className="tip-item">
          <strong>Web Animations API:</strong> Once the transition is ready (indicated by <code>transition.ready</code> resolving), we animate the <code>clip-path</code> of the <code>::view-transition-new(root)</code> pseudo-element using the calculated coordinates.
        </div>

        <h4 style={{ fontSize: "0.95rem", fontWeight: "700", marginTop: "1.5rem", color: "var(--text-primary)" }}>
          How the Ripple is Triggered (JS):
        </h4>
        <pre className="code-block" style={{ fontSize: "0.8rem" }}>
          <span className="syntax-keyword">const</span> x = event.clientX;{"\n"}
          <span className="syntax-keyword">const</span> y = event.clientY;{"\n"}
          <span className="syntax-keyword">const</span> endRadius = Math.<span className="syntax-function">hypot</span>({"\n"}
          {"  "}Math.<span className="syntax-function">max</span>(x, window.innerWidth - x),{"\n"}
          {"  "}Math.<span className="syntax-function">max</span>(y, window.innerHeight - y){"\n"}
          );{"\n"}
          {"\n"}
          <span className="syntax-keyword">const</span> transition = document.<span className="syntax-function">startViewTransition</span>(() =&gt; &#123;{"\n"}
          {"  "}<span className="syntax-function">setTheme</span>(nextTheme);{"\n"}
          &#125;);{"\n"}
          {"\n"}
          transition.ready.<span className="syntax-function">then</span>(() =&gt; &#123;{"\n"}
          {"  "}document.documentElement.<span className="syntax-function">animate</span>(&#123;{"\n"}
          {"    "}clipPath: [{"\n"}
          {"      "}<span className="syntax-string">`circle(0px at $&#123;x&#125;px $&#123;y&#125;px)`</span>,{"\n"}
          {"      "}<span className="syntax-string">`circle($&#123;endRadius&#125;px at $&#123;x&#125;px $&#123;y&#125;px)`</span>{"\n"}
          {"    "}]{"\n"}
          {"  "}&#125;, &#123;{"\n"}
          {"    "}duration: <span className="syntax-attr">450</span>,{"\n"}
          {"    "}easing: <span className="syntax-string">"ease-in-out"</span>,{"\n"}
          {"    "}pseudoElement: <span className="syntax-string">"::view-transition-new(root)"</span>{"\n"}
          {"  "}&#125;);{"\n"}
          &#125;);
        </pre>
      </div>
    </div>
  );
}
