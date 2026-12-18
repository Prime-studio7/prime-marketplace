"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Trash2, Edit2 as Edit3, Package, Box as Cube, X as XIcon } from "lucide-react";

const products = [
  { id: "1", name: "Premium Police MDT System", category: "ESX", price: "$29.99", stock: 999, featured: true, status: "Active" },
  { id: "2", name: "Modern City MLO Pack", category: "Standalone", price: "$49.99", stock: 999, featured: true, status: "Active" },
  { id: "3", name: "Advanced Vehicle Shop", category: "QB-Core", price: "$39.99", stock: 999, featured: false, status: "Active" },
  { id: "4", name: "Realistic HUD & Status", category: "Standalone", price: "$19.99", stock: 999, featured: true, status: "Active" },
];

export default function AdminProductsPage() {
  const [search, setSearch] = useState("");
  const [showDialog, setShowDialog] = useState(false);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-4 gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-white mb-1">Manage Products</h2>
          <p className="text-sm text-gray-400">Add, edit, and organize your marketplace products.</p>
        </div>
        <Button variant="premium" onClick={() => setShowDialog(true)}>
          <Plus className="h-4 w-4 mr-2" /> Add Product
        </Button>
      </div>

      <div className="flex gap-4 mb-6">
        <Input
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-80"
        />
      </div>

      <div className="rounded-2xl border border-white/10 bg-dark-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-dark-900/50">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Product</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Category</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Price</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Stock</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Featured</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-dark-700 flex items-center justify-center text-gray-400">
                        <Package className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{p.name}</p>
                        <p className="text-xs text-gray-500">#{p.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="framework" className="text-[10px]">
                      {p.category}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-white">{p.price}</td>
                  <td className="px-6 py-4 text-sm text-gray-300">{p.stock}</td>
                  <td className="px-6 py-4">
                    <Badge variant={p.featured ? "success" : "default"} className="text-[10px]">
                      {p.featured ? "Yes" : "No"}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="success" className="text-[10px]">
                      {p.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right space-y-2">
                    <Button size="sm" variant="outline" className="h-8 w-8 p-0" onClick={() => {}}>
                      <Edit3 className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="destructive" className="h-8 w-8 p-0" onClick={() => {}}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-lg p-4 mx-auto rounded-2xl border border-white/10 bg-dark-800 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Add New Product</h3>
              <button
                onClick={() => setShowDialog(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <XIcon className="h-5 w-5" />
              </button>
            </div>
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-medium text-gray-400 uppercase">Product Name</label>
                <Input placeholder="Enter product name" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium text-gray-400 uppercase">Description</label>
                <textarea
                  rows={3}
                  className="w-full rounded-lg border border-white/20 bg-dark-900 px-3 py-2 text-white focus:border-accent-500 focus:outline-none"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-gray-400 uppercase">Price ($)</label>
                  <Input type="number" placeholder="0.00" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-gray-400 uppercase">Category</label>
                    <select className="w-full rounded-lg border border-white/20 bg-dark-900 px-3 py-2 text-white focus:border-accent-500 focus:outline-none">
                      <option>ESX</option>
                      <option>QB-Core</option>
                      <option>QBox</option>
                      <option>Standalone</option>
                    </select>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-gray-400 uppercase">Framework</label>
                    <select className="w-full rounded-lg border border-white/20 bg-dark-900 px-3 py-2 text-white focus:border-accent-500 focus:outline-none">
                      <option>ESX</option>
                      <option>QB-Core</option>
                      <option>QBox</option>
                      <option>Standalone</option>
                    </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-gray-400 uppercase">Stock</label>
                  <Input type="number" placeholder="Unlimited" />
                </div>
              </div>
              <div className="flex gap-3">
                <Button type="button" variant="outline" onClick={() => setShowDialog(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="premium" className="flex-1">
                  Create Product
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

