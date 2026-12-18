"use client";

import Link from "next/link";
import { ArrowRight, Bug, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-200px)] flex flex-col items-center justify-center px-6 py-20 text-center">
      <div className="max-w-md">
        <div className="w-24 h-24 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-8 text-red-500">
          <Bug className="h-12 w-12" />
        </div>
        <h1 className="text-6xl font-display font-bold text-white mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-white mb-4">Page Not Found</h2>
        <p className="text-gray-400 mb-10">
          The page you're looking for doesn't exist. It may have been moved or deleted.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            className="premium-gradient shadow-lg shadow-accent/25 hover:shadow-accent/40 transition-all"
          >
            <ArrowRight className="h-4 w-4 mr-2" /> Back to Home
          </Button>
          <Button variant="outline" onClick={() => window.location.reload()}>
            <RefreshCw className="h-4 w-4 mr-2" /> Refresh Page
          </Button>
        </div>
      </div>
    </div>
  );
}
