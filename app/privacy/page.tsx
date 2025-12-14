export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#240046] to-[#10002B] py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="rounded-xl border border-[#7209B7]/30 bg-black/30 p-8 backdrop-blur-lg">
          <h1 className="mb-8 bg-gradient-to-r from-[#F72585] via-[#B5179E] to-[#7209B7] bg-clip-text text-4xl font-bold text-transparent">
            Privacy Policy
          </h1>
          
          <div className="space-y-6 text-gray-300">
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">1. Information We Collect</h2>
              <p>
                We collect information you provide directly to us, such as when you create an account, participate in tournaments, or contact us for support.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">2. How We Use Your Information</h2>
              <p>
                We use the information we collect to provide, maintain, and improve our services, process transactions, and communicate with you.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">3. Information Sharing</h2>
              <p>
                We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">4. Data Security</h2>
              <p>
                We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">5. Your Rights</h2>
              <p>
                You have the right to access, update, or delete your personal information. Contact us at privacy@esportsgate.com for any privacy-related requests.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">6. Changes to This Policy</h2>
              <p>
                We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
} 