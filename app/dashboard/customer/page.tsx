"use client";

import {
  Search,
  MoreHorizontal,
  Mail,
  UserPlus,
  Users,
  TrendingUp,
  ShieldCheck,
  Crown,
  Filter,
} from "lucide-react";

const customers = [
  {
    name: "John Carter",
    email: "john@example.com",
    plan: "Pro Plan",
    status: "Active",
    lastActive: "2 min ago",
  },
  {
    name: "Sarah Wilson",
    email: "sarah@example.com",
    plan: "Business",
    status: "Active",
    lastActive: "12 min ago",
  },
  {
    name: "Michael Lee",
    email: "michael@example.com",
    plan: "Starter",
    status: "Pending",
    lastActive: "1 hour ago",
  },
  {
    name: "Emma Watson",
    email: "emma@example.com",
    plan: "Enterprise",
    status: "Active",
    lastActive: "5 min ago",
  },
  {
    name: "David Miller",
    email: "david@example.com",
    plan: "Pro Plan",
    status: "Inactive",
    lastActive: "Yesterday",
  },
];

const stats = [
  {
    title: "Total Customers",
    value: "12.4K",
    icon: Users,
  },
  {
    title: "Active Users",
    value: "9.8K",
    icon: TrendingUp,
  },
  {
    title: "Enterprise Clients",
    value: "248",
    icon: Crown,
  },
  {
    title: "Retention Rate",
    value: "92%",
    icon: ShieldCheck,
  },
];

export default function CustomerPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white">
            Customers
          </h1>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Manage your customers, subscriptions and engagement.
          </p>
        </div>

        <button className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 px-5 text-sm font-semibold text-white shadow-[0_0_35px_rgba(139,92,246,0.35)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_60px_rgba(34,211,238,0.35)]">
          <UserPlus className="h-4 w-4" />
          Add Customer
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.title}
            className="group rounded-3xl border border-black/5 bg-white/70 p-5 shadow-sm backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.04]"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {item.title}
                </p>

                <h2 className="mt-3 text-3xl font-black text-gray-900 dark:text-white">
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

      {/* Top Controls */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Search */}
        <div className="relative w-full max-w-md">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />

          <input
            type="text"
            placeholder="Search customers..."
            className="h-12 w-full rounded-2xl border border-black/5 bg-white/70 pl-12 pr-4 text-sm text-gray-900 shadow-sm outline-none backdrop-blur-2xl placeholder:text-gray-400 focus:border-violet-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-gray-500"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <button className="flex h-11 items-center gap-2 rounded-2xl border border-black/5 bg-white/70 px-4 text-sm font-medium text-gray-700 backdrop-blur-2xl transition-all hover:bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-300 dark:hover:bg-white/[0.06]">
            <Filter className="h-4 w-4" />
            Filters
          </button>

          <button className="rounded-2xl bg-violet-500/10 px-4 py-3 text-sm font-medium text-violet-500">
            Active
          </button>

          <button className="rounded-2xl border border-black/5 bg-white/70 px-4 py-3 text-sm font-medium text-gray-700 backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-300">
            Pending
          </button>

          <button className="rounded-2xl border border-black/5 bg-white/70 px-4 py-3 text-sm font-medium text-gray-700 backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-300">
            Inactive
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-[32px] border border-black/5 bg-white/70 shadow-sm backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px]">
            <thead className="border-b border-black/5 dark:border-white/10">
              <tr>
                <th className="px-6 py-5 text-left text-sm font-semibold text-gray-500 dark:text-gray-400">
                  Customer
                </th>

                <th className="px-6 py-5 text-left text-sm font-semibold text-gray-500 dark:text-gray-400">
                  Plan
                </th>

                <th className="px-6 py-5 text-left text-sm font-semibold text-gray-500 dark:text-gray-400">
                  Last Active
                </th>

                <th className="px-6 py-5 text-left text-sm font-semibold text-gray-500 dark:text-gray-400">
                  Status
                </th>

                <th className="px-6 py-5 text-right text-sm font-semibold text-gray-500 dark:text-gray-400">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {customers.map((customer, index) => (
                <tr
                  key={index}
                  className="border-b border-black/5 transition-all duration-300 hover:bg-black/[0.02] dark:border-white/5 dark:hover:bg-white/[0.03]"
                >
                  {/* User */}
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-500 text-sm font-bold text-white shadow-[0_0_25px_rgba(139,92,246,0.35)]">
                        {customer.name.charAt(0)}
                      </div>

                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {customer.name}
                        </h3>

                        <div className="mt-1 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                          <Mail className="h-4 w-4" />
                          {customer.email}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Plan */}
                  <td className="px-6 py-5">
                    <span className="rounded-full bg-violet-500/10 px-3 py-1 text-sm font-medium text-violet-500">
                      {customer.plan}
                    </span>
                  </td>

                  {/* Last Active */}
                  <td className="px-6 py-5 text-sm text-gray-600 dark:text-gray-400">
                    {customer.lastActive}
                  </td>

                  {/* Status */}
                  <td className="px-6 py-5">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        customer.status === "Active"
                          ? "bg-emerald-500/15 text-emerald-500"
                          : customer.status === "Pending"
                          ? "bg-yellow-500/15 text-yellow-500"
                          : "bg-red-500/15 text-red-500"
                      }`}
                    >
                      {customer.status}
                    </span>
                  </td>

                  {/* Action */}
                  <td className="px-6 py-5 text-right">
                    <button className="rounded-2xl p-2 text-gray-500 transition-all duration-300 hover:bg-black/[0.05] hover:text-black dark:text-gray-400 dark:hover:bg-white/[0.08] dark:hover:text-white">
                      <MoreHorizontal className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-black/5 px-6 py-4 text-sm text-gray-500 dark:border-white/10 dark:text-gray-400 sm:flex-row">
          <p>Showing 1-5 of 12,486 customers</p>

          <div className="flex items-center gap-2">
            <button className="rounded-xl border border-black/5 bg-white/70 px-4 py-2 transition hover:bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-white/[0.06]">
              Previous
            </button>

            <button className="rounded-xl bg-gradient-to-r from-violet-500 to-cyan-500 px-4 py-2 text-white">
              1
            </button>

            <button className="rounded-xl border border-black/5 bg-white/70 px-4 py-2 transition hover:bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-white/[0.06]">
              2
            </button>

            <button className="rounded-xl border border-black/5 bg-white/70 px-4 py-2 transition hover:bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-white/[0.06]">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}