"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "What's included in the setup?",
    answer: "We handle everything: design, development, content creation, AI training, and deployment. Setup is free on annual plans."
  },
  {
    question: "Can I switch plans later?",
    answer: "Yes, you can upgrade or downgrade at any time. Changes take effect on your next billing cycle."
  },
  {
    question: "Do you offer custom solutions?",
    answer: "Absolutely. The Scale plan is fully customizable. Contact us to discuss your specific needs."
  },
  {
    question: "What payment methods do you accept?",
    answer: "UPI, bank transfer, credit/debit cards, and international wire transfers."
  },
  {
    question: "Is there a contract or lock-in period?",
    answer: "No long-term contracts. All plans are month-to-month with 30-day cancellation notice."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="w-full flex flex-col">
      {faqs.map((faq, index) => (
        <div key={index} className="border-b border-[#E5E5E5] last:border-0">
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full flex items-center justify-between py-6 text-left"
          >
            <span className="font-heading font-semibold text-lg tracking-wide uppercase">{faq.question}</span>
            <span className={`text-orbit transition-transform duration-300 ${openIndex === index ? 'rotate-45' : ''}`}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </button>
          <AnimatePresence>
            {openIndex === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pb-6 text-[#555] font-light leading-relaxed">
                  {faq.answer}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
