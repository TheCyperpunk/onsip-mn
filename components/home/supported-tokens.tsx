export function SupportedTokens() {
  const tokens = [
    { symbol: "BTC", name: "Wrapped Bitcoin", color: "bg-orange-500" },
    { symbol: "ETH", name: "Wrapped Ethereum", color: "bg-blue-500" },
    { symbol: "SOL", name: "Wrapped Solana", color: "bg-purple-500" },
    { symbol: "BNB", name: "BNB Token", color: "bg-yellow-500" },
  ]

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Supported Tokens</h2>
          <p className="text-slate-400">Invest in top crypto assets with automatic dollar-cost averaging</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {tokens.map((token) => (
            <div key={token.symbol} className="card text-center hover:bg-slate-700 transition-colors">
              <div className={`w-16 h-16 ${token.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <span className="text-white font-bold text-lg">{token.symbol}</span>
              </div>
              <h3 className="font-semibold mb-1">{token.symbol}</h3>
              <p className="text-slate-400 text-sm">{token.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
