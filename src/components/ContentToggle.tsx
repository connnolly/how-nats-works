"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface ContentToggleContextType {
  showExtras: boolean;
  setShowExtras: (show: boolean) => void;
}

const ContentToggleContext = createContext<ContentToggleContextType | null>(null);

export function useContentToggle() {
  const context = useContext(ContentToggleContext);
  if (!context) {
    throw new Error("useContentToggle must be used within ContentToggleProvider");
  }
  return context;
}

export function ContentToggleProvider({ children }: { children: ReactNode }) {
  const [showExtras, setShowExtras] = useState(true);

  return (
    <ContentToggleContext.Provider value={{ showExtras, setShowExtras }}>
      {children}
    </ContentToggleContext.Provider>
  );
}

export function ContentToggle() {
  const { showExtras, setShowExtras } = useContentToggle();

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-gray-500">Links & Footnotes</span>
      <button
        onClick={() => setShowExtras(!showExtras)}
        className={`relative w-11 h-6 rounded-full transition-colors ${
          showExtras ? "bg-[#4ade80]" : "bg-[#333]"
        }`}
        aria-label={showExtras ? "Hide links and footnotes" : "Show links and footnotes"}
      >
        <span
          className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
            showExtras ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}
