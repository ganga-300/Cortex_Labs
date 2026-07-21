"use client";

import { motion } from "framer-motion";

const defaultItems = [
  "Websites",
  "AI Chatbots",
  "WhatsApp Automation",
  "Dashboards",
  "SEO",
  "Email Systems",
  "Analytics",
  "Security",
];

export const Marquee = ({ items = defaultItems }: { items?: string[] }) => {
  // Duplicate items to ensure smooth infinite scrolling
  const marqueeItems = [...items, ...items, ...items];

  return (
    <div className="overflow-hidden whitespace-nowrap border-y border-border py-4 md:py-6 bg-white w-full">
      <motion.div
        className="inline-flex items-center"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 30, // Adjust speed here
        }}
      >
        {marqueeItems.map((item, index) => (
          <div
            key={index}
            className="flex items-center font-heading font-bold text-xl md:text-2xl uppercase tracking-wide text-[#d4d4d4] px-6 md:px-12"
          >
            {item}
            <span className="inline-block w-1.5 h-1.5 bg-orbit rounded-full mx-6 md:mx-12"></span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};
