"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface VtaContextType {
  slowMo: boolean;
  setSlowMo: (val: boolean) => void;
  transitionDuration: number;
  setTransitionDuration: (val: number) => void;
  theme: "dark" | "light";
  setTheme: (theme: "dark" | "light") => void;
  toggleThemeWithRipple: (event: React.MouseEvent<HTMLElement>) => void;
  routeTransitionStyle: "fade" | "slide";
  setRouteTransitionStyle: (style: "fade" | "slide") => void;
}

const VtaContext = createContext<VtaContextType | undefined>(undefined);

export function VtaProvider({ children }: { children: React.ReactNode }) {
  const [slowMo, setSlowMo] = useState(false);
  const [transitionDuration, setTransitionDuration] = useState(1.8);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [routeTransitionStyle, setRouteTransitionStyle] = useState<"fade" | "slide">("fade");

  // Load persisted settings on client-side mount
  useEffect(() => {
    const savedSlowMo = localStorage.getItem("vta-slow-mo");
    if (savedSlowMo !== null) {
      setSlowMo(savedSlowMo === "true");
    }
    const savedDuration = localStorage.getItem("vta-transition-duration");
    if (savedDuration !== null) {
      const parsed = parseFloat(savedDuration);
      if (!isNaN(parsed)) {
        setTransitionDuration(parsed);
      }
    }
  }, []);

  // Sync theme with HTML data-theme attribute
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Sync slowMo class with documentElement
  useEffect(() => {
    if (slowMo) {
      document.documentElement.classList.add("slow-mo");
    } else {
      document.documentElement.classList.remove("slow-mo");
    }
  }, [slowMo]);

  // Sync transitionDuration CSS variable
  useEffect(() => {
    document.documentElement.style.setProperty(
      "--transition-duration",
      `${transitionDuration}s`
    );
  }, [transitionDuration]);


  const handleSetSlowMo = (val: boolean) => {
    setSlowMo(val);
    localStorage.setItem("vta-slow-mo", String(val));
  };

  const handleSetTransitionDuration = (val: number) => {
    setTransitionDuration(val);
    localStorage.setItem("vta-transition-duration", String(val));
  };

  const toggleThemeWithRipple = (event: React.MouseEvent<HTMLElement>) => {
    const nextTheme = theme === "dark" ? "light" : "dark";

    // Fallback if VTA is not supported
    if (typeof document === "undefined" || !document.startViewTransition) {
      setTheme(nextTheme);
      return;
    }

    const x = event.clientX;
    const y = event.clientY;

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const isReverse = theme === "light"; // Transitioning light -> dark

    document.documentElement.classList.add("theme-transitioning");

    const transition = document.startViewTransition(() => {
      setTheme(nextTheme);
    });

    transition.ready.then(() => {
      const startTime = performance.now();
      const duration = slowMo ? transitionDuration * 1000 : 450;
      const blur = 220; // Soft 220px glowing sun-like falloff

      function step(now: number) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing: ease-in-out
        const ease = progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;

        let maskString = "";
        if (isReverse) {
          // Light to Dark: transparent circle shrinks to click coordinates with glow
          const currentRadius = endRadius * (1 - ease);
          const currentBlur = blur * (1 - ease);
          maskString = `radial-gradient(circle at ${x}px ${y}px, transparent ${currentRadius}px, rgba(0,0,0,0.15) ${currentRadius + currentBlur * 0.2}px, rgba(0,0,0,0.5) ${currentRadius + currentBlur * 0.5}px, rgba(0,0,0,0.8) ${currentRadius + currentBlur * 0.8}px, black ${currentRadius + currentBlur}px)`;
        } else {
          // Dark to Light: opaque circle expands from click coordinates with glow
          const currentRadius = endRadius * ease;
          const currentBlur = blur * ease;
          maskString = `radial-gradient(circle at ${x}px ${y}px, black ${currentRadius}px, rgba(0,0,0,0.8) ${currentRadius + currentBlur * 0.2}px, rgba(0,0,0,0.5) ${currentRadius + currentBlur * 0.5}px, rgba(0,0,0,0.15) ${currentRadius + currentBlur * 0.8}px, transparent ${currentRadius + currentBlur}px)`;
        }

        document.documentElement.style.setProperty("--ripple-mask", maskString);

        if (progress < 1) {
          requestAnimationFrame(step);
        }
      }

      requestAnimationFrame(step);
    });

    transition.finished.then(() => {
      document.documentElement.classList.remove("theme-transitioning");
      document.documentElement.style.removeProperty("--ripple-mask");
    });
  };

  return (
    <VtaContext.Provider
      value={{
        slowMo,
        setSlowMo: handleSetSlowMo,
        transitionDuration,
        setTransitionDuration: handleSetTransitionDuration,
        theme,
        setTheme,
        toggleThemeWithRipple,
        routeTransitionStyle,
        setRouteTransitionStyle,
      }}
    >
      {children}
    </VtaContext.Provider>
  );
}

export function useVta() {
  const context = useContext(VtaContext);
  if (!context) {
    throw new Error("useVta must be used within a VtaProvider");
  }
  return context;
}
