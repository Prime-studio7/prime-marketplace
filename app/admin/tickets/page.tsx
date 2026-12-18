"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, Clock, Headphones } from "lucide-react";
import { cn } from "@/lib/utils";

const tickets = [
  { id: "SUP-1001", subject: "Download link not working", customer: "MikeR", category: "Technical", status: "Open", priority: "High", date: "2024-11-20" },
  { id: "SUP-1002", subject: "Refund request for order", customer: "SarahL", category: "Payment", status: "In Progress", priority: "Medium", date: "2024-11-19" },
  { id: "SUP-1003", subject: "Installation help needed", customer: "JakeT", category: "Technical", status: "Open", priority: "Low", date: "2024-11-18" },
  { id: "SUP-1004", subject: "Question about licensing", customer: "RoleplayKing", category: "Order", status: "Resolved", priority: "Medium", date: "2024-11-17" },
];

export default function AdminTicketsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-4 gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-white mb-1">Manage Support Tickets</h2>
          <p className="text-sm text-gray-400">View and respond to customer support tickets.</p>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-dark-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-dark-900/50">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Ticket #</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Subject</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Customer</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Category</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Priority</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {tickets.map((t) => (
                <tr key={t.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 text-sm font-mono text-gray-300">{t.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-300">{t.subject}</td>
                  <td className="px-6 py-4 text-sm text-white">{t.customer}</td>
                  <td className="px-6 py-4">
                    <Badge variant="default" className="text-[10px] px-2 py-1">
                      {t.category}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      variant={t.priority === "High" ? "destructive" : t.priority === "Medium" ? "warning" : "default"}
                      className="text-[10px] px-2 py-1"
                    >
                      {t.priority}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={t.status === "Resolved" ? "success" : t.status === "Open" ? "warning" : "default"} className="text-[10px] px-2 py-1">
                      {t.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      href={`/admin/tickets/${t.id}`}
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
