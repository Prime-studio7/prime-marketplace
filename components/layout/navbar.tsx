"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ShoppingCart, Search, User, Moon, Sun } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { useSession } from "@/contexts/auth-context";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { user } = useSession();
  const { itemCount } = useCart();

  const handleScroll = () => {
    setIsScrolled(window.scrollY > 20);
  };

  // We'll use a simple effect via inline handling
  if (typeof window !== "undefined") {
    window.addEventListener("scroll", handleScroll);
  }

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-300",
          isScrolled
            ? "bg-dark-900/90 backdrop-blur-md border-b border-white/10 shadow-lg"
            : "bg-transparent"
        )}
      >
        <div className="flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-500 to-primary-600 flex items-center justify-center shadow-lg shadow-accent/30 group-hover:scale-110 transition-transform">
              <span className="text-white font-bold text-xs tracking-tighter">F</span>
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-white">
              Fenix Studios
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <nav className="flex items-center gap-6 text-sm font-medium text-gray-300">
              <Link
                href="/"
                className={cn(
                  "transition-colors",
                  "text-white hover:text-accent-400"
                )}
              >
                Home
              </Link>
              <Link
                href="/products"
                className={cn(
                  "transition-colors",
                  "text-white hover:text-accent-400"
                )}
              >
                Store
              </Link>
              <Link
                href="/services"
                className={cn(
                  "transition-colors",
                  "text-white hover:text-accent-400"
                )}
              >
                Services
              </Link>
              <Link
                href="/support"
                className={cn(
                  "transition-colors",
                  "text-white hover:text-accent-400"
                )}
              >
                Support
              </Link>
              <Link
                href="/docs"
                className={cn(
                  "transition-colors",
                  "text-white hover:text-accent-400"
                )}
              >
                Docs
              </Link>
              <Link
                href="/partners"
                className={cn(
                  "transition-colors",
                  "text-white hover:text-accent-400"
                )}
              >
                Partners
              </Link>
            </nav>

            <div className="flex items-center gap-4">
              <Link href="/cart" className="relative group">
                <ShoppingCart className="h-5 w-5 text-gray-300 hover:text-white transition-colors" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Link>
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                  >
                    <User className="h-4 w-4" />
                    <span className="text-sm font-medium text-white hidden sm:block">
                      {user.name || user.email}
                    </span>
                    <svg className="w-4 h-4 ml-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div
                    className={cn(
                      "absolute right-0 mt-2 w-48 rounded-xl border border-white/10 bg-dark-800 py-2 shadow-2xl opacity-0 translate-y-2 pointer-events-none transition-all duration-200",
                      isOpen ? "opacity-100 translate-y-0 pointer-events-auto" : ""
                    )}
                  >
                    <Link
                      href="/profile"
                      className="flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
                    >
                      <User className="h-4 w-4" /> Profile
                    </Link>
                    <Link
                      href="/my-purchases"
                      className="flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
                    >
                      <ShoppingCart className="h-4 w-4" /> My Purchases
                    </Link>
                    <Separator className="my-1" />
                    <button
                      onClick={() => {
                        // logout
                        if (typeof window !== "undefined") {
                          localStorage.removeItem("fenix_session");
                          window.location.href = "/login";
                        }
                      }}
                      className="flex w-full items-center gap-3 px-4 py-2 text-sm text-red-400 hover:bg-white/5 hover:text-red-300 transition-colors"
                    >
                      <X className="h-4 w-4" /> Sign Out
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <Link href="/login" className="px-4 py-2 rounded-lg border border-white/20 text-sm font-medium text-white hover:bg-white/10 transition-colors">
                    Sign In
                  </Link>
                  <Link href="/register" className="px-5 py-2 rounded-lg bg-gradient-to-r from-accent-500 to-primary-600 text-sm font-semibold text-white hover:from-accent-600 hover:to-primary-700 shadow-lg shadow-accent/25 transition-all">
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              {isOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-white/10 bg-dark-900/95 backdrop-blur">
            <div className="px-6 py-4 space-y-4">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
              >
                Home
              </Link>
              <Link
                href="/products"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
              >
                Store
              </Link>
              <Link
                href="/services"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
              >
                Services
              </Link>
              <Link
                href="/support"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
              >
                Support
              </Link>
              <Link
                href="/docs"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
              >
                Docs
              </Link>
              <Link
                href="/partners"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
              >
                Partners
              </Link>
              <Separator className="my-3" />
              {user ? (
                <>
                  <Link
                    href="/profile"
                    onClick={() => setIsOpen(false)}
                    className="block px-3 py-2 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    Profile
                  </Link>
                  <Link
                    href="/my-purchases"
                    onClick={() => setIsOpen(false)}
                    className="block px-3 py-2 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    My Purchases
                  </Link>
                  <button
                    onClick={() => {
                      localStorage.removeItem("fenix_session");
                      window.location.href = "/login";
                      setIsOpen(false);
                    }}
                    className="block w-full text-left px-3 py-2 rounded-lg text-red-400 hover:bg-white/5 hover:text-red-300 transition-colors"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="block px-3 py-2 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setIsOpen(false)}
                    className="block px-3 py-2 rounded-lg bg-gradient-to-r from-accent-500 to-primary-600 text-sm font-semibold text-white shadow-lg shadow-accent/25"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

function Separator({ className }: { className?: string }) {
  return (
    <div className={cn("h-[1px] w-full bg-white/10 my-3", className)} />
  );
}
