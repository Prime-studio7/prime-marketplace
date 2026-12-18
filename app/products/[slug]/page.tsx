"use client";

import { products } from "@/data/products";
import Link from "next/link";
import { formatPrice, getDiscountPercentage, parseImages, cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/products/product-card";
import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";
import { Star, ChevronRight, Download, Play, Github, ExternalLink, Box as Cube } from "lucide-react";
import { useState } from "react";

export default function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = products.find((p) => p.slug === params.slug);
  const { addItem } = useCart();
  const { showToast } = useToast();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const images = parseImages(product?.images ?? null);
  const discount = product
    ? getDiscountPercentage(Number(product.price), product.comparePrice ?? null)
    : 0;

  if (!product) {
    return (
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-6 py-20">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Product Not Found</h1>
          <p className="text-gray-400 mb-6">The product you're looking for doesn't exist.</p>
          <Link href="/products" className="text-accent-400 hover:text-accent-300">
            Browse All Products
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, quantity);
    showToast({
      title: "Added to cart",
      description: `${quantity}x ${product.name} has been added to your cart.`,
      type: "success",
    });
  };

  const frameworkBadges = [
    { label: "ESX", active: product.isESX },
    { label: "QB-Core", active: product.isQBCore },
    { label: "QBox", active: product.isQBox },
    { label: "Standalone", active: product.isStandalone },
  ];

  return (
    <div className="min-h-[calc(100vh-200px)]">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex gap-1 text-xs text-gray-500">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/products" className="hover:text-white transition-colors">Store</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-white">{product.name}</span>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left: Product Gallery */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative h-80 rounded-2xl border border-white/10 bg-dark-800 overflow-hidden">
              {selectedImage ? (
                <img src={selectedImage} alt={product.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-dark-800 to-dark-900 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
                      <Play className="h-10 w-10 text-accent-400" />
                    </div>
                    <h3 className="text-white font-medium">Product Preview</h3>
                    <p className="text-xs text-gray-500 mt-1">Click thumbnails to view</p>
                  </div>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 left-4 z-10 p-2 rounded-lg bg-black/50 text-white hover:bg-white/20 transition-colors"
              >
                <ExternalLink className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {[...Array(4)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(images[i] || null)}
                  className={`aspect-video rounded-xl overflow-hidden border-2 transition-all ${
                    i === 0 ? "border-accent-500" : "border-white/10 hover:border-white/30"
                  }`}
                >
                  <div className="w-full h-full bg-dark-700 flex items-center justify-center">
                    <span className="text-xs text-gray-500">IMG {i + 1}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div>
                {product.category && (
                  <Badge variant="framework" className="mr-2">
                    {product.category.name}
                  </Badge>
                )}
                {discount > 0 && (
                  <Badge variant="warning">-{discount}%</Badge>
                )}
              </div>
              <div className="flex gap-2">
                {frameworkBadges.map((fw) => (
                  fw.active && (
                    <Badge key={fw.label} variant="framework" className="text-[10px]">
                      {fw.label}
                    </Badge>
                  )
                ))}
              </div>
            </div>

            <h1 className="text-4xl font-display font-bold text-white tracking-tight">{product.name}</h1>

            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-white">{formatPrice(product.price)}</span>
              {product.comparePrice && (
                <span className="text-xl text-gray-500 line-through">
                  {formatPrice(product.comparePrice)}
                </span>
              )}
            </div>

            <p className="text-lg text-gray-400 leading-relaxed mt-4">
              {product.shortDescription}
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-white/10 bg-dark-800">
                <div className="flex items-center gap-2 mb-1">
                  <Cube className="h-5 w-5 text-accent-400" />
                  <span className="text-sm font-medium text-gray-300">Version</span>
                </div>
                <p className="text-sm text-white">{product.version}</p>
              </div>
              <div className="p-4 rounded-xl border border-white/10 bg-dark-800">
                <div className="flex items-center gap-2 mb-1">
                  <Download className="h-5 w-5 text-accent-400" />
                  <span className="text-sm font-medium text-gray-300">File Size</span>
                </div>
                <p className="text-sm text-white">{product.fileSize}</p>
              </div>
            </div>

            {/* Frameworks Grid */}
            <div className="p-6 rounded-xl border border-white/10 bg-dark-800">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Compatibility</h3>
              <div className="grid grid-cols-2 gap-3">
                {frameworkBadges.map((fw) => (
                  <div
                    key={fw.label}
                    className={cn(
                      "flex items-center justify-between p-3 rounded-lg border transition-all",
                      fw.active
                        ? "border-accent-500/30 bg-accent-500/5"
                        : "border-white/10 hover:border-white/20"
                    )}
                  >
                    <span className={cn("text-sm font-medium", fw.active ? "text-white" : "text-gray-500")}>
                      {fw.label}
                    </span>
                    {fw.active && (
                      <span className="w-2 h-2 rounded-full bg-accent-500" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Add to Cart Section */}
            <div className="p-6 rounded-2xl border border-white/10 bg-dark-800 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <span className="text-sm font-medium text-white">Quantity</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-lg border border-white/20 bg-dark-900 text-white hover:bg-white/10 transition-colors"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-sm font-medium text-white">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-lg border border-white/20 bg-dark-900 text-white hover:bg-white/10 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <Button
                onClick={handleAddToCart}
                className="w-full py-4 text-lg font-semibold premium-gradient shadow-lg shadow-accent/25 hover:shadow-accent/40 transition-all"
                disabled={product.stock === 0}
              >
                Add to Cart
              </Button>
              {product.stock === 0 && (
                <p className="text-sm text-red-400 mt-3 text-center">Out of stock</p>
              )}
            </div>

            {/* Related Products */}
            <div>
              <h2 className="text-xl font-display font-bold text-white mb-6">Related Products</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {products
                  .filter((p) => p.id !== product.id && p.categoryId === product.categoryId)
                  .slice(0, 4)
                  .map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
              </div>
            </div>
          </div>
        </div>

        {/* Description & Details Tabs */}
        <section className="mt-20 border-t border-white/10 pt-12">
          <div className="max-w-4xl mx-auto px-6">
            <div className="flex border-b border-white/10 mb-8">
              <button
                className="px-6 py-4 text-sm font-medium text-accent-400 border-b-2 border-accent-400 mb-[-1px]"
              >
                Description
              </button>
              <button className="px-6 py-4 text-sm font-medium text-gray-500 hover:text-white transition-colors">
                Installation
              </button>
              <button className="px-6 py-4 text-sm font-medium text-gray-500 hover:text-white transition-colors">
                Reviews ({product.reviewCount})
              </button>
            </div>

            <div className="prose prose-dark max-w-none">
              <p>{product.description}</p>
              <h3 className="text-xl font-semibold text-white mt-6 mb-3">Key Features</h3>
              <ul className="list-disc pl-6 text-gray-400 space-y-2 mb-6">
                <li>Optimized for performance with minimal resource usage</li>
                <li>Fully configurable through config files</li>
                <li>Regular updates and bug fixes</li>
                <li>Dedicated support through our Discord</li>
                <li>Compatible with major frameworks</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
