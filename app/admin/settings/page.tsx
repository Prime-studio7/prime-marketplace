"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-display font-bold text-white mb-1">Settings</h2>
        <p className="text-sm text-gray-400">Configure your marketplace settings.</p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-dark-800 p-8">
        <h3 className="text-lg font-semibold text-white mb-6">Store Settings</h3>
        <div className="space-y-6">
          <div className="space-y-2">
            <Label>Store Name</Label>
            <Input defaultValue="Fenix Studios Marketplace" />
          </div>
          <div className="space-y-2">
            <Label>Store Description</Label>
            <Input defaultValue="Premium FiveM Marketplace" />
          </div>
          <div className="space-y-2">
            <Label>Contact Email</Label>
            <Input type="email" defaultValue="support@fenixstudios.example" />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-dark-800 p-8">
        <h3 className="text-lg font-semibold text-white mb-6">Payment Settings</h3>
        <div className="space-y-6">
          <div className="space-y-2">
            <Label>Stripe Secret Key</Label>
            <Input type="password" placeholder="sk_test_..." />
          </div>
          <div className="space-y-2">
            <Label>Stripe Publishable Key</Label>
            <Input type="password" placeholder="pk_test_..." />
          </div>
          <div className="space-y-2">
            <Label>Stripe Webhook Secret</Label>
            <Input type="password" placeholder="whsec_..." />
          </div>
          <div className="space-y-2">
            <Label>Tebex Secret Key</Label>
            <Input type="password" placeholder="tebex_..." />
          </div>
          <div className="space-y-2">
            <Label>Tebex Server ID</Label>
            <Input placeholder="your-server-id" />
          </div>
        </div>
        <Button variant="premium" className="w-full">
          Save Payment Settings
        </Button>
      </div>

      <div className="rounded-2xl border border-white/10 bg-dark-800 p-8">
        <h3 className="text-lg font-semibold text-white mb-6">OAuth Settings</h3>
        <div className="space-y-6">
          <div className="space-y-2">
            <Label>Discord Client ID</Label>
            <Input placeholder="your-discord-client-id" />
          </div>
          <div className="space-y-2">
            <Label>Discord Client Secret</Label>
            <Input type="password" placeholder="your-discord-secret" />
          </div>
          <div className="space-y-2">
            <Label>Cfx.re Client ID</Label>
            <Input placeholder="your-cfxre-client-id" />
          </div>
          <div className="space-y-2">
            <Label>Cfx.re Client Secret</Label>
            <Input type="password" placeholder="your-cfxre-secret" />
          </div>
        </div>
        <Button variant="premium" className="w-full">
          Save OAuth Settings
        </Button>
      </div>
    </div>
  );
}
