import { ReactNode } from "react";

interface TerminalBoxProps {
  children: ReactNode;
  className?: string;
}

export function TerminalBox({ children, className = "" }: TerminalBoxProps) {
  return (
    <div className={`bg-[#1a1a1a] rounded-lg overflow-hidden ${className}`}>
      {/* Window chrome */}
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-[#333]">
        <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
      </div>
      {/* Content */}
      <div className="p-4 overflow-x-auto">
        <pre className="text-sm leading-relaxed whitespace-pre-wrap">
          {children}
        </pre>
      </div>
    </div>
  );
}

interface TerminalLineProps {
  prompt?: string;
  command?: string;
  output?: string;
  highlight?: "green" | "yellow" | "red";
}

export function TerminalLine({ prompt = "$", command, output, highlight }: TerminalLineProps) {
  const colorMap: Record<string, string> = {
    green: "text-[#4ade80]",
    yellow: "text-[#fbbf24]",
    red: "text-[#f87171]",
  };
  const highlightColor = highlight ? colorMap[highlight] ?? "" : "";

  if (output) {
    return <div className={highlightColor}>{output}</div>;
  }

  return (
    <div>
      <span className="text-gray-500">{prompt} </span>
      <span className="text-white">{command}</span>
    </div>
  );
}
