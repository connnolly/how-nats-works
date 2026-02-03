"use client";

import { motion } from "framer-motion";
import { useDiagramPlayback } from "./useDiagramPlayback";
import { DiagramControls } from "./DiagramControls";

export function TemporalDecouplingDemo() {
  const { step, isPlaying, play, pause, next, prev, totalSteps, containerProps } =
    useDiagramPlayback(4, 2500);

  // Derive state from step
  type Phase = "publishing" | "offline" | "reconnect" | "replay";
  const phases: Phase[] = ["publishing", "offline", "reconnect", "replay"];
  const phase = phases[step];

  const subscriberOnline = phase === "publishing" || phase === "reconnect" || phase === "replay";
  const messages =
    phase === "publishing"
      ? [1, 2, 3]
      : [1, 2, 3, 4, 5, 6];
  const receivedMessages =
    phase === "replay"
      ? [1, 2, 3, 4, 5, 6]
      : [1, 2, 3];
  const replayPosition = phase === "replay" ? 6 : phase === "reconnect" ? 3 : 0;

  return (
    <div className="border border-[#333] rounded-lg p-6 bg-[#0a0a0a]" {...containerProps}>
      <div className="flex justify-between items-start gap-4">
        {/* Publisher */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-16 h-16 rounded-lg bg-[#1a1a1a] border border-[#4ade80] flex items-center justify-center text-xs">
            PUB
          </div>
          <span className="text-xs text-gray-500">Publisher</span>
          <span className="text-xs text-[#4ade80]">
            {phase === "offline" ? "still sending..." : ""}
          </span>
        </div>

        {/* JetStream */}
        <div className="flex-1 flex flex-col items-center">
          <div className="text-xs text-gray-500 mb-2">JETSTREAM STREAM</div>
          <div className="flex gap-1 overflow-hidden">
            {messages.map((msg, i) => (
              <motion.div
                key={msg}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={`w-8 h-8 rounded border flex items-center justify-center text-xs ${
                  i < replayPosition && phase === "replay"
                    ? "border-[#4ade80] bg-[#4ade80]/20"
                    : "border-[#60a5fa]"
                }`}
              >
                {msg}
              </motion.div>
            ))}
          </div>
          <div className="text-xs text-gray-500 mt-2">
            {messages.length} messages persisted
          </div>
        </div>

        {/* Subscriber */}
        <div className="flex flex-col items-center gap-2">
          <motion.div
            animate={{
              borderColor: subscriberOnline ? "#4ade80" : "#ef4444",
              opacity: subscriberOnline ? 1 : 0.5,
            }}
            className="w-16 h-16 rounded-lg bg-[#1a1a1a] border flex items-center justify-center text-xs"
          >
            SUB
          </motion.div>
          <span className="text-xs text-gray-500">Consumer</span>
          <span
            className={`text-xs ${
              subscriberOnline ? "text-[#4ade80]" : "text-[#ef4444]"
            }`}
          >
            {subscriberOnline ? "online" : "offline"}
          </span>
        </div>
      </div>

      {/* Received messages */}
      <div className="mt-4 pt-4 border-t border-[#333]">
        <div className="text-xs text-gray-500 mb-2">CONSUMER RECEIVED:</div>
        <div className="flex gap-1">
          {receivedMessages.map((msg) => (
            <div
              key={msg}
              className="w-8 h-8 rounded border border-[#4ade80] bg-[#4ade80]/10 flex items-center justify-center text-xs text-[#4ade80]"
            >
              {msg}
            </div>
          ))}
          {phase === "replay" && receivedMessages.length > 3 && (
            <span className="text-xs text-[#4ade80] ml-2 self-center">
              ← caught up!
            </span>
          )}
        </div>
      </div>

      {/* Status */}
      <div className="mt-4 text-center text-sm">
        {phase === "publishing" && (
          <span className="text-gray-500">
            Publisher and consumer in sync...
          </span>
        )}
        {phase === "offline" && (
          <span className="text-[#fbbf24]">
            Consumer goes offline. Messages keep arriving. JetStream stores
            them.
          </span>
        )}
        {phase === "reconnect" && (
          <span className="text-[#60a5fa]">
            Consumer reconnects. JetStream knows where it left off.
          </span>
        )}
        {phase === "replay" && (
          <span className="text-[#4ade80]">
            Missed messages replayed automatically. No data loss.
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
