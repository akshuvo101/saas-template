"use client";

import {
  Check,
  Crown,
  CreditCard,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Receipt,
  CalendarDays,
  Download,
  MoreHorizontal,
} from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$19",
    description: "Perfect for small AI startups and creators.",
    popular: false,
    features: [
      "Unlimited Projects",
      "Basic Analytics",
      "AI Automation",
      "Community Support",
    ],
  },
  {
    name: "Pro",
    price: "$49",
    description: "Best choice for scaling AI SaaS businesses.",
    popular: true,
    features: [
      "Advanced Analytics",
      "Unlimited AI Workflows",
      "Priority Support",
      "Team Collaboration",
    ],
  },
  {
    name: "Enterprise",
    price: "$99",
    description: "Powerful infrastructure for enterprise teams.",
    popular: false,
    features: [
      "Dedicated Infrastructure",
      "Enterprise Security",
      "Custom Integrations",
      "24/7 Premium Support",
    ],
  },
];

const invoices = [
  {
    id: "#INV-2026-001",
    amount: "$49.00",
    date: "12 May 2026",
    status: "Paid",
  },
  {
    id: "#INV-2026-002",
    amount: "$49.00",
    date: "12 Apr 2026",
    status: "Paid",
  },
  {
    id: "#INV-2026-003",
    amount: "$19.00",
    date: "12 Mar 2026",
    status: "Paid",
  },
];

const stats = [
  {
    title: "Current Plan",
    value: "Pro Plan",
    icon: Crown,
  },
  {
    title: "Monthly Cost",
    value: "$49/mo",
    icon: CreditCard,
  },
  {
    title: "Billing Cycle",
    value: "Monthly",
    icon: CalendarDays,
  },
  {
    title: "Payment Status",
    value: "Active",
    icon: ShieldCheck,
  },
];

export default function BillingPage() {
  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white">
            Billing & Plans
          </h1>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Manage subscriptions, invoices and payment methods.
          </p>
        </div>

        <button className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 px-5 text-sm font-semibold text-white shadow-[0_0_35px_rgba(139,92,246,0.35)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_60px_rgba(34,211,238,0.35)]">
          <CreditCard className="h-4 w-4" />
          Update Payment
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.title}
            className="rounded-[28px] border border-black/5 bg-white/70 p-5 shadow-sm backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.04]"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {item.title}
                </p>

                <h2 className="mt-3 text-2xl font-black tracking-tight text-gray-900 dark:text-white">
                  {item.value}
                </h2>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20">
                <item.icon className="h-6 w-6 text-violet-500" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pricing Plans */}
      <div>
        <div className="mb-6">
          <h2 className="text-2xl font-black text-gray-900 dark:text-white">
            Pricing Plans
          </h2>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Upgrade your AI workspace with premium features.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative overflow-hidden rounded-[32px] border p-7 shadow-sm backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                plan.popular
                  ? "border-violet-500/30 bg-gradient-to-br from-violet-500/10 to-cyan-500/10 dark:border-violet-500/40"
                  : "border-black/5 bg-white/70 dark:border-white/10 dark:bg-white/[0.04]"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute right-4 top-4 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 px-3 py-1 text-xs font-bold text-white shadow-lg">
                  MOST POPULAR
                </div>
              )}

              {/* Plan Header */}
              <div>
                <h3 className="text-2xl font-black text-gray-900 dark:text-white">
                  {plan.name}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-500 dark:text-gray-400">
                  {plan.description}
                </p>
              </div>

              {/* Price */}
              <div className="mt-6 flex items-end gap-2">
                <h2 className="text-5xl font-black tracking-tight text-violet-500">
                  {plan.price}
                </h2>

                <span className="mb-1 text-sm text-gray-500 dark:text-gray-400">
                  /month
                </span>
              </div>

              {/* Features */}
              <div className="mt-8 space-y-4">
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
              <button
                className={`group mt-8 flex h-12 w-full items-center justify-center rounded-2xl text-sm font-semibold transition-all duration-300 ${
                  plan.popular
                    ? "bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 text-white shadow-[0_0_35px_rgba(139,92,246,0.35)] hover:shadow-[0_0_60px_rgba(34,211,238,0.35)]"
                    : "border border-black/5 bg-black/[0.03] text-gray-900 hover:bg-black/[0.05] dark:border-white/10 dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/[0.08]"
                }`}
              >
                {plan.popular ? "Current Plan" : "Upgrade Plan"}

                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid gap-6 xl:grid-cols-3">
        {/* Payment Method */}
        <div className="xl:col-span-1 rounded-[32px] border border-black/5 bg-white/70 p-6 shadow-sm backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-black text-gray-900 dark:text-white">
                Payment Method
              </h3>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Your default billing method.
              </p>
            </div>

            <CreditCard className="h-6 w-6 text-violet-500" />
          </div>

          <div className="mt-6 rounded-3xl bg-gradient-to-br from-[#0f172a] to-[#1e293b] p-5 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm text-white/70">
                VISA CARD
              </span>

              <Sparkles className="h-5 w-5" />
            </div>

            <div className="mt-8 text-2xl font-black tracking-[0.2em]">
              **** **** **** 2489
            </div>

            <div className="mt-6 flex items-center justify-between text-sm">
              <div>
                <p className="text-white/60">Card Holder</p>

                <h4 className="mt-1 font-semibold">
                  AK Shuvo
                </h4>
              </div>

              <div>
                <p className="text-white/60">Expires</p>

                <h4 className="mt-1 font-semibold">
                  09/29
                </h4>
              </div>
            </div>
          </div>

          <button className="mt-6 flex h-12 w-full items-center justify-center rounded-2xl border border-black/5 bg-black/[0.03] text-sm font-semibold text-gray-800 transition-all duration-300 hover:bg-black/[0.05] dark:border-white/10 dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/[0.08]">
            Change Payment Method
          </button>
        </div>

        {/* Invoices */}
        <div className="xl:col-span-2 rounded-[32px] border border-black/5 bg-white/70 p-6 shadow-sm backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-black text-gray-900 dark:text-white">
                Billing History
              </h3>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Download your invoices and receipts.
              </p>
            </div>

            <Receipt className="h-6 w-6 text-violet-500" />
          </div>

          <div className="mt-6 overflow-hidden rounded-3xl border border-black/5 dark:border-white/10">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px]">
                <thead className="border-b border-black/5 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.03]">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-500 dark:text-gray-400">
                      Invoice
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-500 dark:text-gray-400">
                      Date
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-500 dark:text-gray-400">
                      Amount
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-500 dark:text-gray-400">
                      Status
                    </th>

                    <th className="px-6 py-4 text-right text-sm font-semibold text-gray-500 dark:text-gray-400">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {invoices.map((invoice) => (
                    <tr
                      key={invoice.id}
                      className="border-b border-black/5 transition-colors hover:bg-black/[0.02] dark:border-white/5 dark:hover:bg-white/[0.03]"
                    >
                      <td className="px-6 py-5 font-semibold text-gray-900 dark:text-white">
                        {invoice.id}
                      </td>

                      <td className="px-6 py-5 text-sm text-gray-500 dark:text-gray-400">
                        {invoice.date}
                      </td>

                      <td className="px-6 py-5 font-semibold text-gray-900 dark:text-white">
                        {invoice.amount}
                      </td>

                      <td className="px-6 py-5">
                        <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-500">
                          {invoice.status}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex items-center justify-end gap-2">
                          <button className="flex h-10 w-10 items-center justify-center rounded-2xl text-gray-500 transition-all duration-300 hover:bg-black/[0.05] hover:text-black dark:hover:bg-white/[0.08] dark:hover:text-white">
                            <Download className="h-4 w-4" />
                          </button>

                          <button className="flex h-10 w-10 items-center justify-center rounded-2xl text-gray-500 transition-all duration-300 hover:bg-black/[0.05] hover:text-black dark:hover:bg-white/[0.08] dark:hover:text-white">
                            <MoreHorizontal className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}