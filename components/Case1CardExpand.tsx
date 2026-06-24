"use client";

import React, { useState } from "react";
import { flushSync } from "react-dom";

interface CardItem {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  icon: string;
  color: string;
}

const SAMPLE_CARDS: CardItem[] = [
  {
    id: "vta-perf",
    title: "Native Performance",
    shortDesc: "Animations run on the compositor thread for buttery 60fps.",
    longDesc: "Unlike Javascript-based animation libraries that run on the main thread and can stutter during heavy CPU load, the View Transitions API takes snapshots of the old and new DOM states. It then passes these textures to the browser's compositor thread, enabling hardware-accelerated animations that are incredibly light and smooth.",
    icon: "⚡",
    color: "var(--accent-secondary)",
  },
  {
    id: "vta-layout",
    title: "Layout Morphing",
    shortDesc: "Morph container sizes and positions without complex maths.",
    longDesc: "With traditional CSS or libraries, animating an element that changes its size or jumps to a different place in the DOM layout requires heavy FLIP (First, Last, Invert, Play) calculations. VTA does this natively: the browser detects the element's start and end bounding boxes and automatically interpolates the width, height, and translate vectors.",
    icon: "📐",
    color: "var(--accent-primary)",
  },
  {
    id: "vta-simplicity",
    title: "Simple Developer API",
    shortDesc: "Trigger transitions with a single line of JavaScript.",
    longDesc: "Instead of writing complex animations, you simply wrap your DOM updates (like React state changes) inside document.startViewTransition(() => { setState(...) }). The browser takes care of the screenshotting, diffing, matching, and animating automatically.",
    icon: "💡",
    color: "#eab308",
  },
  {
    id: "vta-custom",
    title: "Customizable CSS CSS",
    shortDesc: "Animate pseudo-elements directly using standard CSS styles.",
    longDesc: "The browser structures the transition using a tree of temporary pseudo-elements: ::view-transition, ::view-transition-group, ::view-transition-image-pair, ::view-transition-old, and ::view-transition-new. You can target these directly in your global CSS to customize keyframe animations, easing curves, and filters (like scaling or rotating).",
    icon: "🎨",
    color: "var(--accent-pink)",
  },
];

export default function Case1CardExpand() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [transitioningId, setTransitioningId] = useState<string | null>(null);

  const handleCardClick = (id: string) => {
    if (typeof document === "undefined" || !document.startViewTransition) {
      setExpandedId(id);
      return;
    }

    // Force React to render the thumbnail with viewTransitionName active-card-expand before capturing the old snapshot
    flushSync(() => {
      setTransitioningId(id);
    });

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        setExpandedId(id);
        setTransitioningId(null);
      });
    });

    transition.finished.catch(() => {
      // Gracefully catch aborts
    });
  };

  const handleClose = () => {
    if (typeof document === "undefined" || !document.startViewTransition) {
      setExpandedId(null);
      return;
    }

    const transition = document.startViewTransition(() => {
      // During transition, set transitioningId back so the thumbnail has the name in the new DOM state
      flushSync(() => {
        setTransitioningId(expandedId);
        setExpandedId(null);
      });
    });

    // Reset transitioningId to null once the transition is complete
    transition.finished
      .then(() => {
        setTransitioningId(null);
      })
      .catch(() => {
        setTransitioningId(null);
      });
  };

  const expandedCard = SAMPLE_CARDS.find((c) => c.id === expandedId);

  return (
    <div className="grid-2col">
      <div className="panel">
        <h2 className="panel-title">💡 Interactive Card Gallery</h2>
        <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem" }}>
          Click on any card to expand it. Notice the smooth morphing animation from the thumbnail shape to the detailed modal.
        </p>

        <div className="case-gallery">
          {SAMPLE_CARDS.map((card) => (
            <div
              key={card.id}
              className="thumbnail-card"
              onClick={() => handleCardClick(card.id)}
              style={{
                // Assign view-transition-name only if this card is currently transitioning
                viewTransitionName: transitioningId === card.id ? "active-card-expand" : "none",
              } as React.CSSProperties}
            >
              <div className="thumbnail-icon" style={{ color: card.color }}>
                {card.icon}
              </div>
              <h3 style={{ fontSize: "1.1rem", fontWeight: "700" }}>{card.title}</h3>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: "1.4" }}>
                {card.shortDesc}
              </p>
              <span
                style={{
                  fontSize: "0.85rem",
                  color: card.color,
                  fontWeight: "600",
                  marginTop: "auto",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.25rem",
                }}
              >
                Read more &rarr;
              </span>
            </div>
          ))}
        </div>

        {expandedId && expandedCard && (
          <div className="expanded-overlay" onClick={handleClose}>
            <div
              className="expanded-card"
              onClick={(e) => e.stopPropagation()}
              style={{
                viewTransitionName: "active-card-expand",
              } as React.CSSProperties}
            >
              <button className="close-btn" onClick={handleClose}>
                ✕
              </button>
              <div
                className="thumbnail-icon"
                style={{
                  color: expandedCard.color,
                  width: "64px",
                  height: "64px",
                  fontSize: "2rem",
                  marginBottom: "1.5rem",
                }}
              >
                {expandedCard.icon}
              </div>
              <h2 style={{ fontSize: "1.75rem", fontWeight: "800", marginBottom: "1rem" }}>
                {expandedCard.title}
              </h2>
              <p
                style={{
                  color: "var(--text-secondary)",
                  lineHeight: "1.6",
                  fontSize: "1rem",
                  marginBottom: "1.5rem",
                }}
              >
                {expandedCard.longDesc}
              </p>
              <button
                className="btn btn-primary"
                onClick={handleClose}
                style={{ background: expandedCard.color, boxShadow: "none" }}
              >
                Got It
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="tips-panel">
        <h3 className="tips-title">💡 VTA Case: Element Morphing</h3>
        
        <div className="tip-item">
          <strong>How it works:</strong> By giving the clicked thumbnail card and the expanded modal card the exact same CSS property: <code>view-transition-name: active-card-expand</code>, we tell the browser they represent the same layout node.
        </div>

        <div className="tip-item">
          <strong>The Lifecycle:</strong>
          <ol style={{ paddingLeft: "1.25rem", marginTop: "0.5rem", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
            <li>JavaScript initiates <code>document.startViewTransition(callback)</code>.</li>
            <li>Browser screenshots the old thumbnail (the "old" state).</li>
            <li>Callback updates state, hiding the thumbnail and rendering the overlay.</li>
            <li>Browser screenshots the new modal (the "new" state).</li>
            <li>Browser matches the element by its <code>view-transition-name</code> and performs a smooth, combined position, size, and content cross-fade.</li>
          </ol>
        </div>

        <div className="tip-item">
          <strong>💡 Developer Tip:</strong> Always make sure the <code>view-transition-name</code> is unique. If multiple visible elements on a page share the same name simultaneously, the view transition will fail! Here, we assign the name dynamically only to the active card.
        </div>

        <h4 style={{ fontSize: "0.95rem", fontWeight: "700", marginTop: "1.5rem", color: "var(--text-primary)" }}>
          Implementation Code:
        </h4>
        <pre className="code-block">
          <span className="syntax-keyword">const</span> <span className="syntax-function">handleCardClick</span> = (id) =&gt; &#123;{"\n"}
          {"  "}<span className="syntax-keyword">if</span> (!document.<span className="syntax-function">startViewTransition</span>) &#123;{"\n"}
          {"    "}<span className="syntax-function">setExpandedId</span>(id);{"\n"}
          {"    "}<span className="syntax-keyword">return</span>;{"\n"}
          {"  "}&#125;{"\n"}
          {"  "}document.<span className="syntax-function">startViewTransition</span>(() =&gt; &#123;{"\n"}
          {"    "}<span className="syntax-function">setExpandedId</span>(id);{"\n"}
          {"  "}&#125;);{"\n"}
          &#125;;
        </pre>
      </div>
    </div>
  );
}
