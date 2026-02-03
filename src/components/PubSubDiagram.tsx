"use client";

import { motion } from "framer-motion";
import { useDiagramPlayback } from "./useDiagramPlayback";
import { DiagramControls } from "./DiagramControls";

export function PubSubDiagram() {
  const { step, isPlaying, play, pause, next, prev, totalSteps, containerProps } =
    useDiagramPlayback(4, 1500);

  return (
    <div className="border border-[#333] rounded-lg p-6 bg-[#0a0a0a]" {...containerProps}>
      <div className="flex items-center justify-between gap-4">
        {/* Publisher */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-16 h-16 rounded-lg bg-[#1a1a1a] border border-[#333] flex items-center justify-center text-xs">
            PUB
          </div>
          <span className="text-xs text-gray-500">Publisher</span>
        </div>

        {/* NATS Server */}
        <div className="flex-1 flex flex-col items-center gap-2">
          {/* Message animation */}
          <div className="relative w-full h-8">
            {step >= 1 && (
              <motion.div
                initial={{ x: 0, opacity: 0 }}
                animate={{ x: "50%", opacity: step === 1 ? 1 : 0.3 }}
                className="absolute left-0 top-1/2 -translate-y-1/2"
              >
                <div className="px-2 py-1 bg-[#4ade80] text-black text-xs rounded">
                  MSG
                </div>
              </motion.div>
            )}
          </div>

          <div className="w-20 h-20 rounded-full bg-[#1a1a1a] border-2 border-[#4ade80] flex items-center justify-center">
            <span className="text-[#4ade80] text-xs font-bold">NATS</span>
          </div>

          {/* Fan-out arrows */}
          <div className="relative w-full h-8">
            {step >= 2 && (
              <>
                <motion.div
                  initial={{ opacity: 0, x: "50%" }}
                  animate={{ opacity: 1, x: "100%" }}
                  transition={{ delay: 0 }}
                  className="absolute top-0 left-0"
                >
                  <div className="px-2 py-1 bg-[#4ade80] text-black text-xs rounded">
                    MSG
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: "50%" }}
                  animate={{ opacity: 1, x: "100%" }}
                  transition={{ delay: 0.1 }}
                  className="absolute bottom-0 left-0"
                >
                  <div className="px-2 py-1 bg-[#4ade80] text-black text-xs rounded">
                    MSG
                  </div>
                </motion.div>
              </>
            )}
          </div>
        </div>

        {/* Subscribers */}
        <div className="flex flex-col gap-2">
          <div className="flex flex-col items-center gap-1">
            <motion.div
              animate={{
                borderColor: step >= 3 ? "#4ade80" : "#333",
              }}
              className="w-14 h-14 rounded-lg bg-[#1a1a1a] border flex items-center justify-center text-xs"
            >
              SUB
            </motion.div>
            <span className="text-xs text-gray-500">Sub 1</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <motion.div
              animate={{
                borderColor: step >= 3 ? "#4ade80" : "#333",
              }}
              className="w-14 h-14 rounded-lg bg-[#1a1a1a] border flex items-center justify-center text-xs"
            >
              SUB
            </motion.div>
            <span className="text-xs text-gray-500">Sub 2</span>
          </div>
        </div>
      </div>

      <div className="mt-4 text-center text-sm text-gray-500">
        {step === 0 && "Publisher sends message..."}
        {step === 1 && "Message arrives at NATS..."}
        {step === 2 && "NATS fans out to all subscribers..."}
        {step === 3 && "All subscribers receive the message"}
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
