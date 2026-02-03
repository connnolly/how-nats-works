"use client";

import { ReactNode } from "react";
import { useContentToggle } from "./ContentToggle";

interface SmartLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

export function SmartLink({ href, children, className = "" }: SmartLinkProps) {
  const { showExtras } = useContentToggle();

  if (!showExtras) {
    return <span className={className}>{children}</span>;
  }

  return (
    <a
      href={href}
      className={className || "text-[#4ade80] hover:underline"}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}
