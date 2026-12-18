"use client";

import { products, categories } from "@/data/products";
import { ProductCard } from "@/components/products/product-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Search, SlidersHorizontal, ArrowUpDown, Box as Cube } from "lucide-react";
import Link from "next/link";
import { useState, useMemo } from "react";
import { formatPrice } from "@/lib/utils";

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sort, setSort] = useState("featured");
  const [frameworkFilter, setFrameworkFilter] = useState("all");

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesSearch =
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          (p.shortDescription?.toLowerCase().includes(search.toLowerCase()) ?? false);
        const matchesCategory =
          categoryFilter === "all" || p.categoryId === categoryFilter;
        const matchesFramework =
          frameworkFilter === "all" || p.frameworks === frameworkFilter;
        return matchesSearch && matchesCategory && matchesFramework;
      })
      .sort((a, b) => {
        if (sort === "price-low") return Number(a.price) - Number(b.price);
        if (sort === "price-high") return Number(b.price) - Number(a.price);
        if (sort === "newest") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        if (sort === "popular") return (b.reviewCount || 0) - (a.reviewCount || 0);
        return 0;
      });
  }, [search, categoryFilter, sort, frameworkFilter]);

  return (
    <div className="min-h-[calc(100vh-200px)]">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-display font-bold text-white mb-2">Store</h1>
            <p className="text-gray-400">
              Browse our collection of premium FiveM resources and scripts.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-dark-900 border border-white/20 text-white text-sm rounded-lg px-4 py-2 focus:outline-none focus:border-accent-500"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest First</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
            <Input
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-400 uppercase mb-2">Category</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full bg-dark-900 border border-white/20 text-white text-sm rounded-lg px-4 py-2 focus:outline-none focus:border-accent-500"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-400 uppercase mb-2">Framework</label>
            <select
              value={frameworkFilter}
              onChange={(e) => setFrameworkFilter(e.target.value)}
              className="w-full bg-dark-900 border border-white/20 text-white text-sm rounded-lg px-4 py-2 focus:outline-none focus:border-accent-500"
            >
              <option value="all">All Frameworks</option>
              <option value="ESX">ESX</option>
              <option value="QB-Core">QB-Core</option>
              <option value="QBox">QBox</option>
              <option value="Standalone">Standalone</option>
            </select>
          </div>

          <div className="flex items-end">
            <Button variant="outline" className="w-full" onClick={() => {}}>
              <Cube className="h-4 w-4 mr-2" /> Filters
            </Button>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-gray-400 text-sm">
            {filteredProducts.length} products found
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="col-span-3 text-center py-16">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4 text-gray-500">
                <Search className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-medium text-white mb-2">No products found</h3>
              <p className="text-gray-400 mb-6">
                Try adjusting your search or filter criteria.
              </p>
              <Button onClick={() => setSearch("")}>Clear Filters</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
