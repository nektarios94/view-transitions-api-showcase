"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import Sidebar from "./Sidebar";
import Overview from "./Overview";
import Case1CardExpand from "./Case1CardExpand";
import Case2ListReorder from "./Case2ListReorder";
import Case3CircularTheme from "./Case3CircularTheme";

export default function Dashboard() {
  const searchParams = useSearchParams();
  const activeTab = searchParams.get("tab") || "overview";

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return <Overview />;
      case "case1":
        return <Case1CardExpand />;
      case "case2":
        return <Case2ListReorder />;
      case "case3":
        return <Case3CircularTheme />;
      default:
        return <Overview />;
    }
  };

  const getHeaderTitle = () => {
    switch (activeTab) {
      case "overview":
        return "VTA Overview & Sandbox";
      case "case1":
        return "Case 1: Card Expansion (Same-Document VTA)";
      case "case2":
        return "Case 2: List Reordering (FLIP-like Morphing)";
      case "case3":
        return "Case 3: Theme Toggle circular reveal animation";
      default:
        return "View Transitions API Sandbox";
    }
  };

  return (
    <div className="layout-container">
      {/* Persist sidebar animations */}
      <div style={{ viewTransitionName: "sidebar-container" } as React.CSSProperties}>
        <Sidebar activeTab={activeTab} />
      </div>

      <main
        className="main-content"
        style={{ viewTransitionName: "dashboard-main-area" } as React.CSSProperties}
      >
        <header className="header">
          <div className="header-title">{getHeaderTitle()}</div>
        </header>

        <div className="content-body">{renderTabContent()}</div>
      </main>
    </div>
  );
}
