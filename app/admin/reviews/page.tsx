"use client";

const reviews = [
  { id: "1", user: "MikeR", product: "Premium Police MDT System", rating: 5, comment: "Best MDT system I've used.", status: "Approved", date: "2024-11-20" },
  { id: "2", user: "SarahL", product: "Modern City MLO Pack", rating: 5, comment: "Stunning interiors!", status: "Approved", date: "2024-11-19" },
  { id: "3", user: "JakeT", product: "Advanced Vehicle Shop", rating: 4, comment: "Works perfectly with QB-Core.", status: "Pending", date: "2024-11-18" },
];

export default function AdminReviewsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-4 gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-white mb-1">Manage Reviews</h2>
          <p className="text-sm text-gray-400">Moderate customer reviews and ratings.</p>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-dark-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-dark-900/50">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Customer</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Product</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Rating</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Review</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {reviews.map((r) => (
                <tr key={r.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 text-sm text-white">{r.user}</td>
                  <td className="px-6 py-4 text-sm text-gray-300">{r.product}</td>
                  <td className="px-6 py-4 text-sm text-yellow-500">
                    {[1,2,3,4,5].map((s)=>(
                      <span key={s} className={`text-xs ${s <= r.rating ? 'fill-current' : 'text-gray-600'}`}>
                        ★
                      </span>
                    ))}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-300 line-clamp-1">{r.comment}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "text-[10px] px-2 py-1 rounded-full",
                      r.status === "Approved" ? "bg-green-500/10 text-green-400" : "bg-yellow-500/10 text-yellow-400"
                    )}>{r.status}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{r.date}</td>
                  <td className="px-6 py-4 text-right space-y-1">
                    <button className="text-xs text-accent-400 hover:text-accent-300">Approve</button>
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
