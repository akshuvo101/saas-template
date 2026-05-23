"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Bot,
  Sparkles,
  SendHorizonal,
  PanelLeft,
  Plus,
  Search,
  Paperclip,
  Mic,
  BrainCircuit,
  WandSparkles,
  Clock3,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const chats = [
  {
    title: "AI Marketing Strategy",
    time: "2m ago",
    active: true,
  },
  {
    title: "SaaS Landing Copy",
    time: "18m ago",
  },
  {
    title: "Analytics Summary",
    time: "1h ago",
  },
  {
    title: "AI Workflow Builder",
    time: "Yesterday",
  },
];

const aiCards = [
  {
    title: "Generate Content",
    desc: "Create modern product copy instantly.",
  },
  {
    title: "Analyze Data",
    desc: "Turn analytics into smart insights.",
  },
  {
    title: "Automate Workflow",
    desc: "Build scalable AI automations easily.",
  },
];

const messages = [
  {
    role: "ai",
    text: "Welcome back 👋 Your AI workspace is ready. How can I help you today?",
  },
  {
    role: "user",
    text: "Create a modern SaaS landing page hero section idea.",
  },
  {
    role: "ai",
    text: "You can use a minimal gradient hero with glassmorphism cards, AI analytics preview, and strong CTA sections for higher conversion.",
  },
];

export default function AIChatPage() {
  const [mobileSidebar, setMobileSidebar] = useState(false);

  const sidebarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target as Node)
      ) {
        setMobileSidebar(false);
      }
    };

    if (mobileSidebar) {
      document.addEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "auto";
    };
  }, [mobileSidebar]);

  return (
    <section className="min-h-screen overflow-hidden rounded-[32px] border border-black/5 bg-[#f7f9fc] text-black dark:border-white/10 dark:bg-[#030712] dark:text-white">
      {/* Background Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-0 top-0 h-[350px] w-[350px] rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-500/15" />

        <div className="absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/15" />
      </div>

      <div className="relative flex min-h-screen">
        {/* Mobile Overlay */}
        <AnimatePresence>
          {mobileSidebar && (
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            />
          )}
        </AnimatePresence>

        {/* Sidebar */}
        <AnimatePresence>
          {(mobileSidebar || typeof window !== "undefined") && (
            <motion.aside
              ref={sidebarRef}
              initial={{
                x: -320,
              }}
              animate={{
                x: 0,
              }}
              exit={{
                x: -320,
              }}
              transition={{
                duration: 0.3,
              }}
              className={`fixed left-0 top-0 z-50 flex h-screen w-[300px] flex-col border-r border-black/5 bg-white dark:border-white/10 dark:bg-[#020617] lg:static lg:z-0 ${
                mobileSidebar ? "block" : "hidden lg:flex"
              }`}
            >
              {/* Top */}
              <div className="border-b border-black/5 p-5 dark:border-white/10">
                <Button className="h-12 w-full justify-start rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 text-white shadow-[0_0_35px_rgba(139,92,246,0.35)] hover:opacity-90">
                  <Plus className="mr-2 h-4 w-4" />
                  New Chat
                </Button>

                {/* Search */}
                <div className="mt-4 flex items-center gap-3 rounded-2xl border border-black/5 bg-black/[0.03] px-4 py-3 dark:border-white/10 dark:bg-white/[0.04]">
                  <Search className="h-4 w-4 text-gray-400" />

                  <input
                    type="text"
                    placeholder="Search chats..."
                    className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
                  />
                </div>
              </div>

              {/* Chat History */}
              <div className="flex-1 overflow-y-auto p-4">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                    Recent Chats
                  </h3>

                  <Clock3 className="h-4 w-4 text-gray-400" />
                </div>

                <div className="space-y-2">
                  {chats.map((chat) => (
                    <button
                      key={chat.title}
                      className={`w-full rounded-2xl border p-4 text-left transition-all duration-300 ${
                        chat.active
                          ? "border-violet-500/20 bg-gradient-to-r from-violet-500/10 to-cyan-500/10"
                          : "border-black/5 bg-white hover:bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-white/[0.05]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="text-sm font-semibold">
                            {chat.title}
                          </h4>

                          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                            {chat.time}
                          </p>
                        </div>

                        <ChevronRight className="h-4 w-4 text-gray-400" />
                      </div>
                    </button>
                  ))}
                </div>

                {/* AI Cards */}
                <div className="mt-8">
                  <h3 className="mb-4 text-sm font-semibold text-gray-500 dark:text-gray-400">
                    AI Tools
                  </h3>

                  <div className="space-y-3">
                    {aiCards.map((card) => (
                      <div
                        key={card.title}
                        className="overflow-hidden rounded-2xl border border-black/5 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)] dark:border-white/10 dark:bg-white/[0.03]"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20">
                            <Sparkles className="h-5 w-5 text-violet-500" />
                          </div>

                          <ArrowUpRight className="h-4 w-4 text-gray-400" />
                        </div>

                        <h4 className="mt-4 font-semibold">
                          {card.title}
                        </h4>

                        <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
                          {card.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Main Chat Area */}
        <div className="flex flex-1 flex-col">
          {/* Header */}
          <header className="sticky top-0 z-30 border-b border-black/5 bg-white/80 backdrop-blur-2xl dark:border-white/10 dark:bg-[#030712]/80">
            <div className="flex h-20 items-center justify-between px-4 sm:px-6">
              {/* Left */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setMobileSidebar(true)}
                  className="flex h-11 w-11 items-center justify-center rounded-2xl border border-black/5 bg-white shadow-sm transition-all duration-300 hover:bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-white/[0.06] lg:hidden"
                >
                  <PanelLeft className="h-5 w-5" />
                </button>

                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/10 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-500">
                    <BrainCircuit className="h-3.5 w-3.5" />
                    AI Assistant
                  </div>

                  <h1 className="mt-2 text-xl font-black tracking-tight sm:text-2xl">
                    NeuroFlow AI Chat
                  </h1>
                </div>
              </div>

              {/* Right */}
              <div className="hidden items-center gap-3 sm:flex">
                <Button
                  variant="outline"
                  className="h-11 rounded-2xl border-black/10 bg-white px-5 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <WandSparkles className="mr-2 h-4 w-4" />
                  AI Prompt
                </Button>

                <Button className="h-11 rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 px-5 text-white shadow-[0_0_35px_rgba(139,92,246,0.35)]">
                  Upgrade Pro
                </Button>
              </div>
            </div>
          </header>

          {/* Chat Content */}
          <div className="flex flex-1 flex-col">
            {/* Welcome Card */}
            <div className="border-b border-black/5 p-4 dark:border-white/10 sm:p-6">
              <div className="overflow-hidden rounded-[30px] bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 p-6 text-white shadow-[0_25px_80px_rgba(139,92,246,0.35)] sm:p-8">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm backdrop-blur-xl">
                    <Sparkles className="h-4 w-4" />
                    AI Workspace
                  </div>

                  <h2 className="mt-5 text-3xl font-black leading-tight sm:text-5xl">
                    Smart conversations for modern AI products.
                  </h2>

                  <p className="mt-4 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
                    Professional AI chat experience with modern UI, workflow
                    suggestions and productivity focused interaction.
                  </p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
              <div className="mx-auto max-w-4xl space-y-6">
                {messages.map((msg, index) => (
                  <motion.div
                    key={index}
                    initial={{
                      opacity: 0,
                      y: 20,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      delay: index * 0.1,
                    }}
                    className={`flex gap-4 ${
                      msg.role === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    {msg.role === "ai" && (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-500 text-white shadow-[0_0_30px_rgba(139,92,246,0.35)]">
                        <Bot className="h-5 w-5" />
                      </div>
                    )}

                    <div
                      className={`max-w-[90%] rounded-[28px] border px-5 py-4 shadow-sm sm:max-w-2xl ${
                        msg.role === "user"
                          ? "border-violet-500/20 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white"
                          : "border-black/5 bg-white dark:border-white/10 dark:bg-white/[0.04]"
                      }`}
                    >
                      <p className="text-sm leading-7">
                        {msg.text}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Input Area */}
            <div className="border-t border-black/5 bg-white/80 p-4 backdrop-blur-2xl dark:border-white/10 dark:bg-[#030712]/80 sm:p-6">
              <div className="mx-auto max-w-4xl">
                <div className="rounded-[30px] border border-black/5 bg-white p-3 shadow-[0_10px_40px_rgba(0,0,0,0.05)] dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="flex items-end gap-3">
                    <div className="flex flex-1 items-center gap-3 rounded-2xl bg-black/[0.03] px-4 py-3 dark:bg-white/[0.04]">
                      <Input
                        placeholder="Ask NeuroFlow AI anything..."
                        className="border-0 bg-transparent p-0 shadow-none focus-visible:ring-0"
                      />
                    </div>

                    <button className="flex h-12 w-12 items-center justify-center rounded-2xl border border-black/5 bg-black/[0.03] transition-all duration-300 hover:bg-black/[0.05] dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-white/[0.08]">
                      <Paperclip className="h-5 w-5" />
                    </button>

                    <button className="hidden h-12 w-12 items-center justify-center rounded-2xl border border-black/5 bg-black/[0.03] transition-all duration-300 hover:bg-black/[0.05] dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-white/[0.08] sm:flex">
                      <Mic className="h-5 w-5" />
                    </button>

                    <Button className="h-12 rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 px-5 text-white shadow-[0_0_35px_rgba(139,92,246,0.35)] hover:opacity-90">
                      <SendHorizonal className="h-5 w-5" />
                    </Button>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2 px-1">
                    {[
                      "Generate UI idea",
                      "Write landing copy",
                      "Analyze analytics",
                      "Create AI workflow",
                    ].map((item) => (
                      <button
                        key={item}
                        className="rounded-full border border-black/5 bg-black/[0.03] px-3 py-1.5 text-xs text-gray-600 transition-all duration-300 hover:bg-black/[0.05] dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-300 dark:hover:bg-white/[0.08]"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}