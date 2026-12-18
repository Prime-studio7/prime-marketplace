"use client";

import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";
import { useSession } from "@/contexts/auth-context";
import Link from "next/link";
import { formatPrice, cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Trash2, RefreshCw, Plus, Minus, ShieldCheck, CreditCard, Package, ShoppingCart } from "lucide-react";
import { useState } from "react";

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, itemCount, subtotal } = useCart();
  const { showToast } = useToast();
  const { user } = useSession();
  const [discountCode, setDiscountCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; amount: number } | null>(null);

  const applyDiscount = () => {
    // Simple demo discount logic
    if (discountCode.toUpperCase() === "FENIX10") {
      const amount = Math.round(subtotal * 0.1);
      setAppliedDiscount({ code: "FENIX10", amount });
      showToast({ title: "Discount applied", description: "10% off your order", type: "success" });
    } else if (discountCode.toUpperCase() === "FENIX20") {
      const amount = Math.round(subtotal * 0.2);
      setAppliedDiscount({ code: "FENIX20", amount });
      showToast({ title: "Discount applied", description: "20% off your order", type: "success" });
    } else {
      showToast({ title: "Invalid code", description: "Please enter a valid discount code", type: "error" });
    }
  };

  const removeDiscount = () => {
    setAppliedDiscount(null);
    showToast({ title: "Discount removed", type: "info" });
  };

  const discountAmount = appliedDiscount?.amount || 0;
  const tax = Math.round((subtotal - discountAmount) * 0.08);
  const total = subtotal - discountAmount + tax;

  if (items.length === 0) {
    return (
      <div className="min-h-[calc(100vh-200px)] flex flex-col items-center justify-center px-6 py-20">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6 text-gray-500">
            <ShoppingCart className="h-10 w-10" />
          </div>
          <h1 className="text-3xl font-display font-bold text-white mb-4">Your cart is empty</h1>
          <p className="text-gray-400 mb-8">Looks like you haven't added anything to your cart yet.</p>
          <Link href="/products" className="px-8 py-4 bg-gradient-to-r from-accent-500 to-primary-600 text-white font-semibold rounded-xl hover:from-accent-600 hover:to-primary-700 transition-all inline-block">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-200px)]">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left: Cart Items */}
          <div className="lg:col-span-8">
            <h1 className="text-3xl font-display font-bold text-white mb-6">Shopping Cart</h1>
            <p className="text-gray-400 mb-8">
              {itemCount} item{itemCount !== 1 ? "s" : ""} in your cart
            </p>

            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.productId} className="flex items-center gap-6 p-6 rounded-2xl border border-white/10 bg-dark-800">
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                    <img
                      src={item.product.thumbnail || `https://images.unsplash.com/photo-1627671918975-688422e77292?w=300&q=80`}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => removeItem(item.productId)}
                      className="absolute -top-2 -right-2 p-1.5 rounded-full bg-red-500 text-white hover:bg-red-400 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex-1">
                    <Link href={`/products/${item.product.slug}`}>
                      <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-accent-400 transition-colors">
                        {item.product.name}
                      </h3>
                    </Link>
                    <p className="text-sm text-gray-500 mb-3">
                      {item.product.frameworks || "Standalone"} • {item.product.fileSize || "Digital download"}
                    </p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-bold text-white">
                        {formatPrice(Number(item.product.price) * item.quantity)}
                      </span>
                      {item.product.comparePrice && (
                        <span className="text-sm text-gray-500 line-through">
                          {formatPrice(Number(item.product.comparePrice) * item.quantity)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="w-8 h-8 rounded-lg border border-white/20 bg-dark-900 text-white hover:bg-white/10 transition-colors"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-medium text-white">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="w-8 h-8 rounded-lg border border-white/20 bg-dark-900 text-white hover:bg-white/10 transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Button
                variant="outline"
                onClick={() => {
                  clearCart();
                  showToast({ title: "Cart cleared", type: "info" });
                }}
                className="w-full"
              >
                <RefreshCw className="h-4 w-4 mr-2" /> Clear Cart
              </Button>
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-4">
            <div className="p-8 rounded-2xl border border-white/10 bg-dark-800 shadow-xl sticky top-24">
              <h2 className="text-xl font-semibold text-white mb-6">Order Summary</h2>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="text-white">{formatPrice(subtotal)}</span>
                </div>
                {appliedDiscount && (
                  <>
                    <div className="flex justify-between text-sm">
                      <span className="text-green-400">Discount ({appliedDiscount.code})</span>
                      <span className="text-green-400">- {formatPrice(discountAmount)}</span>
                    </div>
                    <button
                      onClick={removeDiscount}
                      className="text-xs text-accent-400 hover:text-accent-300 underline"
                    >
                      Remove
                    </button>
                  </>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Tax & Fees</span>
                  <span className="text-white">{formatPrice(tax)}</span>
                </div>
              </div>

              <Separator className="my-6" />

              <div className="flex justify-between text-lg font-bold text-white mb-2">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>

              {/* Discount Code Section */}
              <div className="mb-8">
                <label className="block text-xs font-medium text-gray-400 uppercase mb-2">Discount Code</label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter code"
                    value={discountCode}
                    onChange={(e) => setDiscountCode(e.target.value)}
                    className="flex-1"
                  />
                  <Button size="sm" onClick={applyDiscount}>
                    Apply
                  </Button>
                </div>
              </div>

              {!user ? (
                <div className="p-4 rounded-xl border border-white/10 bg-dark-900/50 mb-6">
                  <ShieldCheck className="h-4 w-4 text-accent-400 mb-2" />
                  <h3 className="text-sm font-medium text-white mb-1">Login to save cart</h3>
                  <p className="text-xs text-gray-400 mb-4">
                    Create an account or log in to save your cart for later.
                  </p>
                  <div className="flex gap-2">
                    <Link href="/login" className="flex-1 text-center px-3 py-2 rounded-lg border border-white/20 text-sm text-white hover:bg-white/10 transition-colors">
                      Sign In
                    </Link>
                    <Link href="/register" className="flex-1 text-center px-3 py-2 rounded-lg bg-gradient-to-r from-accent-500 to-primary-600 text-sm text-white font-semibold transition-all">
                      Register
                    </Link>
                  </div>
                </div>
              ) : null}

              <Button
                onClick={() => {
                  showToast({ title: "Redirecting to checkout...", type: "info" });
                }}
                className="w-full py-4 text-lg font-semibold premium-gradient shadow-lg shadow-accent/25 hover:shadow-accent/40 transition-all"
              >
                <CreditCard className="h-4 w-4 mr-2" /> Proceed to Checkout
              </Button>

              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500">
                <Package className="h-3 w-3" />
                <span>Instant download after purchase</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

