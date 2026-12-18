import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play, Star, Users, Box as Cube, Zap, ShieldCheck } from "lucide-react";
import { ProductCard } from "@/components/products/product-card";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/utils";

const stats = [
  { label: "Products Sold", value: "12,847", icon: Cube },
  { label: "Active Servers", value: "3,420", icon: Users },
  { label: "Resources", value: "890+", icon: Zap },
];

const featuredProducts = [
  {
    id: "1",
    name: "Premium Police MDT System",
    slug: "premium-police-mdt",
    description: "A complete police MDT system for FiveM with CAD integration.",
    shortDescription: "Complete police MDT with CAD integration.",
    price: 29.99,
    comparePrice: 49.99,
    categoryId: "esx",
    category: { id: "esx", name: "ESX", slug: "esx", sortOrder: 0, isActive: true, createdAt: new Date() },
    isESX: true,
    isQBCore: false,
    isQBox: false,
    isStandalone: false,
    frameworks: "ESX",
    images: [],
    thumbnail: null,
    downloadUrl: null,
    fileSize: "2.4 MB",
    version: "2.1.0",
    stock: -1,
    isDigital: true,
    isFeatured: true,
    isTopSeller: true,
    isActive: true,
    metaTitle: null,
    metaDescription: null,
    rating: 4.9,
    reviewCount: 128,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "2",
    name: "Modern City MLO Pack",
    slug: "modern-city-mlo-pack",
    description: "High-quality MLO interiors for your FiveM city server.",
    shortDescription: "High-quality MLO interiors.",
    price: 49.99,
    comparePrice: 79.99,
    categoryId: "mlo",
    category: { id: "mlo", name: "MLO", slug: "mlo", sortOrder: 0, isActive: true, createdAt: new Date() },
    isESX: false,
    isQBCore: false,
    isQBox: false,
    isStandalone: true,
    frameworks: "Standalone",
    images: [],
    thumbnail: null,
    downloadUrl: null,
    fileSize: "15.2 MB",
    version: "1.0.0",
    stock: -1,
    isDigital: true,
    isFeatured: true,
    isTopSeller: true,
    isActive: true,
    metaTitle: null,
    metaDescription: null,
    rating: 4.8,
    reviewCount: 94,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "3",
    name: "Advanced Vehicle Shop",
    slug: "advanced-vehicle-shop",
    description: "Fully featured vehicle dealership with financing and test drives.",
    shortDescription: "Vehicle dealership with financing.",
    price: 39.99,
    comparePrice: null,
    categoryId: "qbcore",
    category: { id: "qbcore", name: "QB-Core", slug: "qbcore", sortOrder: 0, isActive: true, createdAt: new Date() },
    isESX: false,
    isQBCore: true,
    isQBox: false,
    isStandalone: false,
    frameworks: "QB-Core",
    images: [],
    thumbnail: null,
    downloadUrl: null,
    fileSize: "3.1 MB",
    version: "1.5.2",
    stock: -1,
    isDigital: true,
    isFeatured: false,
    isTopSeller: false,
    isActive: true,
    metaTitle: null,
    metaDescription: null,
    rating: 4.7,
    reviewCount: 67,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

const topSellers = [
  {
    id: "4",
    name: "Realistic HUD & Status",
    slug: "realistic-hud-status",
    shortDescription: "Clean, modern HUD for FiveM servers.",
    price: 19.99,
    comparePrice: 29.99,
    categoryId: "standalone",
    category: { id: "standalone", name: "Standalone", slug: "standalone", sortOrder: 0, isActive: true, createdAt: new Date() },
    rating: 4.9,
    reviewCount: 203,
    images: [],
    isTopSeller: true,
  },
  {
    id: "5",
    name: "Gang System & Territory",
    slug: "gang-system-territory",
    shortDescription: "Full gang warfare and territory control system.",
    price: 34.99,
    comparePrice: null,
    categoryId: "esx",
    category: { id: "esx", name: "ESX", slug: "esx", sortOrder: 0, isActive: true, createdAt: new Date() },
    rating: 4.8,
    reviewCount: 156,
    images: [],
    isTopSeller: true,
  },
  {
    id: "6",
    name: "Customizable Phone App",
    slug: "customizable-phone-app",
    shortDescription: "Modern phone with customizable apps and features.",
    price: 24.99,
    comparePrice: 34.99,
    categoryId: "qbcore",
    category: { id: "qbcore", name: "QB-Core", slug: "qbcore", sortOrder: 0, isActive: true, createdAt: new Date() },
    rating: 4.7,
    reviewCount: 189,
    images: [],
    isTopSeller: true,
  },
];

const reviews = [
  {
    id: "r1",
    user: { name: "MikeR", avatar: null },
    product: "Premium Police MDT System",
    rating: 5,
    comment: "Best MDT system I've used. Clean code and excellent support.",
    createdAt: new Date("2024-11-15"),
    isVerifiedPurchase: true,
  },
  {
    id: "r2",
    user: { name: "SarahL", avatar: null },
    product: "Modern City MLO Pack",
    rating: 5,
    comment: "Stunning interiors that really bring the city to life.",
    createdAt: new Date("2024-11-10"),
    isVerifiedPurchase: true,
  },
  {
    id: "r3",
    user: { name: "JakeT", avatar: null },
    product: "Advanced Vehicle Shop",
    rating: 4,
    comment: "Great vehicle shop system, easy to configure.",
    createdAt: new Date("2024-11-05"),
    isVerifiedPurchase: true,
  },
];

const recentPurchases = [
  { user: "AlexM", product: "Premium Police MDT System", time: "2 minutes ago" },
  { user: "SniperPro", product: "Modern City MLO Pack", time: "15 minutes ago" },
  { user: "RoleplayKing", product: "Advanced Vehicle Shop", time: "1 hour ago" },
  { user: "CityLifeRP", product: "Gang System & Territory", time: "3 hours ago" },
];

const faqs = [
  {
    q: "What frameworks do your scripts support?",
    a: "Our products support ESX, QB-Core, QBox, and Standalone frameworks. Each product page lists its compatible frameworks.",
  },
  {
    q: "Do I get lifetime updates?",
    a: "Yes, all purchases include free lifetime updates for the version you bought.",
  },
  {
    q: "Can I get a refund?",
    a: "We offer refunds within 7 days if the product doesn't work as described, subject to review.",
  },
  {
    q: "How do I install the scripts?",
    a: "Each product includes detailed installation documentation. Our support team is also available to help.",
  },
];

const partners = [
  { name: "Cfx.re", website: "#", logo: "C" },
  { name: "Tebex", website: "#", logo: "T" },
  { name: "Discord", website: "#", logo: "D" },
  { name: "FiveM", website: "#", logo: "5" },
];

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-24 lg:pt-32 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-900 to-black/80 z-0" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/2" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-accent-400 text-xs font-medium mb-6 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-500"></span>
            </span>
            Now supporting QB-Core & QBox
          </div>

          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-white mb-6 animate-fade-in">
            Premium FiveM <br />
            <span className="text-gradient">Resources & Development</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mb-10 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Elevate your FiveM server with professionally crafted scripts, MLOs, and
            custom development services. Trusted by thousands of server owners worldwide.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <Link
              href="/products"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-accent-500 to-primary-600 text-white font-semibold rounded-xl text-lg shadow-lg shadow-accent/25 hover:from-accent-600 hover:to-primary-700 transition-all"
            >
              <Play className="mr-2 h-5 w-5" /> Explore Products
            </Link>
            <Link
              href="/services"
              className="w-full sm:w-auto px-8 py-4 border border-white/20 text-white font-semibold rounded-xl text-lg hover:bg-white/10 transition-all"
            >
              Custom Services
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-white/10 bg-dark-800/30">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className={cn(
                  "p-6 rounded-xl border border-white/10 bg-dark-900/50 hover:border-accent-500/30 transition-all group"
                )}
              >
                <div className="flex items-center gap-3 mb-3">
                  <stat.icon className="h-6 w-6 text-accent-400" />
                  <span className="text-sm font-medium text-gray-400 group-hover:text-white transition-colors">
                    {stat.label}
                  </span>
                </div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold text-white mb-2">Featured Products</h2>
              <p className="text-gray-400">Hand-picked premium resources for your server.</p>
            </div>
            <Link href="/products" className="text-sm font-medium text-accent-400 hover:text-accent-300 transition-colors">
              View all <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} variant="featured" />
            ))}
          </div>
        </div>
      </section>

      {/* Top Sellers */}
      <section className="py-20 border-y border-white/10 bg-dark-800/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold text-white mb-2">Top Sellers</h2>
              <p className="text-gray-400">Most popular resources among our community.</p>
            </div>
            <Link href="/products?sort=popular" className="text-sm font-medium text-accent-400 hover:text-accent-300 transition-colors">
              View all <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topSellers.map((product) => (
              <ProductCard key={product.id} product={product as any} />
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold text-white mb-2">Customer Reviews</h2>
              <p className="text-gray-400">What our customers are saying.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="p-6 rounded-xl border border-white/10 bg-dark-800"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-dark-700 flex items-center justify-center text-sm font-medium text-gray-400">
                    {review.user.name?.charAt(0) || "U"}
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-white">{review.user.name}</h4>
                    <div className="flex text-yellow-500 text-xs">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className={`h-3 w-3 ${star <= review.rating ? "fill-current" : "text-gray-600"}`} />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed mb-4">
                  "{review.comment}"
                </p>
                <div className="flex items-baseline gap-1">
                  <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Verified Purchase
                  </span>
                  <span className="text-xs text-gray-500">· {review.product}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Purchases */}
      <section className="py-20 border-y border-white/10 bg-dark-800/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl font-display font-bold text-white mb-2">Recent Purchases</h2>
              <p className="text-gray-400">Live activity from our community.</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-white/10 bg-dark-900">
            <div className="relative animate-pulse">
              <div className="absolute inset-0 bg-accent-500/10 rounded-full blur-[100px]" />
            </div>
            <div className="relative space-y-1">
              {recentPurchases.map((purchase, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between px-6 py-3 border-b border-white/5 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-dark-700 flex items-center justify-center text-xs font-medium text-gray-400">
                      {purchase.user.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm text-white font-medium">{purchase.user}</p>
                      <p className="text-xs text-gray-500">purchased</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-white font-medium">{purchase.product}</p>
                    <p className="text-xs text-gray-500">{purchase.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="group text-left p-6 rounded-xl border border-white/10 bg-dark-800 hover:border-accent-500/30 transition-all"
              >
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-accent-400 transition-colors">
                  {faq.q}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-dark-800 to-dark-900 p-8 md:p-12 overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10 text-center">
              <h2 className="text-3xl font-display font-bold text-white mb-4">Need Help?</h2>
              <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto">
                Our support team is ready to assist you with any questions about
                our products or services.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/support" className="px-8 py-4 bg-gradient-to-r from-accent-500 to-primary-600 text-white font-semibold rounded-xl hover:from-accent-600 hover:to-primary-700 transition-all">
                  Open Support Ticket
                </Link>
                <Link href="/discord" className="px-8 py-4 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 transition-all">
                  Join Discord Community
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official Partners */}
      <section className="py-20 border-y border-white/10 bg-dark-800/30">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-2">Official Partners</h2>
          <p className="text-gray-400 mb-12">Trusted by the best in the community.</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {partners.map((partner) => (
              <a
                key={partner.name}
                href={partner.website}
                className="flex items-center justify-center w-24 h-16 rounded-lg border border-white/10 bg-dark-800 hover:border-accent-500/50 hover:scale-105 transition-all"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="text-xl font-bold text-white">{partner.logo}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
