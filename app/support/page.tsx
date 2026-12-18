"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Search, Mail, Users, Headphones, Ticket, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const CreditCard = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3" />
  </svg>
);

const categories = [
  { name: "Order Support", icon: Ticket, desc: "Questions about your orders, downloads, or purchases" },
  { name: "Payment Support", icon: CreditCard, desc: "Issues with payments, refunds, or invoices" },
  { name: "Technical Support", icon: Headphones, desc: "Installation, configuration, or bug reports" },
  { name: "General Inquiry", icon: Mail, desc: "General questions about our products and services" },
];

const faqs = [
  {
    q: "How do I download my purchased products?",
    a: "Go to My Purchases in your account dashboard. All purchases have instant download links available.",
  },
  {
    q: "How long does it take to get a response?",
    a: "Our support team typically responds within 24-48 hours. Discord support is often faster.",
  },
  {
    q: "Can I get a refund?",
    a: "We offer refunds within 7 days if the product doesn't work as described, subject to review.",
  },
];

const CreditCard = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3" />
  </svg>
);

export default function SupportPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <div className="min-h-[calc(100vh-200px)]">
      <section className="py-16 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-accent-400 text-xs font-medium mb-6">
            24/7 Support Available
          </div>
          <h1 className="text-4xl font-display font-bold text-white mb-4">Support Center</h1>
          <p className="text-lg text-gray-400 mb-10">
            Need help? We're here to assist you with any questions about our products or services.
          </p>

          <div className="relative max-w-lg mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
            <Input
              placeholder="Search help articles..."
              className="pl-10"
            />
          </div>
        </div>
      </section>

      <section className="py-16 border-y border-white/10 bg-dark-800/30">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl font-display font-bold text-white mb-8">How can we help?</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={cn(
                  "p-6 rounded-xl border transition-all flex flex-col items-center gap-3 group",
                  selectedCategory === cat.name
                    ? "border-accent-500 bg-accent-500/5"
                    : "border-white/10 hover:border-white/20 bg-dark-900/50"
                )}
              >
                <cat.icon className="h-6 w-6" />
                <span className={cn("text-sm font-medium", selectedCategory === cat.name ? "text-white" : "text-gray-400")}>
                  {cat.name}
                </span>
                <p className="text-xs text-center text-gray-500">{cat.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl font-display font-bold text-white mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="p-6 rounded-xl border border-white/10 bg-dark-800">
                <h3 className="text-lg font-semibold text-white mb-2">{faq.q}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-display font-bold text-white mb-4">Still need help?</h2>
          <p className="text-gray-400 mb-8">Open a support ticket or join our Discord community.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/support/ticket"
              className="px-8 py-4 bg-gradient-to-r from-accent-500 to-primary-600 text-white font-semibold rounded-xl hover:from-accent-600 hover:to-primary-700 transition-all inline-block"
            >
              <Ticket className="h-4 w-4 mr-2" /> Open a Ticket
            </Link>
            <Link
              href="/discord"
              className="px-8 py-4 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 transition-all inline-block"
            >
              <Users className="h-4 w-4 mr-2" /> Join Discord
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
