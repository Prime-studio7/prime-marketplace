"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, BookOpen, Code, FileText, HelpCircle, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const docs = [
  {
    id: "getting-started",
    title: "Getting Started",
    description: "Learn how to install and configure your first Fenix Studios product.",
    icon: BookOpen,
    articles: [
      { id: "installation", title: "Installation Guide", desc: "Step-by-step installation for all products" },
      { id: "requirements", title: "System Requirements", desc: "Minimum requirements for running our products" },
      { id: "first-steps", title: "First Steps", desc: "Getting started with your new resource" },
    ],
  },
  {
    id: "configuration",
    title: "Configuration Guides",
    description: "Detailed configuration options for each product.",
    icon: FileText,
    articles: [
      { id: "config-overview", title: "Configuration Overview", desc: "Understanding config files" },
      { id: "database-setup", title: "Database Setup", desc: "Setting up your database" },
      { id: "framework-config", title: "Framework Configuration", desc: "ESX, QB-Core, QBox setup" },
    ],
  },
  {
    id: "script-docs",
    title: "Script Documentation",
    description: "API references and script-specific documentation.",
    icon: Code,
    articles: [
      { id: "events", title: "Exported Events", desc: "List of all exported events" },
      { id: "functions", title: "Client Functions", desc: "Client-side function reference" },
      { id: "server-functions", title: "Server Functions", desc: "Server-side function reference" },
    ],
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    description: "Common issues and their solutions.",
    icon: HelpCircle,
    articles: [
      { id: "common-issues", title: "Common Issues", desc: "Frequently encountered problems" },
      { id: "error-codes", title: "Error Codes", desc: "Understanding error messages" },
      { id: "performance", title: "Performance Optimization", desc: "Improving server performance" },
    ],
  },
];

const featuredArticles = [
  { id: "1", title: "Installing ESX Scripts", category: "ESX", desc: "Complete guide to installing ESX-compatible scripts" },
  { id: "2", title: "Database Setup Guide", category: "MySQL", desc: "Setting up your MySQL database for FiveM" },
  { id: "3", title: "QB-Core Configuration", category: "QB-Core", desc: "Configuring QB-Core framework resources" },
];

export default function DocsPage() {
  const [search, setSearch] = useState("");
  const [activeSection, setActiveSection] = useState("getting-started");

  const filteredArticles = featuredArticles.filter(
    (a) =>
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.desc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-[calc(100vh-200px)]">
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <h1 className="text-4xl font-display font-bold text-white mb-4">Documentation</h1>
            <p className="text-lg text-gray-400">
              Everything you need to know about installing, configuring, and using Fenix Studios products.
            </p>
          </div>

          <div className="relative max-w-lg mx-auto mb-12">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
            <Input
              placeholder="Search documentation..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Featured Articles */}
          <div className="mb-12">
            <h2 className="text-xl font-semibold text-white mb-6">Featured Articles</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <div
                  key={article.id}
                  className="p-6 rounded-xl border border-white/10 bg-dark-800 hover:border-accent-500/30 transition-all"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <FileText className="h-5 w-5 text-accent-400" />
                    <Badge variant="framework" className="text-[10px]">
                      {article.category}
                    </Badge>
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">{article.title}</h3>
                  <p className="text-sm text-gray-400">{article.desc}</p>
                  <Link
                    href={`/docs/article/${article.id}`}
                    className="text-sm text-accent-400 font-medium hover:text-accent-300 flex items-center gap-1"
                  >
                    Read article <ChevronRight className="h-3 w-3" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Documentation Sections */}
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-3">
              <div className="sticky top-24">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">Guides</h3>
                <nav className="space-y-2">
                  {docs.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={cn(
                        "flex items-center justify-between w-full px-4 py-3 rounded-lg text-left transition-all",
                        activeSection === section.id
                          ? "bg-accent-500/10 text-accent-400 border border-accent-500/20"
                          : "text-gray-400 hover:text-white hover:bg-white/5"
                      )}
                    >
                      <span>{section.title}</span>
                      <span className="text-xs">{section.articles.length}</span>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            <div className="lg:col-span-9">
              <div className="prose prose-dark max-w-none">
                <h1 className="text-3xl font-bold text-white mb-6">
                  {docs.find((d) => d.id === activeSection)?.title || "Getting Started"}
                </h1>
                <p className="text-gray-400 mb-8">
                  {docs.find((d) => d.id === activeSection)?.description}
                </p>

                <div className="space-y-8">
                  {docs.find((d) => d.id === activeSection)?.articles.map((article) => (
                    <div
                      key={article.id}
                      id={article.id}
                      className="border-b border-white/10 pb-8 last:border-0"
                    >
                      <h2 className="text-xl font-semibold text-white mb-3">{article.title}</h2>
                      <p className="text-gray-400 mb-4">
                        {article.desc}. This section covers everything you need to know about
                        {article.title.toLowerCase()}.
                      </p>
                      <div className="p-6 rounded-xl border border-white/10 bg-dark-900 mb-4">
                        <div className="flex items-center gap-2 mb-3">
                          <Code className="h-4 w-4 text-accent-400" />
                          <span className="text-sm font-medium text-gray-300">Example Code</span>
                        </div>
                        <pre className="bg-dark-800 p-4 rounded-lg text-xs overflow-x-auto font-mono text-gray-300">
                          {"// Example configuration\nConfig.EnableDebug = true;\nConfig.Framework = 'esx';\nConfig.Locale = 'en';"}
                        </pre>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import Link from "next/link";
