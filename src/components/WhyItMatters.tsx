import { ReactNode } from "react";

interface WhyItMattersProps {
  children: ReactNode;
}

export function WhyItMatters({ children }: WhyItMattersProps) {
  return (
    <div className="mt-6 p-4 border-l-2 border-[#4ade80] bg-[#4ade80]/5">
      <p className="text-sm">
        <strong className="text-white">Why this matters:</strong>{" "}
        <span className="text-gray-400">{children}</span>
      </p>
    </div>
  );
}
