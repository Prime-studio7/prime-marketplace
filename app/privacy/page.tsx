export default function PrivacyPage() {
  return (
    <div className="min-h-[calc(100vh-200px)]">
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl font-display font-bold text-white mb-4">Privacy Policy</h1>
            <p className="text-gray-400">Last updated: December 18, 2026</p>
          </div>

          <div className="prose prose-dark max-w-none text-gray-300 space-y-8">
            <h2 className="text-2xl font-bold text-white">1. Information We Collect</h2>
            <p>
              We collect information you provide directly to us, such as your name, email address, and account credentials when you create an account or make a purchase.
            </p>

            <h2 className="text-2xl font-bold text-white">2. Third-Party Authentication</h2>
            <p>
              We offer OAuth authentication via Discord and Cfx.re. We never collect or store third-party passwords. Authentication is handled by the respective providers.
            </p>

            <h2 className="text-2xl font-bold text-white">3. Payment Information</h2>
            <p>
              We do not collect or store your payment card details. Payments are processed securely by Stripe or Tebex, who are PCI-compliant payment processors.
            </p>

            <h2 className="text-2xl font-bold text-white">4. How We Use Your Information</h2>
            <p>
              We use your information to process orders, provide customer support, send updates about your purchases, and improve our services.
            </p>

            <h2 className="text-2xl font-bold text-white">5. Data Sharing</h2>
            <p>
              We do not sell or rent your personal information to third parties. We may share data with trusted service providers (payment processors, email services) solely to operate our marketplace.
            </p>

            <h2 className="text-2xl font-bold text-white">6. Data Security</h2>
            <p>
              We implement industry-standard security measures to protect your information, including encryption and secure authentication.
            </p>

            <h2 className="text-2xl font-bold text-white">7. Your Rights</h2>
            <p>
              You may request access to, correction of, or deletion of your personal data by contacting our support team.
            </p>

            <h2 className="text-2xl font-bold text-white">8. Cookies</h2>
            <p>
              We use cookies to maintain your session, remember preferences, and analyze site traffic. You can manage cookie preferences in your browser settings.
            </p>

            <h2 className="text-2xl font-bold text-white">9. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us at privacy@fenixstudios.example.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
