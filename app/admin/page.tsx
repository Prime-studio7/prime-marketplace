"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Package, Users, ShoppingCart, Star, Clock, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const stats = [
  { title: "Total Revenue", value: "$45,820", change: "+12%", icon: DollarSign, trend: "up" },
  { title: "Total Orders", value: "1,247", change: "+8%", icon: ShoppingCart, trend: "up" },
  { title: "Total Customers", value: "892", change: "+15%", icon: Users, trend: "up" },
  { title: "Active Products", value: "24", change: "+3%", icon: Package, trend: "up" },
];

const recentOrders = [
  { id: "FENIX-1024", customer: "MikeR", product: "Premium Police MDT System", amount: "$29.99", status: "Completed", date: "2 hours ago" },
  { id: "FENIX-1023", customer: "SarahL", product: "Modern City MLO Pack", amount: "$49.99", status: "Completed", date: "5 hours ago" },
  { id: "FENIX-1022", customer: "JakeT", product: "Advanced Vehicle Shop", amount: "$39.99", status: "Processing", date: "1 day ago" },
  { id: "FENIX-1021", customer: "RoleplayKing", product: "Gang System & Territory", amount: "$34.99", status: "Pending", date: "2 days ago" },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-4 gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-white mb-1">Dashboard Overview</h2>
          <p className="text-sm text-gray-400">Welcome back, Admin</p>
        </div>
        <Button variant="premium">
          <Package className="h-4 w-4 mr-2" /> Add Product
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="p-6 rounded-2xl border border-white/10 bg-dark-800"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-accent-500/10 flex items-center justify-center text-accent-400">
                <stat.icon className="h-5 w-5" />
              </div>
              <Badge variant={stat.trend === "up" ? "success" : "warning"} className="text-[10px]">
                {stat.change}
              </Badge>
            </div>
            <p className="text-sm text-gray-400 mb-1">{stat.title}</p>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8">
          <div className="p-6 rounded-2xl border border-white/10 bg-dark-800">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Recent Orders</h3>
              <Link href="/admin/orders" className="text-sm text-accent-400 hover:text-accent-300">
                View all orders <ChevronRight className="ml-1 h-3 w-3" />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 mb-4">
                    <th className="pb-3 text-xs font-semibold text-gray-400 uppercase">Order #</th>
                    <th className="pb-3 text-xs font-semibold text-gray-400 uppercase">Customer</th>
                    <th className="pb-3 text-xs font-semibold text-gray-400 uppercase">Product</th>
                    <th className="pb-3 text-xs font-semibold text-gray-400 uppercase">Amount</th>
                    <th className="pb-3 text-xs font-semibold text-gray-400 uppercase">Status</th>
                    <th className="pb-3 text-xs font-semibold text-gray-400 uppercase">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b border-white/5 last:border-0">
                      <td className="py-3 text-sm text-gray-300 font-mono">{order.id}</td>
                      <td className="py-3 text-sm text-white">{order.customer}</td>
                      <td className="py-3 text-sm text-gray-300">{order.product}</td>
                      <td className="py-3 text-sm text-white font-medium">{order.amount}</td>
                      <td className="py-3">
                        <Badge
                          variant={
                            order.status === "Completed"
                              ? "success"
                              : order.status === "Pending"
                              ? "warning"
                              : "default"
                          }
                          className="text-[10px] px-2 py-1"
                        >
                          {order.status}
                        </Badge>
                      </td>
                      <td className="py-3 text-sm text-gray-500">{order.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="p-6 rounded-2xl border border-white/10 bg-dark-800 space-y-6">
            <h3 className="text-lg font-semibold text-white">Quick Actions</h3>
            <div className="space-y-3">
              <Link
                href="/admin/products"
                className="flex items-center justify-between p-4 rounded-xl border border-white/10 bg-dark-900 hover:border-accent-500/30 transition-all group"
              >
                <span className="text-sm text-gray-300 group-hover:text-white transition-colors">Manage Products</span>
                <ChevronRight className="h-4 w-4 text-gray-500 group-hover:text-accent-400 transition-colors" />
              </Link>
              <Link
                href="/admin/orders"
                className="flex items-center justify-between p-4 rounded-xl border border-white/10 bg-dark-900 hover:border-accent-500/30 transition-all group"
              >
                <span className="text-sm text-gray-300 group-hover:text-white transition-colors">Manage Orders</span>
                <ChevronRight className="h-4 w-4 text-gray-500 group-hover:text-accent-400 transition-colors" />
              </Link>
              <Link
                href="/admin/customers"
                className="flex items-center justify-between p-4 rounded-xl border border-white/10 bg-dark-900 hover:border-accent-500/30 transition-all group"
              >
                <span className="text-sm text-gray-300 group-hover:text-white transition-colors">Manage Customers</span>
                <ChevronRight className="h-4 w-4 text-gray-500 group-hover:text-accent-400 transition-colors" />
              </Link>
              <Link
                href="/admin/tickets"
                className="flex items-center justify-between p-4 rounded-xl border border-white/10 bg-dark-900 hover:border-accent-500/30 transition-all group"
              >
                <span className="text-sm text-gray-300 group-hover:text-white transition-colors">Support Tickets</span>
                <ChevronRight className="h-4 w-4 text-gray-500 group-hover:text-accent-400 transition-colors" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

