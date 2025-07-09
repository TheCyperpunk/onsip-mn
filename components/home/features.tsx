import { ShieldCheckIcon, ClockIcon, ArrowPathIcon, XMarkIcon } from "@heroicons/react/24/outline"

export function Features() {
  const features = [
    {
      icon: ShieldCheckIcon,
      title: "Non-custodial",
      description: "Your funds remain in your wallet. Full control, always.",
    },
    {
      icon: ClockIcon,
      title: "Automated via Chainlink",
      description: "Reliable automation powered by Chainlink Keepers.",
    },
    {
      icon: ArrowPathIcon,
      title: "Uses PancakeSwap",
      description: "Best liquidity and rates through PancakeSwap DEX.",
    },
    {
      icon: XMarkIcon,
      title: "Cancel Anytime",
      description: "Stop or modify your SIP plan whenever you want.",
    },
  ]

  return (
    <section className="py-24 bg-slate-800/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Why Choose OnChain SIP?</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Built on proven DeFi infrastructure with security and transparency at its core
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-indigo-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-8 h-8 text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-slate-400 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
