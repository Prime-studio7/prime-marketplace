"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Clock, MessageCircle as Discord, Github as GitHub, ArrowRight } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(2, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit = (data: z.infer<typeof contactSchema>) => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-6 py-20">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-8 text-green-400">
            <ArrowRight className="h-8 w-8" />
          </div>
          <h2 className="text-3xl font-display font-bold text-white mb-4">Message Sent!</h2>
          <p className="text-gray-400 mb-8">Thank you for contacting us. We'll get back to you soon.</p>
          <Link href="/" className="text-accent-400 hover:text-accent-300">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-200px)]">
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="mb-8">
                <h1 className="text-4xl font-display font-bold text-white mb-2">Contact Us</h1>
                <p className="text-gray-400">Have a question? We'd love to hear from you.</p>
              </div>

              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 p-8 rounded-2xl border border-white/10 bg-dark-800">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Name</Label>
                    <Input
                      {...form.register("name")}
                      placeholder="John Doe"
                      className="border-white/20 bg-dark-900 text-white placeholder:text-gray-500 focus:border-accent-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input
                      {...form.register("email")}
                      type="email"
                      placeholder="you@example.com"
                      className="border-white/20 bg-dark-900 text-white placeholder:text-gray-500 focus:border-accent-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Subject</Label>
                  <Input
                    {...form.register("subject")}
                    placeholder="Support request"
                    className="border-white/20 bg-dark-900 text-white placeholder:text-gray-500 focus:border-accent-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Message</Label>
                  <textarea
                    {...form.register("message")}
                    rows={5}
                    placeholder="Tell us how we can help..."
                    className="w-full rounded-lg border border-white/20 bg-dark-900 text-white placeholder:text-gray-500 focus:border-accent-500"
                  />
                </div>

                <Button type="submit" className="w-full py-4 text-lg font-semibold premium-gradient shadow-lg shadow-accent/25 hover:shadow-accent/40 transition-all">
                  Send Message
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-5">
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-display font-bold text-white mb-6">Get in Touch</h2>
                  <p className="text-gray-400 mb-6">
                    Whether you have questions about our products, need support, or want to discuss a custom project, we're here to help.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4 p-6 rounded-xl border border-white/10 bg-dark-900">
                    <Mail className="h-5 w-5 text-accent-400 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-white">Email</h4>
                      <p className="text-sm text-gray-400">support@fenixstudios.example</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-6 rounded-xl border border-white/10 bg-dark-900">
                    <Discord className="h-5 w-5 text-accent-400 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-white">Discord</h4>
                      <p className="text-sm text-gray-400">discord.gg/fenixstudios</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-6 rounded-xl border border-white/10 bg-dark-900">
                    <Clock className="h-5 w-5 text-accent-400 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-white">Response Time</h4>
                      <p className="text-sm text-gray-400">Usually within 24-48 hours</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-2xl border border-white/10 bg-dark-900">
                  <h4 className="text-sm font-semibold text-white mb-4">Support Center</h4>
                  <p className="text-sm text-gray-400 mb-4">
                    For faster support, please open a ticket in our support center.
                  </p>
                  <Link
                    href="/support"
                    className="inline-flex items-center gap-2 text-accent-400 font-medium hover:text-accent-300 transition-colors"
                  >
                    Open Support Ticket <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
