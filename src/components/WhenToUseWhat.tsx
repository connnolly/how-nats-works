interface UseCase {
  scenario: string;
  recommendation: string;
  color: string;
  why: string;
}

const USE_CASES: UseCase[] = [
  {
    scenario: "Real-time telemetry & metrics",
    recommendation: "Core NATS",
    color: "#4ade80",
    why: "Speed matters, occasional loss is fine",
  },
  {
    scenario: "Service-to-service requests",
    recommendation: "Request/Reply",
    color: "#4ade80",
    why: "Built-in timeouts, no extra infrastructure",
  },
  {
    scenario: "Work distribution",
    recommendation: "Queue Groups",
    color: "#4ade80",
    why: "Instant scaling, no coordination needed",
  },
  {
    scenario: "Event sourcing & replay",
    recommendation: "JetStream",
    color: "#60a5fa",
    why: "Need to replay history, at-least-once delivery",
  },
  {
    scenario: "Order processing & transactions",
    recommendation: "JetStream",
    color: "#60a5fa",
    why: "Can't lose messages, need acknowledgments",
  },
  {
    scenario: "IoT device communication",
    recommendation: "Core NATS + Leaf Nodes",
    color: "#fbbf24",
    why: "Lightweight protocol, edge-friendly",
  },
  {
    scenario: "Configuration & feature flags",
    recommendation: "KV Store",
    color: "#a78bfa",
    why: "Watch for changes, instant updates across services",
  },
  {
    scenario: "Session state & caching",
    recommendation: "KV Store",
    color: "#a78bfa",
    why: "TTL support, replicated, same connection",
  },
  {
    scenario: "File & artifact storage",
    recommendation: "Object Store",
    color: "#f472b6",
    why: "Large blobs, replicated, no separate S3",
  },
];

export function WhenToUseWhat() {
  return (
    <div className="border border-[#333] rounded-lg overflow-hidden">
      <div className="p-4 border-b border-[#333] bg-[#1a1a1a]">
        <div className="text-sm text-gray-500">WHEN TO USE WHAT</div>
      </div>
      <div className="divide-y divide-[#333]">
        {USE_CASES.map((useCase, i) => (
          <div key={i} className="p-4 flex flex-col gap-1">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm">{useCase.scenario}</span>
              <span
                className="text-sm font-medium whitespace-nowrap"
                style={{ color: useCase.color }}
              >
                {useCase.recommendation}
              </span>
            </div>
            <div className="text-xs text-gray-500">{useCase.why}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
