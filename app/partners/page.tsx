import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Users, Handshake, ShieldCheck, Mail } from "lucide-react";

const partners = [
  {
    name: "Cfx.re",
    logo: "CFX",
    description: "The official FiveM platform and framework creators.",
    website: "https://cfx.re/",
  },
  {
    name: "Tebex",
    logo: "T",
    description: "Leading payment and store platform for gaming communities.",
    website: "https://tebex.io/",
  },
  {
    name: "Discord",
    logo: "D",
    description: "Community communication platform for FiveM servers.",
    website: "https://discord.com/",
  },
  {
    name: "OpenIV",
    logo: "O",
    description: "The premier tool for modifying GTA V game files.",
    website: "https://openiv.com/",
  },
  {
    name: "ESX",
    logo: "E",
    description: "Popular FiveM roleplay framework.",
    website: "https://esx-framework.org/",
  },
  {
    name: "QB-Core",
    logo: "Q",
    description: "Modern FiveM framework for roleplay servers.",
    website: "https://qbcore-framework.org/",
  },
];

export default function PartnersPage() {
  return (
    <div className="min-h-[calc(100vh-200px)]">
      <section className="py-20 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-accent-400 text-xs font-medium mb-6">
            Official Partners
          </div>
          <h1 className="text-5xl font-display font-bold text-white mb-6">Our Partners</h1>
          <p className="text-xl text-gray-300 mb-12 max-w-xl mx-auto">
            We collaborate with the best platforms and frameworks in the FiveM community
            to bring you the highest quality products and services.
          </p>

          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="flex flex-col items-center justify-center gap-3 p-8 rounded-2xl border border-white/10 bg-dark-800 hover:border-accent-500/30 hover:shadow-2xl hover:shadow-accent/10 transition-all group"
              >
                <div className="w-16 h-16 rounded-xl bg-dark-900 flex items-center justify-center border border-white/10 group-hover:border-accent-500 transition-colors">
                  <span className="text-2xl font-bold text-white">{partner.logo}</span>
                </div>
                <div className="text-center">
                  <h4 className="text-sm font-semibold text-white">{partner.name}</h4>
                  <p className="text-xs text-gray-500 text-center leading-relaxed">
                    {partner.description}
                  </p>
                </div>
                <a
                  href={partner.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 text-xs text-accent-400 font-medium hover:text-accent-300 transition-colors flex items-center gap-1"
                >
                  Visit Website <span>→</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-y border-white/10 bg-dark-800/30">
        <div className="max-w-4xl mx-auto px-6">
          <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-dark-800 to-dark-900 p-8 md:p-12 overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10">
              <h2 className="text-3xl font-display font-bold text-white mb-4 text-center">Become a Partner</h2>
              <p className="text-gray-400 text-center mb-10 max-w-lg mx-auto">
                Are you a platform, framework, or community in the FiveM ecosystem?
                Partner with us and reach thousands of server owners.
              </p>

              <div className="grid md:grid-cols-3 gap-8 mb-10">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-accent-500/20 flex items-center justify-center mx-auto mb-4 text-accent-400">
                    <Handshake className="h-6 w-6" />
                  </div>
                  <h4 className="text-sm font-semibold text-white mb-2">Co-Marketing</h4>
                  <p className="text-xs text-gray-500">Joint promotions and campaigns</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-accent-500/20 flex items-center justify-center mx-auto mb-4 text-accent-400">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <h4 className="text-sm font-semibold text-white mb-2">Verified Partner</h4>
                  <p className="text-xs text-gray-500">Official partner badge and listing</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-accent-500/20 flex items-center justify-center mx-auto mb-4 text-accent-400">
                    <Users className="h-6 w-6" />
                  </div>
                  <h4 className="text-sm font-semibold text-white mb-2">Revenue Share</h4>
                  <p className="text-xs text-gray-500">Earn from referred customers</p>
                </div>
              </div>

              <Button
                href="/partners/apply"
                className="px-8 py-4 bg-gradient-to-r from-accent-500 to-primary-600 text-white font-semibold rounded-xl hover:from-accent-600 hover:to-primary-700 transition-all inline-block"
              >
                Apply to Become a Partner
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
