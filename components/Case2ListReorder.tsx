"use client";

import React, { useState } from "react";

interface TechItem {
  id: string;
  name: string;
  category: "Framework" | "Library";
  rating: number;
}

const INITIAL_ITEMS: TechItem[] = [
  { id: "react", name: "React", category: "Library", rating: 9.2 },
  { id: "nextjs", name: "Next.js", category: "Framework", rating: 9.5 },
  { id: "vue", name: "Vue", category: "Framework", rating: 8.8 },
  { id: "svelte", name: "Svelte", category: "Framework", rating: 9.0 },
  { id: "angular", name: "Angular", category: "Framework", rating: 8.1 },
  { id: "solid", name: "SolidJS", category: "Library", rating: 8.7 },
  { id: "qwik", name: "Qwik", category: "Framework", rating: 8.3 },
];

const RANDOM_POOL: TechItem[] = [
  { id: "astro", name: "Astro", category: "Framework", rating: 9.3 },
  { id: "remix", name: "Remix", category: "Framework", rating: 8.9 },
  { id: "nuxt", name: "Nuxt", category: "Framework", rating: 9.1 },
  { id: "lit", name: "Lit", category: "Library", rating: 8.2 },
  { id: "alpine", name: "AlpineJS", category: "Library", rating: 7.9 },
];

export default function Case2ListReorder() {
  const [items, setItems] = useState<TechItem[]>(INITIAL_ITEMS);
  const [filter, setFilter] = useState<"All" | "Framework" | "Library">("All");
  const [sortBy, setSortBy] = useState<"none" | "name" | "rating">("none");

  const triggerTransition = (updateFn: () => void) => {
    if (typeof document === "undefined" || !document.startViewTransition) {
      updateFn();
      return;
    }
    document.startViewTransition(() => {
      updateFn();
    });
  };

  const handleSort = (type: "name" | "rating") => {
    triggerTransition(() => {
      setSortBy(type);
      const sorted = [...items].sort((a, b) => {
        if (type === "name") {
          return a.name.localeCompare(b.name);
        } else {
          return b.rating - a.rating;
        }
      });
      setItems(sorted);
    });
  };

  const handleFilter = (cat: "All" | "Framework" | "Library") => {
    triggerTransition(() => {
      setFilter(cat);
    });
  };

  const handleDelete = (id: string) => {
    triggerTransition(() => {
      setItems(items.filter((item) => item.id !== id));
    });
  };

  const handleAddRandom = () => {
    const available = RANDOM_POOL.filter(
      (poolItem) => !items.some((item) => item.id === poolItem.id)
    );

    if (available.length === 0) {
      alert("All demo tech items are already in the list!");
      return;
    }

    const randomItem = available[Math.floor(Math.random() * available.length)];

    triggerTransition(() => {
      // Add and preserve sorting if any
      const updated = [...items, randomItem];
      if (sortBy === "name") {
        updated.sort((a, b) => a.name.localeCompare(b.name));
      } else if (sortBy === "rating") {
        updated.sort((a, b) => b.rating - a.rating);
      }
      setItems(updated);
    });
  };

  const handleReset = () => {
    triggerTransition(() => {
      setItems(INITIAL_ITEMS);
      setFilter("All");
      setSortBy("none");
    });
  };

  const displayedItems = items.filter(
    (item) => filter === "All" || item.category === filter
  );

  return (
    <div className="grid-2col">
      <div className="panel">
        <h2 className="panel-title">📊 List Transitions Sandbox</h2>
        <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem" }}>
          Reorder, sort, filter, add, or delete elements. The browser automatically moves surviving elements, fades out deleted ones, and slides in new entries.
        </p>

        <div className="list-controls">
          <button
            className={`btn btn-secondary ${sortBy === "name" ? "active" : ""}`}
            onClick={() => handleSort("name")}
            style={sortBy === "name" ? { border: "1px solid var(--accent-primary)", color: "var(--accent-primary)" } : {}}
          >
            Sort A-Z
          </button>
          <button
            className={`btn btn-secondary ${sortBy === "rating" ? "active" : ""}`}
            onClick={() => handleSort("rating")}
            style={sortBy === "rating" ? { border: "1px solid var(--accent-primary)", color: "var(--accent-primary)" } : {}}
          >
            Sort Rating
          </button>
          <button className="btn btn-secondary" onClick={handleAddRandom}>
            ➕ Add Random
          </button>
          <button className="btn btn-secondary" onClick={handleReset}>
            🔄 Reset
          </button>
        </div>

        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem" }}>
          {(["All", "Framework", "Library"] as const).map((cat) => (
            <span
              key={cat}
              onClick={() => handleFilter(cat)}
              style={{
                cursor: "pointer",
                padding: "0.35rem 0.75rem",
                borderRadius: "20px",
                fontSize: "0.85rem",
                fontWeight: "600",
                background: filter === cat ? "rgba(var(--accent-secondary-rgb), 0.15)" : "var(--bg-tertiary)",
                border: `1px solid ${filter === cat ? "var(--accent-secondary)" : "var(--border-color)"}`,
                color: filter === cat ? "var(--accent-secondary)" : "var(--text-secondary)",
              }}
            >
              {cat}s
            </span>
          ))}
        </div>

        <div className="list-container">
          {displayedItems.length > 0 ? (
            displayedItems.map((item, index) => (
              <div
                key={item.id}
                className="list-item-card"
                style={{
                  // Give each list item a unique view-transition-name
                  viewTransitionName: `list-item-${item.id}`,
                } as React.CSSProperties}
              >
                <div className="item-left">
                  <span className="item-index">#{index + 1}</span>
                  <span className="item-name">{item.name}</span>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      padding: "0.15rem 0.4rem",
                      background: "rgba(255, 255, 255, 0.05)",
                      borderRadius: "4px",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {item.category}
                  </span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
                  <span className="item-value">★ {item.rating.toFixed(1)}</span>
                  <button
                    className="delete-item-btn"
                    onClick={() => handleDelete(item.id)}
                    title="Remove Item"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div
              style={{
                textAlign: "center",
                padding: "3rem",
                color: "var(--text-muted)",
                background: "var(--bg-tertiary)",
                borderRadius: "12px",
                border: "1px dashed var(--border-color)",
              }}
            >
              No tech items match the filter.
            </div>
          )}
        </div>
      </div>

      <div className="tips-panel">
        <h3 className="tips-title">💡 VTA Case: List FLIP Animations</h3>

        <div className="tip-item">
          <strong>Implicit Transitions:</strong> You do not need to calculate positions, scales, or translate styles. By mapping a unique style property <code>view-transition-name: list-item-{"{id}"}</code> to each item, the browser tracks them across DOM reparenting.
        </div>

        <div className="tip-item">
          <strong>Under the Hood:</strong>
          <ol style={{ paddingLeft: "1.25rem", marginTop: "0.5rem", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
            <li>When the list state updates, the browser checks which items survived.</li>
            <li>For items with matches, the browser interpolates their old bounds and new bounds (moving them smoothly).</li>
            <li>For deleted items (which exist in the old DOM but not the new DOM), they are faded out.</li>
            <li>For new items (which exist in the new DOM but not the old DOM), they are faded in.</li>
          </ol>
        </div>

        <div className="tip-item">
          <strong>💡 Developer Tip:</strong> Try turning on **Slow Motion (🐢)** in the sidebar, and then click **Sort** or delete items. Watch how the browser splits the screen into independent snapshot groups and moves them simultaneously!
        </div>

        <h4 style={{ fontSize: "0.95rem", fontWeight: "700", marginTop: "1.5rem", color: "var(--text-primary)" }}>
          Dynamic Inline VTA Styles:
        </h4>
        <pre className="code-block">
          <span className="syntax-comment">// React component mapping</span>{"\n"}
          displayedItems.<span className="syntax-function">map</span>((item) =&gt; ({"\n"}
          {"  "}&lt;<span className="syntax-tag">div</span>{"\n"}
          {"    "}key=&#123;item.id&#125;{"\n"}
          {"    "}style=&#123;&#123;{"\n"}
          {"      "}viewTransitionName: <span className="syntax-string">`list-item-$&#123;item.id&#125;`</span>{"\n"}
          {"    "}&#125;&#125;{"\n"}
          {"  "}&gt;{"\n"}
          {"    "}...{"\n"}
          {"  "}&lt;/<span className="syntax-tag">div</span>&gt;{"\n"}
          ))
        </pre>
      </div>
    </div>
  );
}
