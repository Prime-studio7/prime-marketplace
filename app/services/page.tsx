import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Package, Image, Palette, Hammer, Brain } from "lucide-react";

const services = [
  {
    id: "1",
    title: "Custom FiveM Development",
    description:
      "Bespoke FiveM scripts and resources tailored to your server's needs. From economy systems to custom mechanics, we build it all.",
    icon: Code,
    price: "From $99",
    features: ["Custom scripts", "Framework compatible", "Bug-free guarantee", "Source code included"],
  },
  {
    id: "2",
    title: "Custom Scripts",
    description:
      "Standalone scripts for any FiveM framework. Jobs, shops, phone systems, and more - all optimized for performance.",
    icon: Package,
    price: "From $49",
    features: ["ESX, QB-Core, QBox", "Standalone options", "Documentation included", "Lifetime updates"],
  },
  {
    id: "3",
    title: "MLO Development",
    description:
      "Custom MLO interiors designed for your server. Police stations, hospitals, businesses, and unique locations.",
    icon: Image,
    price: "From $149",
    features: ["Custom interiors", "Optimized LODs", "Collision included", "OpenIV compatible"],
  },
  {
    id: "4",
    title: "Custom Maps & Arenas",
    description:
      "Custom-built maps and PvP arenas for events, roleplay, and competitive gameplay on your FiveM server.",
    icon: Palette,
    price: "From $199",
    features: ["Custom terrain", "Event-ready", "Performance optimized", "Sync support"],
  },
  {
    id: "5",
    title: "3D Logos & Branding",
    description:
      "Professional 3D logos, server branding, and visual assets for your FiveM community.",
    icon: Brain,
    price: "From $79",
    features: ["3D logo design", "Brand identity", "Transparent files", "Commercial use"],
  },
  {
    id: "6",
    title: "UI Design",
    description:
      "Modern, responsive UI/UX design for your FiveM server's NUI interfaces, HUDs, and menus.",
    icon: Code,
    price: "From $129",
    features: ["Custom NUI design", "HUD design", "Menu systems", "Responsive layouts"],
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-[calc(100vh-200px)]">
      <section className="py-20 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-accent-400 text-xs font-medium mb-6">
            Now accepting custom projects
          </div>
          <h1 className="text-5xl font-display font-bold text-white mb-6">Custom Development Services</h1>
          <p className="text-xl text-gray-300 mb-10 max-w-xl mx-auto">
            Professional FiveM development services for your server. From custom scripts to full MLO development,
            we bring your vision to life.
          </p>
        </div>
      </section>

      <section className="py-20 border-y border-white/10 bg-dark-800/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="p-8 rounded-2xl border border-white/10 bg-dark-800 hover:border-accent-500/30 hover:shadow-2xl hover:shadow-accent/10 transition-all group"
              >
                <div className="w-14 h-14 rounded-xl bg-accent-500/10 flex items-center justify-center text-accent-400 mb-6 group-hover:bg-accent-500 group-hover:text-white transition-all">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <div className="space-y-3 mb-8">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <ArrowRight className="h-3 w-3 text-accent-400" />
                      <span className="text-sm text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-white">{service.price}</span>
                </div>
                <Button
                  href="/services/request-quote"
                  className="w-full py-3 text-sm font-semibold premium-gradient shadow-lg shadow-accent/25 hover:shadow-accent/40 transition-all"
                >
                  Request a Quote
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Request Quote CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-dark-800 to-dark-900 p-8 md:p-12 overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10 text-center">
              <h2 className="text-3xl font-display font-bold text-white mb-4">Have a custom project?</h2>
              <p className="text-gray-400 mb-8 max-w-lg mx-auto">
                Tell us about your project and we'll provide a free quote. No obligation.
              </p>
              <Link
                href="/services/request-quote"
                className="px-8 py-4 bg-gradient-to-r from-accent-500 to-primary-600 text-white font-semibold rounded-xl hover:from-accent-600 hover:to-primary-700 transition-all inline-block"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
