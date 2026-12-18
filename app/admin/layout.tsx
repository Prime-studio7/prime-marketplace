"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession } from "@/contexts/auth-context";
import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  Star,
  FileText,
  Ticket,
  HelpCircle,
  ShieldCheck,
  Settings,
  LogOut as Logout,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const adminNav = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Products", href: "/admin/products", icon: ShoppingCart },
  { name: "Categories", href: "/admin/categories", icon: FileText },
  { name: "Orders", href: "/admin/orders", icon: Star },
  { name: "Customers", href: "/admin/customers", icon: Users },
  { name: "Reviews", href: "/admin/reviews", icon: Star },
  { name: "Discounts", href: "/admin/discounts", icon: TagIcon },
  { name: "Support Tickets", href: "/admin/tickets", icon: Ticket },
  { name: "Partners", href: "/admin/partners", icon: Users },
  { name: "Homepage", href: "/admin/homepage", icon: LayoutDashboard },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

function TagIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.5 0 .75 0 .971.13l1.468 1.468A.5.5 0 0116 6.54V13a.5.5 0 01-.5.5h-6.5a.5.5 0 01-.5-.5V8.46c0-.143 0-.284-.034-.423L9.869 4.13A.5.5 0 0110 3.54V1a.5.5 0 01.5-.5h5a.5.5 0 01.5.5v3a.5.5 0 01-.13.971" />
    </svg>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { user, logout } = useSession();

  return (
    <div className="min-h-screen bg-dark-900 text-white">
      <nav className="fixed left-0 top-0 h-full w-64 bg-dark-800 border-r border-white/10 transform transition-transform duration-300 -translate-x-full lg:translate-x-0 z-40">
        <div className="flex items-center justify-between px-6 py-6 border-b border-white/10">
          <Link href="/admin" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent-500 to-primary-600 flex items-center justify-center">
              <span className="text-white font-bold text-xs tracking-tighter">F</span>
            </div>
            <span className="font-display font-bold text-sm tracking-tight">Fenix Admin</span>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 rounded-md text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="py-6 overflow-y-auto">
          {adminNav.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-6 py-3 text-sm font-medium rounded-xl transition-all",
                "bg-white/5 text-accent-400"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
              <ChevronRight className="h-4 w-4 ml-auto text-gray-600" />
            </Link>
          ))}
        </div>

        <div className="absolute bottom-0 w-full p-6 border-t border-white/10">
          <button
            onClick={() => logout()}
            className="flex items-center gap-3 w-full px-6 py-3 text-sm font-medium text-red-400 rounded-xl hover:bg-red-500/10 transition-colors"
          >
            <Logout className="h-5 w-5" />
            Sign Out
          </button>
        </div>
      </nav>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 bg-dark-900/80 backdrop-blur border-b border-white/10">
          <div className="flex items-center justify-between px-6 py-4 lg:px-12">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <Menu className="h-5 w-5" />
              </button>
              <h1 className="text-lg font-semibold text-white">Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 text-xs text-gray-300">
                <ShieldCheck className="h-3 w-3" />
                <span>Admin</span>
              </div>
              <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10">
                <span className="text-sm text-gray-300">{user?.name}</span>
                <div className="w-8 h-8 rounded-full bg-dark-700 flex items-center justify-center text-xs font-medium">
                  {user?.name?.charAt(0) || "U"}
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="p-6 lg:p-12">{children}</main>
      </div>
    </div>
  );
}
