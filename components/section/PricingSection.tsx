"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const monthlyPlans = [
  {
    name: "Starter",
    price: "$19",
    description: "Perfect for individuals and small startups.",
    features: [
      "AI Workflow Automation",
      "Basic Analytics",
      "3 Team Members",
      "Email Support",
      "10GB Cloud Storage",
    ],
    button: "Start Free Trial",
    popular: false,
  },
  {
    name: "Pro",
    price: "$49",
    description: "Best for scaling startups and growing teams.",
    features: [
      "Advanced AI Automation",
      "Realtime Analytics",
      "Unlimited Projects",
      "Priority Support",
      "100GB Cloud Storage",
      "Custom Integrations",
    ],
    button: "Upgrade Now",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Advanced infrastructure for large businesses.",
    features: [
      "Unlimited Everything",
      "Dedicated Infrastructure",
      "Enterprise Security",
      "24/7 Dedicated Support",
      "Advanced Permissions",
      "Custom AI Models",
    ],
    button: "Contact Sales",
    popular: false,
  },
];

const yearlyPlans = [
  {
    name: "Starter",
    price: "$15",
    description: "Perfect for individuals and small startups.",
    features: [
      "AI Workflow Automation",
      "Basic Analytics",
      "3 Team Members",
      "Email Support",
      "10GB Cloud Storage",
    ],
    button: "Start Free Trial",
    popular: false,
  },
  {
    name: "Pro",
    price: "$39",
    description: "Best for scaling startups and growing teams.",
    features: [
      "Advanced AI Automation",
      "Realtime Analytics",
      "Unlimited Projects",
      "Priority Support",
      "100GB Cloud Storage",
      "Custom Integrations",
    ],
    button: "Upgrade Now",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Advanced infrastructure for large businesses.",
    features: [
      "Unlimited Everything",
      "Dedicated Infrastructure",
      "Enterprise Security",
      "24/7 Dedicated Support",
      "Advanced Permissions",
      "Custom AI Models",
    ],
    button: "Contact Sales",
    popular: false,
  },
];

export default function PricingSection() {
  const [yearly, setYearly] = useState(false);

  const plans = yearly ? yearlyPlans : monthlyPlans;

  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-white py-24 dark:bg-[#030712]"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-500/20" />

        <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/20" />

        <div className="absolute right-0 top-40 h-[300px] w-[300px] rounded-full bg-fuchsia-500/10 blur-3xl dark:bg-fuchsia-500/20" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 dark:border-white/10 dark:bg-white/5">
            <Sparkles className="h-4 w-4 text-violet-500" />

            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
              Flexible Pricing Plans
            </span>
          </div>

          <h2 className="text-4xl font-black tracking-tight text-gray-900 dark:text-white md:text-6xl">
            Simple Pricing For
            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
              {" "}
              Modern Teams
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">
            Choose the perfect plan for your startup, business, or
            enterprise infrastructure.
          </p>

          {/* Toggle */}
          <div className="mt-10 flex items-center justify-center">
            <div className="flex items-center rounded-full border border-gray-200 bg-gray-100 p-1 dark:border-white/10 dark:bg-white/5">
              <button
                onClick={() => setYearly(false)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                  !yearly
                    ? "bg-white text-gray-900 shadow-sm dark:bg-white dark:text-black"
                    : "text-gray-500 dark:text-gray-400"
                }`}
              >
                Monthly
              </button>

              <button
                onClick={() => setYearly(true)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                  yearly
                    ? "bg-white text-gray-900 shadow-sm dark:bg-white dark:text-black"
                    : "text-gray-500 dark:text-gray-400"
                }`}
              >
                Yearly
                <span className="ml-2 rounded-full bg-emerald-500/10 px-2 py-1 text-xs text-emerald-600 dark:text-emerald-400">
                  -20%
                </span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              whileHover={{
                y: -8,
              }}
              className={`group relative overflow-hidden rounded-[32px] border backdrop-blur-2xl transition-all duration-500 ${
                plan.popular
                  ? "border-violet-500/30 bg-gradient-to-b from-violet-500/10 to-cyan-500/10 p-8 shadow-[0_20px_80px_rgba(139,92,246,0.25)]"
                  : "border-gray-200 bg-white/80 p-8 shadow-[0_10px_50px_rgba(0,0,0,0.08)] dark:border-white/10 dark:bg-white/[0.03]"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute right-6 top-6 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 px-4 py-2 text-xs font-semibold text-white shadow-lg">
                  Most Popular
                </div>
              )}

              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-cyan-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative z-10">
                {/* Plan */}
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {plan.name}
                </h3>

                <p className="mt-3 text-gray-600 dark:text-gray-400">
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mt-8 flex items-end gap-2">
                  <h4 className="text-5xl font-black tracking-tight text-gray-900 dark:text-white">
                    {plan.price}
                  </h4>

                  {plan.price !== "Custom" && (
                    <span className="mb-1 text-gray-500 dark:text-gray-400">
                      /month
                    </span>
                  )}
                </div>

                {/* Features */}
                <div className="mt-10 space-y-4">
                  {plan.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3"
                    >
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/10">
                        <Check className="h-4 w-4 text-emerald-500" />
                      </div>

                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Button */}
                <Button
                  className={`group mt-10 h-12 w-full rounded-full text-sm font-semibold transition-all duration-300 ${
                    plan.popular
                      ? "bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 text-white shadow-[0_0_35px_rgba(139,92,246,0.45)] hover:shadow-[0_0_50px_rgba(34,211,238,0.45)]"
                      : "border border-gray-200 bg-white text-gray-900 hover:bg-gray-100 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                  }`}
                >
                  {plan.button}

                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </div>

              {/* Border Glow */}
              <div
                className={`absolute inset-0 rounded-[32px] border transition-all duration-500 ${
                  plan.popular
                    ? "border-violet-500/20"
                    : "border-transparent group-hover:border-violet-500/20"
                }`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}