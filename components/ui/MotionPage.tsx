"use client";

import { motion, useReducedMotion } from "framer-motion";
import * as React from "react";

export function MotionPage({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10, filter: "blur(8px)" }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, filter: "blur(8px)" }}
      transition={{
        duration: reduce ? 0.12 : 0.32,
        ease: [0.2, 0.8, 0.2, 1],
      }}
      className="flex-1"
    >
      {children}
    </motion.div>
  );
}

