"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useDiagramPlayback } from "./useDiagramPlayback";
import { DiagramControls } from "./DiagramControls";

export function PassiveObserverDemo() {
  const { step, isPlaying, play, pause, next, prev, totalSteps, containerProps } =
    useDiagramPlayback(6, 1500);

  // Derive showAudit from step
  const showAudit = step >= 3;

  const subscribers = [
    { id: "processor", label: "Processor", color: "#4ade80" },
    { id: "analytics", label: "Analytics", color: "#60a5fa" },
  ];

  return (
    <div className="border border-[#333] rounded-lg p-6 bg-[#0a0a0a]" {...containerProps}>
      <div className="flex items-start justify-between gap-4">
        {/* Publisher */}
        <div className="flex flex-col items-center gap-2">
          <motion.div
            animate={{
              borderColor: step === 0 || step === 3 ? "#4ade80" : "#333",
            }}
            className="w-16 h-16 rounded-lg bg-[#1a1a1a] border flex items-center justify-center text-xs"
          >
            PUB
          </motion.div>
          <span className="text-xs text-gray-500">Order Service</span>
          <span className="text-xs text-gray-600">(unchanged)</span>
        </div>

        {/* NATS */}
        <div className="flex-1 flex flex-col items-center gap-2">
          <div className="text-xs text-gray-500 mb-1">orders.created</div>

          {/* Message animation */}
          <div className="relative w-full h-8 flex items-center justify-center">
            {(step === 1 || step === 4) && (
              <motion.div
                initial={{ x: -40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="px-2 py-1 bg-[#4ade80] text-black text-xs rounded"
              >
                order
              </motion.div>
            )}
          </div>

          <div className="w-16 h-16 rounded-full bg-[#1a1a1a] border-2 border-[#4ade80] flex items-center justify-center">
            <span className="text-[#4ade80] text-xs font-bold">NATS</span>
          </div>

          {/* Fan-out */}
          <div className="relative w-full h-8 flex items-center justify-center">
            {(step === 2 || step === 5) && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="flex gap-4"
              >
                {subscribers.map((sub, i) => (
                  <motion.div
                    key={sub.id}
                    initial={{ x: 0, opacity: 0 }}
                    animate={{ x: (i - 0.5) * 30, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="px-2 py-1 text-black text-xs rounded"
                    style={{ backgroundColor: sub.color }}
                  >
                    →
                  </motion.div>
                ))}
                {showAudit && (
                  <motion.div
                    initial={{ x: 0, opacity: 0 }}
                    animate={{ x: 45, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="px-2 py-1 bg-[#fbbf24] text-black text-xs rounded"
                  >
                    →
                  </motion.div>
                )}
              </motion.div>
            )}
          </div>
        </div>

        {/* Subscribers */}
        <div className="flex flex-col gap-2">
          {subscribers.map((sub) => (
            <motion.div
              key={sub.id}
              animate={{
                borderColor:
                  step === 2 || step === 5 ? sub.color : "#333",
              }}
              className="w-20 h-12 rounded-lg bg-[#1a1a1a] border flex items-center justify-center text-xs"
            >
              {sub.label}
            </motion.div>
          ))}

          {/* Audit subscriber appears */}
          <AnimatePresence>
            {showAudit && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="w-20 h-12 rounded-lg bg-[#1a1a1a] border border-[#fbbf24] flex items-center justify-center text-xs"
              >
                <span className="text-[#fbbf24]">Audit</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Status */}
      <div className="mt-4 text-center text-sm">
        {step < 3 && (
          <span className="text-gray-500">
            Two subscribers receiving orders...
          </span>
        )}
        {step === 3 && (
          <span className="text-[#fbbf24]">
            New audit service subscribes. No code changes anywhere.
          </span>
        )}
        {step > 3 && (
          <span className="text-[#4ade80]">
            All three subscribers receive messages automatically
          </span>
        )}
      </div>

      {/* Key insight */}
      <div className="mt-4 pt-4 border-t border-[#333] text-xs text-center">
        <span className="text-gray-500">Publisher doesn&apos;t know </span>
        <span className="text-white">how many</span>
        <span className="text-gray-500"> subscribers exist</span>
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
