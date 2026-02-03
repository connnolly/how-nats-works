"use client";

import { motion } from "framer-motion";
import { useDiagramPlayback } from "./useDiagramPlayback";
import { DiagramControls } from "./DiagramControls";

export function JetStreamDiagram() {
  const { step, isPlaying, play, pause, next, prev, totalSteps, containerProps } =
    useDiagramPlayback(6, 1500);

  const messages = [1, 2, 3, 4, 5, 6, 7, 8];
  // Map step to consumerPos: step 0 → pos 2, step 1 → pos 3, etc.
  const consumerPos = step + 2;

  return (
    <div className="border border-[#333] rounded-lg p-6 bg-[#0a0a0a]" {...containerProps}>
      <div className="mb-4">
        <div className="text-xs text-gray-500 mb-2">STREAM: orders</div>
        <div className="flex gap-1 overflow-x-auto pb-2">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              animate={{
                backgroundColor: i < consumerPos ? "#1a1a1a" : "#0a0a0a",
                borderColor: i === consumerPos ? "#4ade80" : "#333",
              }}
              className="w-12 h-12 rounded border flex items-center justify-center text-xs flex-shrink-0"
            >
              {msg}
            </motion.div>
          ))}
          <div className="w-12 h-12 rounded border border-dashed border-[#333] flex items-center justify-center text-xs text-gray-500 flex-shrink-0">
            ...
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-xs text-gray-500">CONSUMER:</div>
        <motion.div
          animate={{ x: consumerPos * 52 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="flex flex-col items-center"
        >
          <div className="text-[#4ade80] text-lg">▼</div>
          <div className="text-xs text-[#4ade80]">pos: {consumerPos + 1}</div>
        </motion.div>
      </div>

      <div className="mt-4 pt-4 border-t border-[#333] flex justify-between text-xs text-gray-500">
        <span>← processed</span>
        <span>pending →</span>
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
