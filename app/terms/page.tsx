export default function TermsPage() {
  return (
    <div className="min-h-[calc(100vh-200px)]">
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl font-display font-bold text-white mb-4">Terms & Conditions</h1>
            <p className="text-gray-400">Last updated: December 18, 2026</p>
          </div>

          <div className="prose prose-dark max-w-none text-gray-300 space-y-8">
            <h2 className="text-2xl font-bold text-white">1. Acceptance of Terms</h2>
            <p>
              By accessing and using Fenix Studios Marketplace ("we", "us", "our"), you agree to be bound by these Terms and Conditions. If you do not agree, please discontinue use immediately.
            </p>

            <h2 className="text-2xl font-bold text-white">2. Use of the Marketplace</h2>
            <p>
              You may browse and purchase digital products (scripts, MLOs, and development services) available on our website. All products are intended for use with FiveM servers and are provided "as is" without warranty.
            </p>

            <h2 className="text-2xl font-bold text-white">3. Purchases and Payments</h2>
            <p>
              All prices are in USD. Payments are processed through Stripe or Tebex. We do not store your payment information. All sales are final except as described in our refund policy.
            </p>

            <h2 className="text-2xl font-bold text-white">4. Refund Policy</h2>
            <p>
              We offer refunds within 7 days of purchase if the product does not work as described. Refund requests are subject to review and must be submitted through our support center.
            </p>

            <h2 className="text-2xl font-bold text-white">5. Intellectual Property</h2>
            <p>
              All products sold on Fenix Studios Marketplace are the intellectual property of their respective creators. You are granted a non-transferable, non-exclusive license to use the product on your FiveM server(s). Resale or redistribution is strictly prohibited.
            </p>

            <h2 className="text-2xl font-bold text-white">6. User Accounts</h2>
            <p>
              You are responsible for maintaining the confidentiality of your account credentials. We do not collect or store third-party passwords. OAuth authentication via Discord and Cfx.re is supported.
            </p>

            <h2 className="text-2xl font-bold text-white">7. Limitation of Liability</h2>
            <p>
              Fenix Studios is not liable for any indirect, incidental, or consequential damages arising from your use of our products or services.
            </p>

            <h2 className="text-2xl font-bold text-white">8. Governing Law</h2>
            <p>
              These terms are governed by the laws of the jurisdiction in which Fenix Studios operates.
            </p>

            <h2 className="text-2xl font-bold text-white">9. Contact Us</h2>
            <p>
              If you have questions about these Terms, please contact us at support@fenixstudios.example.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
