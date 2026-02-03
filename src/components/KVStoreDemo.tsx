"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useDiagramPlayback } from "./useDiagramPlayback";
import { DiagramControls } from "./DiagramControls";

interface KVEntry {
  key: string;
  value: string;
  revision: number;
}

export function KVStoreDemo() {
  const { step, isPlaying, play, pause, next, prev, totalSteps, containerProps } =
    useDiagramPlayback(4, 2000);

  // Derive entries and lastUpdate from step
  let entries: KVEntry[];
  let lastUpdate: string | null;

  if (step === 0) {
    entries = [
      { key: "user.123.name", value: '"Alice"', revision: 1 },
      { key: "user.123.status", value: '"online"', revision: 1 },
      { key: "config.theme", value: '"dark"', revision: 3 },
    ];
    lastUpdate = null;
  } else if (step === 1) {
    entries = [
      { key: "user.123.name", value: '"Alice"', revision: 1 },
      { key: "user.123.status", value: '"away"', revision: 2 },
      { key: "config.theme", value: '"dark"', revision: 3 },
    ];
    lastUpdate = "user.123.status → 'away'";
  } else if (step === 2) {
    entries = [
      { key: "user.123.name", value: '"Alice"', revision: 1 },
      { key: "user.123.status", value: '"away"', revision: 2 },
      { key: "config.theme", value: '"dark"', revision: 3 },
    ];
    lastUpdate = null;
  } else {
    entries = [
      { key: "user.123.name", value: '"Alice"', revision: 1 },
      { key: "user.123.status", value: '"away"', revision: 2 },
      { key: "config.theme", value: '"dark"', revision: 3 },
      { key: "user.123.location", value: '"NYC"', revision: 1 },
    ];
    lastUpdate = "user.123.location created";
  }

  const watchers = ["user.123.>"];

  return (
    <div className="border border-[#333] rounded-lg overflow-hidden" {...containerProps}>
      <div className="flex flex-col md:flex-row border-b border-[#333]">
        {/* KV Bucket */}
        <div className="flex-1 p-4 border-b md:border-b-0 md:border-r border-[#333]">
          <div className="text-xs text-gray-500 mb-3">KV BUCKET: users</div>
          <div className="space-y-2">
            <AnimatePresence>
              {entries.map((entry) => (
                <motion.div
                  key={entry.key}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className={`flex items-center justify-between text-xs p-2 rounded ${
                    lastUpdate?.startsWith(entry.key)
                      ? "bg-[#4ade80]/20 border border-[#4ade80]"
                      : "bg-[#1a1a1a]"
                  }`}
                >
                  <code className="text-[#60a5fa]">{entry.key}</code>
                  <div className="flex items-center gap-2">
                    <code className="text-[#4ade80]">{entry.value}</code>
                    <span className="text-gray-600">r{entry.revision}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Watcher */}
        <div className="w-full md:w-40 p-4 bg-[#0a0a0a]">
          <div className="text-xs text-gray-500 mb-3">WATCHING</div>
          {watchers.map((w) => (
            <div
              key={w}
              className="text-xs px-2 py-1 bg-[#fbbf24]/20 border border-[#fbbf24] rounded mb-2"
            >
              <code className="text-[#fbbf24]">{w}</code>
            </div>
          ))}

          <AnimatePresence>
            {lastUpdate && (step === 1 || step === 3) && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 text-xs"
              >
                <div className="text-gray-500 mb-1">UPDATE:</div>
                <div className="text-[#4ade80] text-xs break-all">
                  {lastUpdate}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Status */}
      <div className="p-3 text-center text-sm text-gray-500">
        {step === 0 && "KV store with 3 keys..."}
        {step === 1 && (
          <span className="text-[#4ade80]">
            Value updated → watcher notified instantly
          </span>
        )}
        {step === 2 && "Watching for changes on user.123.>..."}
        {step === 3 && (
          <span className="text-[#4ade80]">
            New key created → watcher notified
          </span>
        )}
      </div>

      <DiagramControls
        step={step}
        totalSteps={totalSteps}
        isPlaying={isPlaying}
        onPlay={play}
        onPause={pause}
        onNext={next}
        onPrev={prev}
      />
    </div>
  );
}
