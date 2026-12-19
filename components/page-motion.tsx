"use client";
import { useLayoutEffect, useRef } from "react";
import { mountMotion } from "@/lib/motion";
export default function PageMotion({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  const page = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => mountMotion(page.current), []);
  return (
    <div ref={page} className={className}>
      {children}
    </div>
  );
}
