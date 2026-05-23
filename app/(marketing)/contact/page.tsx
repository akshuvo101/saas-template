
import Footer from "@/components/layout/Footer";

import {
  Mail,
  Phone,
  MapPin,
  Sparkles,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/navbar";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white transition-colors duration-300 dark:bg-[#030712]">
      <Navbar />

      <section className="relative overflow-hidden px-6 pb-24 pt-36 lg:px-8">
        {/* Background Glow */}
        <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-500/20" />

        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
          {/* Left Content */}
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 dark:border-white/10 dark:bg-white/5">
              <Sparkles className="h-4 w-4 text-violet-500" />

              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                Contact Us
              </span>
            </div>

            <h1 className="text-5xl font-black tracking-tight text-gray-900 dark:text-white md:text-6xl">
              Let&apos;s Build Something
              <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
                {" "}
                Amazing
              </span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">
              Have questions about NeuroFlow? Contact our team and
              start building your next AI SaaS experience today.
            </p>

            {/* Contact Info */}
            <div className="mt-12 space-y-6">
              <div className="flex items-center gap-4 rounded-3xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10">
                  <Mail className="h-6 w-6 text-violet-500" />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    Email Address
                  </h3>

                  <p className="text-gray-600 dark:text-gray-400">
                    hello@neuroflow.ai
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-3xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10">
                  <Phone className="h-6 w-6 text-cyan-500" />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    Phone Number
                  </h3>

                  <p className="text-gray-600 dark:text-gray-400">
                    +880 1234-567890
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-3xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-fuchsia-500/10">
                  <MapPin className="h-6 w-6 text-fuchsia-500" />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    Office Location
                  </h3>

                  <p className="text-gray-600 dark:text-gray-400">
                    Dhaka, Bangladesh
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-[32px] border border-gray-200 bg-white p-8 shadow-[0_20px_80px_rgba(0,0,0,0.06)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04]">
            <h2 className="text-3xl font-black text-gray-900 dark:text-white">
              Send Message
            </h2>

            <p className="mt-3 text-gray-600 dark:text-gray-400">
              We usually respond within 24 hours.
            </p>

            <form className="mt-8 space-y-5">
              {/* Name */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Full Name
                </label>

                <Input
                  placeholder="John Doe"
                  className="h-12 rounded-2xl"
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Email Address
                </label>

                <Input
                  type="email"
                  placeholder="you@example.com"
                  className="h-12 rounded-2xl"
                />
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Message
                </label>

                <Textarea
                  placeholder="Write your message..."
                  className="min-h-[140px] rounded-2xl"
                />
              </div>

              {/* Button */}
              <Button className="h-12 w-full rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 text-sm font-semibold text-white shadow-[0_0_35px_rgba(139,92,246,0.35)] transition-all duration-300 hover:shadow-[0_0_55px_rgba(34,211,238,0.45)]">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}