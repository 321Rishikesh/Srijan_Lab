"use client";

import { motion } from "framer-motion";
import React, { useState, useRef, useEffect } from "react";

interface BoxRevealProps {
  children: React.ReactNode;
  boxColor?: string;
  duration?: number;
  className?: string
  ;
}

export function BoxReveal({
  children,
  boxColor = "#5046e6",
  duration = 0.5,
  className,
}: BoxRevealProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className || ""}`}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={isVisible ? { opacity: 1 } : {}}
        transition={{ duration: 0.1, delay: duration }}
      >
        {children}
      </motion.div>
      <motion.div
        initial={{ left: 0 }}
        animate={isVisible ? { left: "100%" } : {}}
        transition={{ duration, ease: "easeInOut" }}
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: boxColor,
          zIndex: 20,
        }}
      />
    </div>
  );
}
