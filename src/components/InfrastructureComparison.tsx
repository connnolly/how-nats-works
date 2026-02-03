"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function InfrastructureComparison() {
  const [showNats, setShowNats] = useState(false);

  return (
    <div className="border border-[#333] rounded-lg overflow-hidden">
      {/* Toggle */}
      <div className="flex border-b border-[#333]">
        <button
          onClick={() => setShowNats(false)}
          className={`flex-1 px-4 py-3 text-sm transition-colors ${
            !showNats
              ? "bg-[#1a1a1a] text-white"
              : "bg-transparent text-gray-500 hover:text-gray-300"
          }`}
        >
          Traditional Stack
        </button>
        <button
          onClick={() => setShowNats(true)}
          className={`flex-1 px-4 py-3 text-sm transition-colors ${
            showNats
              ? "bg-[#4ade80]/20 text-[#4ade80]"
              : "bg-transparent text-gray-500 hover:text-gray-300"
          }`}
        >
          With NATS
        </button>
      </div>

      {/* Content */}
      <div className="p-6 min-h-[320px]">
        <AnimatePresence mode="wait">
          {!showNats ? (
            <motion.div
              key="traditional"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-3"
            >
              <div className="text-xs text-gray-500 mb-4">
                TYPICAL MICROSERVICES INFRASTRUCTURE
              </div>

              {/* Service Mesh */}
              <div className="border border-[#f472b6] rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#f472b6]">Service Mesh</span>
                  <span className="text-xs text-gray-500">
                    Istio, Linkerd, Consul
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Sidecars, mTLS, traffic routing, retries
                </p>
              </div>

              {/* Service Discovery */}
              <div className="border border-[#fbbf24] rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#fbbf24]">
                    Service Discovery
                  </span>
                  <span className="text-xs text-gray-500">
                    Consul, etcd, Eureka
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Registry, health checks, DNS
                </p>
              </div>

              {/* Load Balancer */}
              <div className="border border-[#60a5fa] rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#60a5fa]">Load Balancer</span>
                  <span className="text-xs text-gray-500">
                    NGINX, HAProxy, ALB
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Routing rules, sticky sessions, health probes
                </p>
              </div>

              {/* Message Broker */}
              <div className="border border-[#a78bfa] rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#a78bfa]">Message Broker</span>
                  <span className="text-xs text-gray-500">
                    Kafka, RabbitMQ, SQS
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Topics, partitions, consumer groups, schemas
                </p>
              </div>

              {/* Cache */}
              <div className="border border-[#fb7185] rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#fb7185]">Cache / KV Store</span>
                  <span className="text-xs text-gray-500">Redis, Memcached</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Session state, distributed locks, pub/sub
                </p>
              </div>

              <div className="pt-4 text-center">
                <span className="text-sm text-gray-500">
                  5+ systems to install, configure, and operate
                </span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="nats"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col items-center justify-center h-full"
            >
              <div className="text-xs text-gray-500 mb-6">
                NATS PROVIDES ALL OF THIS
              </div>

              <div className="w-32 h-32 rounded-full border-4 border-[#4ade80] flex items-center justify-center bg-[#4ade80]/10">
                <span className="text-[#4ade80] text-2xl font-bold">NATS</span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-[#4ade80]">✓</span>
                  <span className="text-gray-400">Service discovery</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#4ade80]">✓</span>
                  <span className="text-gray-400">Load balancing</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#4ade80]">✓</span>
                  <span className="text-gray-400">Pub/Sub messaging</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#4ade80]">✓</span>
                  <span className="text-gray-400">Request/Reply RPC</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#4ade80]">✓</span>
                  <span className="text-gray-400">Persistent streams</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#4ade80]">✓</span>
                  <span className="text-gray-400">Key/Value store</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#4ade80]">✓</span>
                  <span className="text-gray-400">Multi-tenancy</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#4ade80]">✓</span>
                  <span className="text-gray-400">Edge connectivity</span>
                </div>
              </div>

              <div className="mt-6 text-center">
                <span className="text-sm text-[#4ade80]">
                  Single binary. 20MB. Zero dependencies.
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
