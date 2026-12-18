"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, Clock, Package, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";

const orders = [
  { id: "FENIX-1024", customer: "MikeR", customerEmail: "mike@example.com", product: "Premium Police MDT System", amount: "$29.99", status: "Completed", payment: "Paid", date: "2024-11-20" },
  { id: "FENIX-1023", customer: "SarahL", customerEmail: "sarah@example.com", product: "Modern City MLO Pack", amount: "$49.99", status: "Completed", payment: "Paid", date: "2024-11-19" },
  { id: "FENIX-1022", customer: "JakeT", customerEmail: "jake@example.com", product: "Advanced Vehicle Shop", amount: "$39.99", status: "Processing", payment: "Paid", date: "2024-11-18" },
  { id: "FENIX-1021", customer: "RoleplayKing", customerEmail: "king@example.com", product: "Gang System & Territory", amount: "$34.99", status: "Pending", payment: "Unpaid", date: "2024-11-17" },
  { id: "FENIX-1020", customer: "CityLifeRP", customerEmail: "city@example.com", product: "Customizable Phone App", amount: "$24.99", status: "Completed", payment: "Paid", date: "2024-11-16" },
];

export default function AdminOrdersPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-4 gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-white mb-1">Manage Orders</h2>
          <p className="text-sm text-gray-400">View and manage customer orders.</p>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-dark-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-dark-900/50">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Order #</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Customer</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Product</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Amount</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Payment</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-accent-500" />
                      <p className="text-sm font-mono text-gray-300">{o.id}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-dark-700 flex items-center justify-center text-xs font-medium text-gray-400">
                        {o.customer.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{o.customer}</p>
                        <p className="text-xs text-gray-500">{o.customerEmail}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-300">{o.product}</td>
                  <td className="px-6 py-4 text-sm font-medium text-white">{o.amount}</td>
                  <td className="px-6 py-4">
                    <Badge variant={o.payment === "Paid" ? "success" : "warning"} className="text-[10px]">
                      {o.payment}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={o.status === "Completed" ? "success" : o.status === "Pending" ? "warning" : "default"} className="text-[10px]">
                      {o.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{o.date}</td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      href={`/admin/orders/${o.id}`}
                      className="flex items-center gap-1 text-xs text-accent-400 hover:text-accent-300 transition-colors"
                    >
                      View <ChevronRight className="h-3 w-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
