"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Sparkles,
} from "lucide-react";

const faqs = [
  {
    question: "Is there a free trial available?",
    answer:
      "Yes. You can start with a free trial and explore all core features before upgrading to a premium plan.",
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer:
      "Absolutely. You can cancel, upgrade, or downgrade your subscription at any time directly from your dashboard.",
  },
  {
    question: "Do you support third-party integrations?",
    answer:
      "Yes. We support integrations with OpenAI, Slack, GitHub, Stripe, Vercel, and many other modern tools.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Security is our top priority. We use enterprise-grade encryption, secure APIs, and advanced monitoring systems.",
  },
  {
    question: "Do you provide API access?",
    answer:
      "Yes. All Pro and Enterprise plans include developer API access with detailed documentation.",
  },
  {
    question: "Can multiple team members collaborate?",
    answer:
      "Yes. Team collaboration features are available on all paid plans with advanced permission controls.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "Yes. We provide a 14-day money-back guarantee if you're not satisfied with the platform.",
  },
  {
    question: "Do you offer custom enterprise solutions?",
    answer:
      "Absolutely. Enterprise customers receive dedicated infrastructure, custom AI workflows, and priority support.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-white py-24 dark:bg-[#030712]"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-500/20" />

        <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/20" />

        <div className="absolute right-0 top-40 h-[300px] w-[300px] rounded-full bg-fuchsia-500/10 blur-3xl dark:bg-fuchsia-500/20" />
      </div>

      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 dark:border-white/10 dark:bg-white/5">
            <Sparkles className="h-4 w-4 text-violet-500" />

            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
              Frequently Asked Questions
            </span>
          </div>

          <h2 className="text-4xl font-black tracking-tight text-gray-900 dark:text-white md:text-6xl">
            Got Questions?
            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
              {" "}
              We’ve Got Answers
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">
            Everything you need to know about our AI SaaS platform,
            pricing, integrations, and enterprise features.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="mt-20 space-y-5">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.05,
                }}
                className="group overflow-hidden rounded-[28px] border border-gray-200 bg-white/80 shadow-[0_10px_40px_rgba(0,0,0,0.06)] backdrop-blur-2xl transition-all duration-300 hover:border-violet-500/20 hover:shadow-[0_20px_60px_rgba(139,92,246,0.12)] dark:border-white/10 dark:bg-white/[0.03]"
              >
                {/* Question */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex w-full items-center justify-between px-6 py-6 text-left"
                >
                  <h3 className="pr-6 text-lg font-semibold text-gray-900 dark:text-white">
                    {faq.question}
                  </h3>

                  <motion.div
                    animate={{
                      rotate: isOpen ? 45 : 0,
                    }}
                    transition={{
                      duration: 0.25,
                    }}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-gray-200 bg-gray-50 dark:border-white/10 dark:bg-white/5"
                  >
                    <Plus className="h-5 w-5 text-violet-500" />
                  </motion.div>
                </button>

                {/* Answer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.3,
                      }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6">
                        <div className="rounded-2xl border border-violet-500/10 bg-gradient-to-br from-violet-500/[0.04] to-cyan-500/[0.04] p-5 dark:border-white/5">
                          <p className="leading-7 text-gray-600 dark:text-gray-400">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}