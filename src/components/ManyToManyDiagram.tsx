"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function ManyToManyDiagram() {
  const [mode, setMode] = useState<"http" | "nats">("http");

  return (
    <div className="border border-[#333] rounded-lg overflow-hidden">
      {/* Toggle */}
      <div className="flex border-b border-[#333]">
        <button
          onClick={() => setMode("http")}
          className={`flex-1 px-4 py-3 text-sm transition-colors ${
            mode === "http"
              ? "bg-[#1a1a1a] text-white"
              : "bg-transparent text-gray-500 hover:text-gray-300"
          }`}
        >
          HTTP / gRPC (1:1)
        </button>
        <button
          onClick={() => setMode("nats")}
          className={`flex-1 px-4 py-3 text-sm transition-colors ${
            mode === "nats"
              ? "bg-[#4ade80]/20 text-[#4ade80]"
              : "bg-transparent text-gray-500 hover:text-gray-300"
          }`}
        >
          NATS (M:N)
        </button>
      </div>

      {/* Diagram */}
      <div className="p-6 min-h-[280px]">
        <AnimatePresence mode="wait">
          {mode === "http" ? (
            <motion.div
              key="http"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* HTTP Architecture */}
              <div className="flex flex-col md:flex-row justify-between items-start gap-6 md:gap-4">
                {/* Services */}
                <div className="space-y-3">
                  <div className="text-xs text-gray-500 mb-2">SERVICES</div>
                  {["Order API", "User API", "Payment API"].map((svc) => (
                    <div
                      key={svc}
                      className="w-24 h-12 border border-[#60a5fa] rounded flex items-center justify-center text-xs"
                    >
                      {svc}
                    </div>
                  ))}
                </div>

                {/* Middleware Stack */}
                <div className="flex flex-col items-center gap-2">
                  <div className="text-xs text-gray-500 mb-1">REQUIRED</div>
                  <div className="w-28 py-2 border border-[#fbbf24] rounded text-xs text-center text-[#fbbf24]">
                    Load Balancer
                  </div>
                  <div className="text-gray-500">↓</div>
                  <div className="w-28 py-2 border border-[#f472b6] rounded text-xs text-center text-[#f472b6]">
                    Service Mesh
                  </div>
                  <div className="text-gray-500">↓</div>
                  <div className="w-28 py-2 border border-[#a78bfa] rounded text-xs text-center text-[#a78bfa]">
                    Discovery
                  </div>
                </div>

                {/* Clients */}
                <div className="space-y-3">
                  <div className="text-xs text-gray-500 mb-2">CLIENTS</div>
                  {["Web App", "Mobile", "Partner"].map((client) => (
                    <div
                      key={client}
                      className="w-20 h-12 border border-[#333] rounded flex items-center justify-center text-xs"
                    >
                      {client}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 text-center space-y-1">
                <p className="text-sm text-gray-500">
                  Each connection is point-to-point
                </p>
                <p className="text-xs text-gray-600">
                  Adding an audit service? Modify every producer.
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="nats"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* NATS Architecture */}
              <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-4">
                {/* Publishers */}
                <div className="space-y-3">
                  <div className="text-xs text-gray-500 mb-2">PUBLISHERS</div>
                  {["Order API", "User API", "Payment API"].map((svc) => (
                    <motion.div
                      key={svc}
                      initial={{ x: -10 }}
                      animate={{ x: 0 }}
                      className="w-24 h-12 border border-[#4ade80] rounded flex items-center justify-center text-xs"
                    >
                      {svc}
                    </motion.div>
                  ))}
                </div>

                {/* NATS */}
                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 rounded-full border-2 border-[#4ade80] flex items-center justify-center bg-[#4ade80]/10">
                    <span className="text-[#4ade80] text-sm font-bold">
                      NATS
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-gray-500">
                    subject: orders.&gt;
                  </div>
                </div>

                {/* Subscribers */}
                <div className="space-y-3">
                  <div className="text-xs text-gray-500 mb-2">SUBSCRIBERS</div>
                  {[
                    { name: "Processor", color: "#4ade80" },
                    { name: "Analytics", color: "#60a5fa" },
                    { name: "Audit Log", color: "#fbbf24" },
                  ].map((sub, i) => (
                    <motion.div
                      key={sub.name}
                      initial={{ x: 10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="w-20 h-12 border rounded flex items-center justify-center text-xs"
                      style={{ borderColor: sub.color }}
                    >
                      {sub.name}
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="mt-6 text-center space-y-1">
                <p className="text-sm text-[#4ade80]">
                  All subscribers receive all messages
                </p>
                <p className="text-xs text-gray-500">
                  Adding audit? Just subscribe. Zero changes to publishers.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
