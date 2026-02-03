"use client";

import { ReactNode, useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useContentToggle } from "./ContentToggle";

interface FootnoteProps {
  children: ReactNode;
}

export function Footnote({ children }: FootnoteProps) {
  const { showExtras } = useContentToggle();
  const [isOpen, setIsOpen] = useState(false);
  const footnoteRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (footnoteRef.current && !footnoteRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen]);

  if (!showExtras) return null;

  return (
    <span ref={footnoteRef} className="relative inline">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center justify-center mx-1 px-1.5 py-0.5 bg-[#333] hover:bg-[#444] rounded-full text-xs text-gray-400 hover:text-white transition-colors align-middle"
        aria-label="Show footnote"
      >
        &bull;&bull;&bull;
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.span
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 top-full mt-3 z-50 w-64 p-3 bg-[#1a1a1a] border border-[#333] text-gray-300 text-sm rounded-lg shadow-lg shadow-black/50"
          >
            {/* Caret */}
            <span className="absolute -top-[5px] left-4 w-2.5 h-2.5 bg-[#1a1a1a] border-l border-t border-[#333] rotate-45" />
            <span className="relative">{children}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
