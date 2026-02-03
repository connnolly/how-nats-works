"use client";

import { ReactNode } from "react";
import { ContentToggleProvider, ContentToggle } from "./ContentToggle";
import { ScrollProgress } from "./ScrollProgress";

export function PageWrapper({ children }: { children: ReactNode }) {
  return (
    <ContentToggleProvider>
      <ScrollProgress />
      <div className="fixed top-4 right-4 z-50">
        <ContentToggle />
      </div>
      {children}
    </ContentToggleProvider>
  );
}
