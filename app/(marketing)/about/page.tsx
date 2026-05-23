
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/navbar";
import {
  Sparkles,
  Rocket,
  ShieldCheck,
  Users,
} from "lucide-react";

const stats = [
  {
    label: "Active Users",
    value: "50K+",
  },
  {
    label: "Countries",
    value: "120+",
  },
  {
    label: "AI Workflows",
    value: "1M+",
  },
  {
    label: "Uptime",
    value: "99.9%",
  },
];

const values = [
  {
    title: "Innovation First",
    description:
      "We build cutting-edge AI products that help startups scale faster.",
    icon: Rocket,
  },
  {
    title: "Security Focused",
    description:
      "Enterprise-grade security and infrastructure designed for modern SaaS.",
    icon: ShieldCheck,
  },
  {
    title: "Community Driven",
    description:
      "Thousands of creators and developers trust our platform every day.",
    icon: Users,
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-[#030712]">
      <Navbar />

      <section className="relative overflow-hidden px-6 pb-24 pt-36 lg:px-8">
        <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-500/20" />

        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 dark:border-white/10 dark:bg-white/5">
              <Sparkles className="h-4 w-4 text-violet-500" />

              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                About NeuroFlow
              </span>
            </div>

            <h1 className="text-5xl font-black tracking-tight text-gray-900 dark:text-white md:text-6xl">
              Building The Future Of
              <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
                {" "}
                AI SaaS
              </span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">
              NeuroFlow helps startups and businesses automate workflows,
              improve productivity, and scale smarter with powerful AI tools.
            </p>
          </div>

          <div className="mt-20 grid gap-6 md:grid-cols-4">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-[0_10px_40px_rgba(0,0,0,0.06)] dark:border-white/10 dark:bg-white/5"
              >
                <h3 className="text-4xl font-black text-gray-900 dark:text-white">
                  {item.value}
                </h3>

                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-24 grid gap-8 md:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="rounded-3xl border border-gray-200 bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.06)] dark:border-white/10 dark:bg-white/5"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500">
                    <Icon className="h-7 w-7 text-white" />
                  </div>

                  <h3 className="mt-6 text-2xl font-bold text-gray-900 dark:text-white">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-gray-600 dark:text-gray-400">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}