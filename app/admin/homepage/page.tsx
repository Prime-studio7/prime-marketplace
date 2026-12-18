"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminHomepagePage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-display font-bold text-white mb-1">Manage Homepage Content</h2>
        <p className="text-sm text-gray-400">Customize your homepage sections and content.</p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-dark-800 p-8 space-y-8">
        <h3 className="text-lg font-semibold text-white">Hero Section</h3>
        <div className="space-y-6">
          <div className="space-y-2">
            <Label>Headline</Label>
            <Input defaultValue="Premium FiveM Resources & Development" />
          </div>
          <div className="space-y-2">
            <Label>Subheadline</Label>
            <Input defaultValue="Elevate your FiveM server with professionally crafted scripts, MLOs, and custom development services." />
          </div>
          <div className="flex gap-3">
            <Button variant="outline">Update Hero</Button>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-dark-800 p-8 space-y-8">
        <h3 className="text-lg font-semibold text-white">Featured Products</h3>
        <p className="text-sm text-gray-400">Select which products appear in the featured section.</p>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 rounded-lg border border-white/10 bg-dark-900">
            <span className="text-sm text-gray-300">Premium Police MDT System</span>
            <span className="text-xs text-green-400">Featured</span>
          </div>
          <div className="flex items-center justify-between p-4 rounded-lg border border-white/10 bg-dark-900">
            <span className="text-sm text-gray-300">Modern City MLO Pack</span>
            <span className="text-xs text-green-400">Featured</span>
          </div>
          <div className="flex items-center justify-between p-4 rounded-lg border border-white/10 bg-dark-900">
            <span className="text-sm text-gray-300">Advanced Vehicle Shop</span>
            <span className="text-xs text-gray-500">Not Featured</span>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-dark-800 p-8 space-y-8">
        <h3 className="text-lg font-semibold text-white">Official Partners</h3>
        <p className="text-sm text-gray-400">Manage partner logos and links displayed on the homepage.</p>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 rounded-lg border border-white/10 bg-dark-900">
            <span className="text-sm text-gray-300">Cfx.re</span>
            <span className="text-xs text-green-400">Active</span>
          </div>
          <div className="flex items-center justify-between p-4 rounded-lg border border-white/10 bg-dark-900">
            <span className="text-sm text-gray-300">Tebex</span>
            <span className="text-xs text-green-400">Active</span>
          </div>
          <div className="flex items-center justify-between p-4 rounded-lg border border-white/10 bg-dark-900">
            <span className="text-sm text-gray-300">Discord</span>
            <span className="text-xs text-green-400">Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
