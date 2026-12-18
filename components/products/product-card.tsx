"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ShoppingCart, Heart } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";
import { formatPrice, getDiscountPercentage, parseImages, cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  variant?: "default" | "featured";
}

export function ProductCard({ product, variant = "default" }: ProductCardProps) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const images = parseImages(product.images);
  const discount = getDiscountPercentage(
    Number(product.price),
    product.comparePrice ?? null
  );

  const handleAddToCart = () => {
    addItem(product);
    showToast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
      type: "success",
    });
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
  };

  return (
    <article
      className={cn(
        "group relative flex flex-col rounded-2xl border border-white/10 bg-dark-800 overflow-hidden transition-all hover:border-accent-500/50 hover:-translate-y-1 hover:shadow-2xl hover:shadow-accent/10",
        variant === "featured" ? "border-accent-500/20" : ""
      )}
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={
            images[0] ||
            `https://images.unsplash.com/photo-1627671918975-688422e77292?w=600&q=80`
          }
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {discount > 0 && (
          <Badge className="absolute top-3 left-3 z-10" variant="warning">
            -{discount}%
          </Badge>
        )}
        <div className="absolute top-3 right-3 z-10 flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleWishlist();
            }}
            className={cn(
              "p-2 rounded-lg bg-white/10 backdrop-blur text-white transition-all",
              isWishlisted ? "text-red-400 bg-red-500/20" : "hover:bg-white/20"
            )}
          >
            <Heart className="h-5 w-5" fill={isWishlisted ? "currentColor" : "none"} stroke={isWishlisted ? "0" : "2"} strokeWidth={2} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAddToCart();
            }}
            className="p-2 rounded-lg bg-gradient-to-r from-accent-500 to-primary-600 text-white shadow-lg shadow-accent/30 hover:from-accent-600 hover:to-primary-700 transition-all"
          >
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-baseline gap-2 mb-1">
          {product.category && (
            <Badge variant="framework" className="text-[10px]">
              {product.category.name}
            </Badge>
          )}
          {product.isFeatured && (
            <Badge variant="success" className="text-[10px]">
              Featured
            </Badge>
          )}
        </div>

        <Link href={`/products/${product.slug}`} className="group">
          <h3 className="text-lg font-semibold text-white group-hover:text-accent-400 transition-colors mb-1">
            {product.name}
          </h3>
          <p className="text-sm text-gray-400 line-clamp-2">{product.shortDescription || product.description}</p>
        </Link>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-xl font-bold text-white">
            {formatPrice(product.price)}
          </span>
          {product.comparePrice && product.comparePrice > product.price && (
            <span className="text-sm text-gray-500 line-through">
              {formatPrice(product.comparePrice)}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center gap-4 pt-4 border-t border-white/10">
          <div className="flex items-center gap-1 text-sm">
            <span className="text-accent-400 font-medium">{product.rating.toFixed(1)}</span>
            <span className="text-gray-500">({product.reviewCount})</span>
          </div>
          <Button
            size="sm"
            variant="premium"
            onClick={handleAddToCart}
            className="flex-1"
          >
            Add to Cart <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </div>
    </article>
  );
}
