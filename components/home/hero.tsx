import Link from "next/link"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900">
      <div className="container mx-auto px-4 py-24 sm:py-32">
        <div className="text-center">
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">
            Invest in Crypto{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">
              Automatically
            </span>
            , On-Chain
          </h1>

          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Create a decentralized SIP using stablecoins on BNB Chain. Non-custodial, automated, and fully transparent.
          </p>

          <Link href="/create-sip" className="btn-primary text-lg px-8 py-4 inline-block">
            Get Started
          </Link>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl"></div>
      </div>
    </section>
  )
}
