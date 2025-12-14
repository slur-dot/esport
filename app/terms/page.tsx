export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#240046] to-[#10002B] py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="rounded-xl border border-[#7209B7]/30 bg-black/30 p-8 backdrop-blur-lg">
          <h1 className="mb-8 bg-gradient-to-r from-[#F72585] via-[#B5179E] to-[#7209B7] bg-clip-text text-4xl font-bold text-transparent">
            Terms of Service
          </h1>
          
          <div className="space-y-6 text-gray-300">
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">1. Acceptance of Terms</h2>
              <p>
                By accessing and using the EsportsGate platform, you accept and agree to be bound by the terms and provision of this agreement.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">2. User Accounts</h2>
              <p>
                You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">3. Platform Usage</h2>
              <p>
                You agree to use our platform only for lawful purposes and in accordance with these Terms of Service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">4. Tournament Participation</h2>
              <p>
                Participation in tournaments is subject to additional rules and regulations that will be provided for each specific event.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">5. Contact Information</h2>
              <p>
                If you have any questions about these Terms of Service, please contact us at legal@esportsgate.com
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
} 