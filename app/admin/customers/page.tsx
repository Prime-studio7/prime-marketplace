"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const customers = [
  { id: "1", name: "MikeR", email: "mike@example.com", orders: 5, spent: "$249.95", joined: "2024-10-01", role: "Customer" },
  { id: "2", name: "SarahL", email: "sarah@example.com", orders: 3, spent: "$134.97", joined: "2024-10-15", role: "Customer" },
  { id: "3", name: "JakeT", email: "jake@example.com", orders: 8, spent: "$412.00", joined: "2024-09-20", role: "Customer" },
  { id: "4", name: "Admin", email: "admin@fenixstudios.example", orders: 0, spent: "$0.00", joined: "2024-01-01", role: "Admin" },
];

export default function AdminCustomersPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-4 gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-white mb-1">Manage Customers</h2>
          <p className="text-sm text-gray-400">View and manage customer accounts.</p>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-dark-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-dark-900/50">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Customer</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Email</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Orders</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Spent</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Joined</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Role</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {customers.map((c) => (
                <tr key={c.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-dark-700 flex items-center justify-center text-xs font-medium text-gray-400">
                        {c.name.charAt(0)}
                      </div>
                      <p className="text-sm font-medium text-white">{c.name}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-300">{c.email}</td>
                  <td className="px-6 py-4 text-sm text-white">{c.orders}</td>
                  <td className="px-6 py-4 text-sm font-medium text-white">{c.spent}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{c.joined}</td>
                  <td className="px-6 py-4">
                    <Badge variant={c.role === "Admin" ? "destructive" : "default"} className="text-[10px]">
                      {c.role}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      href={`/admin/customers/${c.id}`}
                      className="text-xs text-accent-400 hover:text-accent-300 transition-colors flex items-center gap-1"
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
