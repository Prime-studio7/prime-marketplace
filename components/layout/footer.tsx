import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Store", href: "/products" },
  { name: "Services", href: "/services" },
  { name: "Support", href: "/support" },
  { name: "Documentation", href: "/docs" },
  { name: "Partners", href: "/partners" },
];

const companyLinks = [
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Terms & Conditions", href: "/terms" },
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Careers", href: "/careers" },
];

const socialLinks = [
  { name: "Discord", href: "#", icon: "D" },
  { name: "Twitter", href: "#", icon: "T" },
  { name: "GitHub", href: "#", icon: "G" },
  { name: "YouTube", href: "#", icon: "Y" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-dark-900">
      <div className="px-6 py-12 md:py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent-500 to-primary-600 flex items-center justify-center">
                <span className="text-white font-bold text-xs tracking-tighter">F</span>
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">
                Fenix Studios
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Premium FiveM scripts, MLOs, and custom development services for your
              server. Quality you can trust, support you can rely on.
            </p>
            <div className="flex gap-4 mt-6">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  className="w-9 h-9 rounded-lg bg-dark-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-accent-600 transition-all"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="text-sm font-bold">{s.icon}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">
              Store
            </h3>
            <ul className="space-y-3">
              {navLinks
                .filter((_, i) => i < 3)
                .map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">
              Support
            </h3>
            <ul className="space-y-3">
              {navLinks
                .filter((_, i) => i >= 2 && i < 5)
                .map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">
              Legal
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>
              © {new Date().getFullYear()} Fenix Studios Marketplace. All rights
              reserved.
            </p>
            <div className="flex gap-6">
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms & Conditions
              </Link>
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/contact" className="hover:text-white transition-colors">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
