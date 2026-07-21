"use client";

import { motion, useInView, Variants } from "framer-motion";
import { useRef, ReactNode } from "react";

interface MechanicalShutterProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "horizontal" | "vertical";
}

/**
 * Mechanical Shutter Reveal Animation
 * Two industrial panels slide away to reveal the content.
 */
export default function MechanicalShutter({
  children,
  className = "",
  delay = 0.2,
  direction = "vertical",
}: MechanicalShutterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const panelVariants: Variants = {
    hidden: {
      scaleY: direction === "vertical" ? 1 : undefined,
      scaleX: direction === "horizontal" ? 1 : undefined,
    },
    visible: {
      scaleY: direction === "vertical" ? 0 : undefined,
      scaleX: direction === "horizontal" ? 0 : undefined,
      transition: { 
        duration: 0.8, 
        ease: [0.45, 0, 0.55, 1], // Custom cubic-bezier is valid when typed as Variants
        delay 
      },
    },
  };

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: delay + 0.4 }}
      >
        {children}
      </motion.div>

      {/* Shutter Panels */}
      {/* Top/Left Panel */}
      <motion.div
        className="absolute inset-0 bg-[#111111] z-20"
        variants={panelVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        style={{ 
          height: direction === "vertical" ? "50.5%" : "100%", 
          width: direction === "vertical" ? "100%" : "50.5%",
          top: 0,
          left: 0,
          originY: 0,
          originX: 0,
        }}
      />
      {/* Bottom/Right Panel */}
      <motion.div
        className="absolute inset-0 bg-[#111111] z-20"
        variants={panelVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        style={{ 
          height: direction === "vertical" ? "50.5%" : "100%", 
          width: direction === "vertical" ? "100%" : "50.5%",
          top: direction === "vertical" ? "50%" : 0,
          left: direction === "vertical" ? 0 : "50%",
          originY: 1,
          originX: 1,
        }}
      />
    </div>
  );
}
