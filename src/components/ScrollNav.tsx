"use client";

import { useState, useEffect } from "react";

interface Section {
  id: string;
  number: string;
}

interface ScrollNavProps {
  sections: Section[];
}

export function ScrollNav({ sections }: ScrollNavProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    for (const section of sections) {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-2">
      {sections.map((section) => (
        <button
          key={section.id}
          onClick={() => {
            const el = document.getElementById(section.id);
            el?.scrollIntoView({ behavior: "smooth" });
          }}
          className={`w-8 h-8 rounded-full text-xs font-medium transition-all ${
            activeId === section.id
              ? "bg-[#4ade80] text-black"
              : "bg-[#1a1a1a] border border-[#333] text-gray-500 hover:border-[#4ade80] hover:text-white"
          }`}
          aria-label={`Go to section ${section.number}`}
        >
          {section.number}
        </button>
      ))}
    </nav>
  );
}
