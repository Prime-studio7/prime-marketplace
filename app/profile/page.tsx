"use client";

import Link from "next/link";
import { useSession } from "@/contexts/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Mail, ShieldCheck, Settings, LogOut as Logout } from "lucide-react";

export default function ProfilePage() {
  const { user, logout } = useSession();

  return (
    <div className="min-h-[calc(100vh-200px)]">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-12">
          <h1 className="text-3xl font-display font-bold text-white mb-2">Account Settings</h1>
          <p className="text-gray-400">Manage your personal information and account preferences.</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left: Profile Info */}
          <div className="lg:col-span-4">
            <div className="p-8 rounded-2xl border border-white/10 bg-dark-800">
              <div className="flex flex-col items-center text-center mb-8">
                <div className="w-24 h-24 rounded-full bg-dark-700 flex items-center justify-center mx-auto mb-4 text-gray-400">
                  <User className="h-12 w-12" />
                </div>
                <h3 className="text-xl font-semibold text-white">{user?.name || "User"}</h3>
                <p className="text-sm text-gray-400">{user?.email}</p>
                <span className="mt-2 px-3 py-1 rounded-full border border-accent-500/30 text-accent-400 text-xs font-medium">
                  {user?.role === "ADMIN" ? "Administrator" : "Customer"}
                </span>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input defaultValue={user?.name || ""} disabled />
                </div>
                <div className="space-y-2">
                  <Label>Email Address</Label>
                  <Input type="email" defaultValue={user?.email || ""} disabled />
                </div>
                <div className="space-y-2">
                  <Label>Member Since</Label>
                  <p className="text-sm text-gray-400">January 2024</p>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-white/10">
                <Button
                  onClick={() => logout()}
                  variant="destructive"
                  className="w-full"
                >
                  <Logout className="h-4 w-4 mr-2" /> Sign Out
                </Button>
              </div>
            </div>
          </div>

          {/* Right: Settings */}
          <div className="lg:col-span-8">
            <div className="p-8 rounded-2xl border border-white/10 bg-dark-800">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-semibold text-white">Account Preferences</h2>
                <Badge className="flex items-center gap-1 px-3 py-1 rounded-full border border-white/10 bg-dark-900 text-xs font-medium text-green-400">
                  <span className="w-2 h-2 rounded-full bg-green-500" /> Active
                </Badge>
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between p-6 rounded-xl border border-white/10 bg-dark-900">
                  <div>
                    <h3 className="text-sm font-medium text-white">Email Notifications</h3>
                    <p className="text-xs text-gray-500">Receive updates about your orders and new products</p>
                  </div>
                  <div className="relative">
                    <input
                      type="checkbox"
                      className="peer h-5 w-5 appearance-none rounded-full border border-white/20 bg-dark-900 checked:bg-accent-500 checked:border-accent-500 transition-colors"
                      defaultChecked
                    />
                    <div className="peer-checked:translate-x-full inline-block h-4 w-8 transform rounded-full transition-colors bg-white/10 peer-checked:bg-accent-500"></div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-6 rounded-xl border border-white/10 bg-dark-900">
                  <div>
                    <h3 className="text-sm font-medium text-white">Marketing Emails</h3>
                    <p className="text-xs text-gray-500">Receive promotional offers and newsletters</p>
                  </div>
                  <div className="relative">
                    <input
                      type="checkbox"
                      className="peer h-5 w-5 appearance-none rounded-full border border-white/20 bg-dark-900 checked:bg-accent-500 checked:border-accent-500 transition-colors"
                    />
                    <div className="peer-checked:translate-x-full inline-block h-4 w-8 transform rounded-full transition-colors bg-white/10 peer-checked:bg-accent-500"></div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-6 rounded-xl border border-white/10 bg-dark-900">
                  <div>
                    <h3 className="text-sm font-medium text-white">Two-Factor Authentication</h3>
                    <p className="text-xs text-gray-500">Add an extra layer of security to your account</p>
                  </div>
                  <Button size="sm" className="text-xs px-3 py-1.5">
                    Set up 2FA
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Badge({ className, children }: { className?: string; children: React.ReactNode }) {
  return <span className={className}>{children}</span>;
}
