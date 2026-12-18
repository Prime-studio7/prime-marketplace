"use client";

import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import { formatPrice, cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChevronRight, Mail, Home, CreditCard, Lock, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const checkoutSchema = z.object({
  email: z.string().email("Invalid email address"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State/Province is required"),
  zipCode: z.string().min(1, "ZIP code is required"),
  country: z.string().min(1, "Country is required"),
  discountCode: z.string().optional(),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const { showToast } = useToast();
  const [step, setStep] = useState<"shipping" | "payment" | "success">("shipping");

  const discountAmount = 0; // would come from cart context
  const tax = Math.round(subtotal * 0.08);
  const total = subtotal + tax;

  const form = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      country: "US",
      discountCode: "",
    },
  });

  const onSubmit = async (data: CheckoutFormData) => {
    // Simulate creating a Stripe payment intent
    showToast({
      title: "Processing payment...",
      description: "Please wait while we process your payment securely.",
      type: "info",
    });

    // In production, this would call a server action to create a Stripe PaymentIntent
    // and then redirect to Stripe Checkout
    setTimeout(() => {
      setStep("payment");
    }, 1500);
  };

  const completePayment = () => {
    // Clear cart on successful purchase
    clearCart();
    setStep("success");
    showToast({
      title: "Order completed!",
      description: "Thank you for your purchase. Check your email for download links.",
      type: "success",
    });
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-6 py-20">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6 text-gray-500">
            <CartIcon className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-display font-bold text-white mb-4">Your cart is empty</h1>
          <p className="text-gray-400 mb-8">Add some products before checking out.</p>
          <Link href="/products" className="text-accent-400 hover:text-accent-300">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-200px)]">
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Progress Steps */}
        <div className="flex items-center gap-4 mb-10">
          {[1, 2, 3].map((n) => (
            <div key={n} className="flex items-center gap-2">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors",
                  step === "shipping" && n === 1
                    ? "bg-accent-500 text-white"
                    : step === "payment" && n === 2
                    ? "bg-accent-500 text-white"
                    : step === "success" && n === 3
                    ? "bg-green-500 text-white"
                    : "bg-dark-800 border border-white/20 text-gray-500"
                )}
              >
                {n}
              </div>
              {n < 3 && <ChevronRight className="h-4 w-4 text-gray-600" />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left: Form */}
          <div className="lg:col-span-8">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              {step === "shipping" && (
                <>
                  <div>
                    <h2 className="text-2xl font-display font-bold text-white mb-2">Shipping Information</h2>
                    <p className="text-gray-400">Where should we send your download links?</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>First Name</Label>
                      <Input
                        {...form.register("firstName")}
                        placeholder="John"
                        className={cn("error-border", form.formState.errors.firstName && "border-red-500")}
                      />
                      {form.formState.errors.firstName && (
                        <p className="text-sm text-red-400">{form.formState.errors.firstName.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label>Last Name</Label>
                      <Input
                        {...form.register("lastName")}
                        placeholder="Doe"
                        className={cn("error-border", form.formState.errors.lastName && "border-red-500")}
                      />
                      {form.formState.errors.lastName && (
                        <p className="text-sm text-red-400">{form.formState.errors.lastName.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Email Address</Label>
                    <Input
                      {...form.register("email")}
                      type="email"
                      placeholder="john@example.com"
                      className={cn("error-border", form.formState.errors.email && "border-red-500")}
                    />
                    {form.formState.errors.email && (
                      <p className="text-sm text-red-400">{form.formState.errors.email.message}</p>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Address</Label>
                      <Input
                        {...form.register("address")}
                        placeholder="123 Main Street"
                        className={cn("error-border", form.formState.errors.address && "border-red-500")}
                      />
                      {form.formState.errors.address && (
                        <p className="text-sm text-red-400">{form.formState.errors.address.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label>City</Label>
                      <Input
                        {...form.register("city")}
                        placeholder="Los Angeles"
                        className={cn("error-border", form.formState.errors.city && "border-red-500")}
                      />
                      {form.formState.errors.city && (
                        <p className="text-sm text-red-400">{form.formState.errors.city.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label>State / Province</Label>
                      <Input
                        {...form.register("state")}
                        placeholder="CA"
                        className={cn("error-border", form.formState.errors.state && "border-red-500")}
                      />
                      {form.formState.errors.state && (
                        <p className="text-sm text-red-400">{form.formState.errors.state.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label>ZIP Code</Label>
                      <Input
                        {...form.register("zipCode")}
                        placeholder="90001"
                        className={cn("error-border", form.formState.errors.zipCode && "border-red-500")}
                      />
                      {form.formState.errors.zipCode && (
                        <p className="text-sm text-red-400">{form.formState.errors.zipCode.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label>Country</Label>
                      <Input
                        {...form.register("country")}
                        placeholder="USA"
                        className={cn("error-border", form.formState.errors.country && "border-red-500")}
                      />
                      {form.formState.errors.country && (
                        <p className="text-sm text-red-400">{form.formState.errors.country.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Discount Code (Optional)</Label>
                    <Input
                      {...form.register("discountCode")}
                      placeholder="FENIX10"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full py-4 text-lg font-semibold premium-gradient shadow-lg shadow-accent/25 hover:shadow-accent/40 transition-all"
                  >
                    Continue to Payment <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </>
              )}

              {step === "payment" && (
                <>
                  <div>
                    <h2 className="text-2xl font-display font-bold text-white mb-2">Payment</h2>
                    <p className="text-gray-400">Securely complete your purchase.</p>
                  </div>

                  <div className="p-8 rounded-2xl border border-white/10 bg-dark-800">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-lg bg-accent-500/20 flex items-center justify-center text-accent-400">
                        <CreditCard className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-semibold text-white">Secure Payment</h3>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 rounded-xl border border-white/10 bg-dark-900">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-dark-800 flex items-center justify-center text-sm font-medium text-white">
                            ••••
                          </div>
                          <div>
                            <p className="text-sm text-white">Card ending in 4242</p>
                            <p className="text-xs text-gray-500">Visa • Expires 12/25</p>
                          </div>
                        </div>
                        <span className="text-sm font-medium text-gray-400">Change</span>
                      </div>

                      <div className="pt-4 border-t border-white/10">
                        <p className="text-sm text-gray-400 mb-4">
                          Your payment is processed securely by Stripe. We never store your card details.
                        </p>
                        <Button
                          onClick={completePayment}
                          className="w-full py-4 text-lg font-semibold premium-gradient shadow-lg shadow-accent/25 hover:shadow-accent/40 transition-all"
                        >
                          Complete Purchase - {formatPrice(total)}
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-500">
                    <Lock className="h-4 w-4" />
                    <span>256-bit SSL encrypted checkout</span>
                  </div>
                </>
              )}

              {step === "success" && (
                <div className="text-center py-20">
                  <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-8 text-green-400">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h2 className="text-3xl font-display font-bold text-white mb-4">Order Complete!</h2>
                  <p className="text-gray-400 mb-8">Thank you for your purchase. Your downloads are ready.</p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/my-purchases" className="px-8 py-4 bg-gradient-to-r from-accent-500 to-primary-600 text-white font-semibold rounded-xl hover:from-accent-600 hover:to-primary-700 transition-all">
                      View Downloads
                    </Link>
                    <Link href="/products" className="px-8 py-4 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 transition-all">
                      Continue Shopping
                    </Link>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-4">
            <div className="p-8 rounded-2xl border border-white/10 bg-dark-800 sticky top-24">
              <h2 className="text-xl font-semibold text-white mb-6">Order Summary</h2>

              <div className="space-y-4 mb-8">
                {items.map((item) => (
                  <div key={item.productId} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={`https://images.unsplash.com/photo-1627671918975-688422e77292?w=200&q=80`}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-white font-medium">{item.product.name}</p>
                      <p className="text-xs text-gray-500">{item.quantity}x</p>
                    </div>
                    <span className="text-sm font-bold text-white">
                      {formatPrice(Number(item.product.price) * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="text-white">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Tax & Fees</span>
                  <span className="text-white">{formatPrice(tax)}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <div className="flex justify-between text-lg font-bold text-white mb-6">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>

                <div className="p-4 rounded-xl border border-accent-500/20 bg-accent-500/5 mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="h-4 w-4 text-accent-400" />
                    <span className="text-xs font-medium text-accent-400 uppercase tracking-wider">
                      Secure checkout
                    </span>
                  </div>
                  <p className="text-xs text-gray-400">
                    Powered by Stripe. Your payment is encrypted and secure.
                  </p>
                </div>

                <p className="text-xs text-gray-500 text-center">
                  By completing this purchase, you agree to our Terms of Service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CartIcon({ className }: { className?: string }) {
  return (
    <svg
      className={cn("h-6 w-6", className)}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 110 4 2 2 0 010-4z" />
    </svg>
  )
}
