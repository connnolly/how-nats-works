"use client";

import { useState, ReactNode } from "react";

interface InfoCardPage {
  title: string;
  content: ReactNode;
}

interface InfoCardProps {
  pages: InfoCardPage[];
}

export function InfoCard({ pages }: InfoCardProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const page = pages[currentPage];
  const totalPages = pages.length;

  return (
    <div className="border border-[#333] rounded-lg p-4">
      {/* Header with title and pagination */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-[#4ade80] font-normal">{page.title}</h3>
        {totalPages > 1 && (
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <button
              onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
              disabled={currentPage === 0}
              className="hover:text-white disabled:opacity-30 disabled:cursor-not-allowed px-1"
              aria-label="Previous page"
            >
              &lt;
            </button>
            <span>
              {currentPage + 1}/{totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={currentPage === totalPages - 1}
              className="hover:text-white disabled:opacity-30 disabled:cursor-not-allowed px-1"
              aria-label="Next page"
            >
              &gt;
            </button>
          </div>
        )}
      </div>
      {/* Content */}
      <div className="text-sm leading-relaxed">{page.content}</div>
    </div>
  );
}
