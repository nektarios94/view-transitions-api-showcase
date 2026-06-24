import { Suspense } from "react";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="layout-container">
          <main className="main-content">
            <div className="content-body" style={{ color: "var(--text-secondary)" }}>
              Loading View Transitions Sandbox...
            </div>
          </main>
        </div>
      }
    >
      <Dashboard />
    </Suspense>
  );
}
