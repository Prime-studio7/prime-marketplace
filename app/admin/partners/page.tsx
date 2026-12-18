"use client";

const partners = [
  { id: "1", name: "Cfx.re", logo: "CFX", website: "https://cfx.re/", status: "Active", featured: true },
  { id: "2", name: "Tebex", logo: "T", website: "https://tebex.io/", status: "Active", featured: true },
  { id: "3", name: "Discord", logo: "D", website: "https://discord.com/", status: "Active", featured: false },
  { id: "4", name: "OpenIV", logo: "O", website: "https://openiv.com/", status: "Active", featured: false },
];

export default function AdminPartnersPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-4 gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-white mb-1">Manage Partners</h2>
          <p className="text-sm text-gray-400">Manage your official partners and affiliations.</p>
        </div>
        <button className="px-4 py-2 rounded-lg border border-white/20 bg-dark-900 text-white text-sm hover:bg-white/10 transition-colors">
          Add Partner
        </button>
      </div>

      <div className="rounded-2xl border border-white/10 bg-dark-800 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-dark-900/50">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Logo</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Name</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Website</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Featured</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {partners.map((p) => (
              <tr key={p.id} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4">
                  <div className="w-10 h-10 rounded-lg bg-dark-900 flex items-center justify-center border border-white/10 text-xs font-bold text-white">
                    {p.logo}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-white">{p.name}</td>
                <td className="px-6 py-4 text-sm text-gray-300">{p.website}</td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "text-[10px] px-2 py-1 rounded-full",
                    p.featured ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-gray-500/10 text-gray-500 border border-gray-500/20"
                  )}>{p.featured ? "Yes" : "No"}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-[10px] px-2 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                    {p.status}
                  </span>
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
  );
}

function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}
