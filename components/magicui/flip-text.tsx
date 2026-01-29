"use client";

import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import React, { useEffect, useState } from "react";

interface FlipTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function FlipText({ children, className, delay = 0 }: FlipTextProps) {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
          }, delay);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <motion.span
        initial={{ opacity: 0, rotateX: 90 }}
        animate={isVisible ? { opacity: 1, rotateX: 0 } : {}}
        transition={{
          duration: 0.8,
          ease: [0.16, 1, 0.3, 1],
          delay: delay / 1000,
        }}
        style={{ display: "inline-block", backfaceVisibility: "hidden" }}
        className="relative whitespace-pre-line"
      >
        {typeof children === "string" ? (
          <span className="relative inline-block whitespace-pre-line">
            <span className="absolute inset-0 bg-blue-200/50 -rotate-1 sm:-rotate-2" />
            <span className="relative">{children}</span>
          </span>
        ) : (
          children
        )}
      </motion.span>
    </div>
  );
}
