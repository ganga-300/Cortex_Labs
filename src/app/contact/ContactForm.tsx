"use client";

import { useState } from "react";
import { Reveal } from "@/components/shared/Reveal";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setTimeout(() => setIsSent(false), 3000);
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col">
      <div className="py-6 border-b border-border">
        <label className="block font-heading font-semibold text-[0.6875rem] tracking-[0.15em] uppercase text-[#888] mb-3">
          Full Name
        </label>
        <input
          type="text"
          required
          placeholder="John Doe"
          className="w-full text-base text-foreground py-2 border-0 border-b-[1.5px] border-transparent bg-transparent focus:border-orbit outline-none placeholder:text-[#ccc] transition-colors"
        />
      </div>

      <div className="py-6 border-b border-border">
        <label className="block font-heading font-semibold text-[0.6875rem] tracking-[0.15em] uppercase text-[#888] mb-3">
          Email Address
        </label>
        <input
          type="email"
          required
          placeholder="john@example.com"
          className="w-full text-base text-foreground py-2 border-0 border-b-[1.5px] border-transparent bg-transparent focus:border-orbit outline-none placeholder:text-[#ccc] transition-colors"
        />
      </div>

      <div className="py-6 border-b border-border">
        <label className="block font-heading font-semibold text-[0.6875rem] tracking-[0.15em] uppercase text-[#888] mb-3">
          Phone Number
        </label>
        <input
          type="tel"
          required
          placeholder="+91 98765 43210"
          className="w-full text-base text-foreground py-2 border-0 border-b-[1.5px] border-transparent bg-transparent focus:border-orbit outline-none placeholder:text-[#ccc] transition-colors"
        />
      </div>

      <div className="py-6 border-b border-border">
        <label className="block font-heading font-semibold text-[0.6875rem] tracking-[0.15em] uppercase text-[#888] mb-3">
          Business Name
        </label>
        <input
          type="text"
          placeholder="Your Company Ltd."
          className="w-full text-base text-foreground py-2 border-0 border-b-[1.5px] border-transparent bg-transparent focus:border-orbit outline-none placeholder:text-[#ccc] transition-colors"
        />
      </div>

      <div className="py-6 border-b border-border">
        <label className="block font-heading font-semibold text-[0.6875rem] tracking-[0.15em] uppercase text-[#888] mb-3">
          Monthly Budget
        </label>
        <select
          defaultValue=""
          className="w-full text-base text-foreground py-2 border-0 border-b-[1.5px] border-transparent bg-transparent focus:border-orbit outline-none appearance-none transition-colors"
        >
          <option value="" disabled>Select an option</option>
          <option value="under-15k">Under ₹15,000</option>
          <option value="15k-30k">₹15,000–₹30,000</option>
          <option value="30k-50k">₹30,000–₹50,000</option>
          <option value="50k+">₹50,000+</option>
        </select>
      </div>

      <div className="py-6 border-b border-border mb-12">
        <label className="block font-heading font-semibold text-[0.6875rem] tracking-[0.15em] uppercase text-[#888] mb-3">
          Tell us about your project
        </label>
        <textarea
          required
          placeholder="What are you looking to achieve?"
          className="w-full text-base text-foreground py-2 border-0 border-b-[1.5px] border-transparent bg-transparent focus:border-orbit outline-none placeholder:text-[#ccc] resize-y min-h-[120px] transition-colors"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting || isSent}
        className="px-10 py-4 bg-orbit text-white font-heading font-semibold text-[0.8125rem] tracking-[0.1em] uppercase hover:bg-orbit-dark transition-colors self-start"
      >
        {isSubmitting ? "SENDING..." : isSent ? "MESSAGE SENT ✓" : "SUBMIT ENQUIRY"}
      </button>
    </form>
  );
}
