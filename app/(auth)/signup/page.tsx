"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Mail,
  Lock,
  User,
} from "lucide-react";

import { FcGoogle } from "react-icons/fc";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SignupPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const handleSignup = () => {
    setLoading(true);

    setTimeout(() => {
      router.push("/dashboard");
    }, 1500);
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-white px-6 py-20 dark:bg-[#030712]">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-500/20" />

        <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/20" />

        <div className="absolute right-0 top-40 h-[300px] w-[300px] rounded-full bg-fuchsia-500/10 blur-3xl dark:bg-fuchsia-500/20" />
      </div>

      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.5,
        }}
        className="w-full max-w-md overflow-hidden rounded-[32px] border border-gray-200 bg-white/80 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.08)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04]"
      >
        {/* Logo */}
        <div className="flex justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-500 shadow-[0_0_40px_rgba(139,92,246,0.35)]">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
        </div>

        {/* Heading */}
        <div className="mt-6 text-center">
          <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white">
            Create Account
          </h1>

          <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
            Start building modern AI SaaS experiences today.
          </p>
        </div>

        {/* Google Signup */}
        <Button
          type="button"
          variant="outline"
          className="mt-8 h-12 w-full rounded-2xl border-gray-200 bg-white text-sm font-medium text-gray-700 transition-all duration-300 hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
        >
          <FcGoogle className="mr-3 h-5 w-5" />

          Continue with Google
        </Button>

        {/* Divider */}
        <div className="my-8 flex items-center gap-4">
          <div className="h-px flex-1 bg-gray-200 dark:bg-white/10" />

          <span className="text-xs uppercase tracking-[0.2em] text-gray-400">
            Or Continue With
          </span>

          <div className="h-px flex-1 bg-gray-200 dark:bg-white/10" />
        </div>

        {/* Form */}
        <form className="space-y-5">
          {/* Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Full Name
            </label>

            <div className="relative">
              <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

              <Input
                type="text"
                placeholder="John Doe"
                className="h-12 rounded-2xl border-gray-200 bg-white pl-12 text-gray-900 placeholder:text-gray-400 focus-visible:ring-violet-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Email Address
            </label>

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

              <Input
                type="email"
                placeholder="you@example.com"
                className="h-12 rounded-2xl border-gray-200 bg-white pl-12 text-gray-900 placeholder:text-gray-400 focus-visible:ring-violet-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Password
            </label>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

              <Input
                type="password"
                placeholder="Create a password"
                className="h-12 rounded-2xl border-gray-200 bg-white pl-12 text-gray-900 placeholder:text-gray-400 focus-visible:ring-violet-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
              />
            </div>
          </div>

          {/* Button */}
          <Button
            type="button"
            onClick={handleSignup}
            className="group h-12 w-full rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 text-sm font-semibold text-white shadow-[0_0_35px_rgba(139,92,246,0.35)] transition-all duration-300 hover:shadow-[0_0_55px_rgba(34,211,238,0.45)]"
          >
            {loading ? "Creating Account..." : "Create Account"}

            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </form>

        {/* Bottom */}
        <p className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-violet-500 hover:text-violet-600"
          >
            Sign In
          </Link>
        </p>
      </motion.div>
    </section>
  );
}