"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Download, ExternalLink, ShieldCheck, Box as Cube } from "lucide-react";

const purchases = [
  {
    id: "1",
    product: "Premium Police MDT System",
    orderNumber: "FENIX-1024",
    date: "2024-11-15",
    price: "$29.99",
    status: "Completed",
    downloadUrl: "/downloads/police-mdt.zip",
    version: "2.1.0",
    fileSize: "2.4 MB",
  },
  {
    id: "2",
    product: "Modern City MLO Pack",
    orderNumber: "FENIX-1018",
    date: "2024-11-10",
    price: "$49.99",
    status: "Completed",
    downloadUrl: "/downloads/city-mlo.zip",
    version: "1.0.0",
    fileSize: "15.2 MB",
  },
  {
    id: "3",
    product: "Advanced Vehicle Shop",
    orderNumber: "FENIX-1005",
    date: "2024-11-05",
    price: "$39.99",
    status: "Completed",
    downloadUrl: "/downloads/vehicle-shop.zip",
    version: "1.5.2",
    fileSize: "3.1 MB",
  },
];

export default function MyPurchasesPage() {
  return (
    <div className="min-h-[calc(100vh-200px)]">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10">
          <div>
            <h1 className="text-3xl font-display font-bold text-white mb-2">My Purchases</h1>
            <p className="text-gray-400">Access your purchased products and downloads.</p>
          </div>
        </div>

        <div className="space-y-6">
          {purchases.map((purchase) => (
            <div
              key={purchase.id}
              className="p-6 rounded-2xl border border-white/10 bg-dark-800 hover:border-accent-500/30 transition-all group"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-dark-700 flex items-center justify-center text-gray-400">
                    <Cube className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{purchase.product}</h3>
                    <p className="text-sm text-gray-500">
                      Order #{purchase.orderNumber} • {purchase.date}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-right">
                  <div>
                    <p className="text-sm font-medium text-white">{purchase.price}</p>
                    <span className="text-xs text-green-400 flex items-center gap-1">
                      <ShieldCheck className="h-3 w-3" /> Verified
                    </span>
                  </div>

                  <div className="flex gap-3">
                    <Link href={purchase.downloadUrl} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" /> Download
                      </Button>
                    </Link>
                    <Button
                      size="sm"
                      onClick={() => {}}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" /> Details
                    </Button>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Version</p>
                  <p className="text-sm text-white">{purchase.version}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">File Size</p>
                  <p className="text-sm text-white">{purchase.fileSize}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Status</p>
                  <p className="text-sm text-green-400">{purchase.status}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Downloads</p>
                  <p className="text-sm text-white">Unlimited</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {purchases.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6 text-gray-500">
              <Cube className="h-10 w-10" />
            </div>
            <h3 className="text-xl font-medium text-white mb-2">No purchases yet</h3>
            <p className="text-gray-400 mb-8">You haven't purchased any products yet.</p>
            <Link href="/products" className="text-accent-400 hover:text-accent-300">
              Browse Store
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
