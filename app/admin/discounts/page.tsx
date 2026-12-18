"use client";

const discounts = [
  { id: "1", code: "FENIX10", type: "Percentage", value: "10%", usage: "45/100", expires: "2024-12-31", status: "Active" },
  { id: "2", code: "WELCOME20", type: "Percentage", value: "20%", usage: "12/50", expires: "2025-01-15", status: "Active" },
  { id: "3", code: "BLACKFRIDAY", type: "Percentage", value: "30%", usage: "0/200", expires: "2024-11-30", status: "Expired" },
];

export default function AdminDiscountsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-4 gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-white mb-1">Manage Discounts</h2>
          <p className="text-sm text-gray-400">Create and manage discount codes and coupons.</p>
        </div>
        <button className="px-4 py-2 rounded-lg border border-white/20 bg-dark-900 text-white text-sm hover:bg-white/10 transition-colors">
          Add Discount
        </button>
      </div>

      <div className="rounded-2xl border border-white/10 bg-dark-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-dark-900/50">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Code</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Type</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Value</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Usage</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Expires</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {discounts.map((d) => (
                <tr key={d.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 text-sm font-mono text-white">{d.code}</td>
                  <td className="px-6 py-4 text-sm text-gray-300">{d.type}</td>
                  <td className="px-6 py-4 text-sm text-green-400">{d.value}</td>
                  <td className="px-6 py-4 text-sm text-gray-300">{d.usage}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{d.expires}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "text-[10px] px-2 py-1 rounded-full",
                      d.status === "Active" ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"
                    )}>{d.status}</span>
                  </td>
                  <td className="px-6 py-4 text-right space-y-1">
                    <button className="text-xs text-accent-400 hover:text-accent-300">Edit</button>
                    <button className="text-xs text-red-400 hover:text-red-300">Delete</button>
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

function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}
