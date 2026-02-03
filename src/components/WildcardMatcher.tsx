"use client";

import { useState } from "react";

const SUBSCRIPTIONS = [
  { pattern: "orders.>", description: "all orders" },
  { pattern: "orders.us.*", description: "US orders (one level)" },
  { pattern: "orders.*.east", description: "east region orders" },
  { pattern: "orders.us.east", description: "exact match" },
  { pattern: ">", description: "everything" },
];

function matchesPattern(subject: string, pattern: string): boolean {
  const subjectParts = subject.split(".");
  const patternParts = pattern.split(".");

  let si = 0;
  let pi = 0;

  while (pi < patternParts.length && si < subjectParts.length) {
    const p = patternParts[pi];

    if (p === ">") {
      // > matches everything remaining
      return true;
    } else if (p === "*") {
      // * matches exactly one token
      si++;
      pi++;
    } else if (p === subjectParts[si]) {
      // exact match
      si++;
      pi++;
    } else {
      return false;
    }
  }

  // Both must be exhausted for a match (unless pattern ended with >)
  return si === subjectParts.length && pi === patternParts.length;
}

export function WildcardMatcher() {
  const [subject, setSubject] = useState("orders.us.east");

  const matches = SUBSCRIPTIONS.filter((sub) =>
    matchesPattern(subject, sub.pattern)
  );

  return (
    <div className="border border-[#333] rounded-lg overflow-hidden">
      {/* Input */}
      <div className="p-4 border-b border-[#333]">
        <label className="text-sm text-gray-500 block mb-2">
          PUBLISH TO SUBJECT:
        </label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value.toLowerCase())}
          className="w-full bg-[#1a1a1a] border border-[#333] rounded px-3 py-2 text-[#4ade80] font-mono focus:outline-none focus:border-[#4ade80]"
          placeholder="orders.us.east"
        />
      </div>

      {/* Results */}
      <div className="p-4">
        <div className="text-sm text-gray-500 mb-3">
          SUBSCRIBERS WHO RECEIVE IT:
        </div>
        <div className="space-y-2">
          {SUBSCRIPTIONS.map((sub) => {
            const isMatch = matchesPattern(subject, sub.pattern);
            return (
              <div
                key={sub.pattern}
                className={`flex items-center justify-between px-3 py-2 rounded transition-all ${
                  isMatch
                    ? "bg-[#4ade80]/10 border border-[#4ade80]"
                    : "bg-[#1a1a1a] border border-transparent opacity-40"
                }`}
              >
                <code
                  className={isMatch ? "text-[#4ade80]" : "text-gray-500"}
                >
                  {sub.pattern}
                </code>
                <span className="text-xs text-gray-500">{sub.description}</span>
              </div>
            );
          })}
        </div>
        {matches.length === 0 && subject && (
          <p className="text-sm text-gray-500 mt-3">
            No subscribers match this subject.
          </p>
        )}
        {matches.length > 0 && (
          <p className="text-sm text-gray-500 mt-3">
            {matches.length} subscriber{matches.length !== 1 ? "s" : ""} would
            receive this message.
          </p>
        )}
      </div>
    </div>
  );
}
