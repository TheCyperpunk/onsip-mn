"use client"

interface TokenSelectorProps {
  selectedTokens: string[]
  onSelectionChange: (tokens: string[]) => void
}

export function TokenSelector({ selectedTokens, onSelectionChange }: TokenSelectorProps) {
  const tokens = [
    { symbol: "BTC", name: "Bitcoin", color: "bg-orange-500" },
    { symbol: "BNB", name: "BNB", color: "bg-yellow-500" },
    { symbol: "ETH", name: "Ethereum", color: "bg-blue-500" },
    { symbol: "SOL", name: "Solana", color: "bg-purple-500" },
  ]

  const toggleToken = (symbol: string) => {
    if (selectedTokens.includes(symbol)) {
      onSelectionChange(selectedTokens.filter((t) => t !== symbol))
    } else {
      onSelectionChange([...selectedTokens, symbol])
    }
  }

  return (
    <div>
      <h3 className="text-lg font-medium mb-4">Select Tokens</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {tokens.map((token) => (
          <button
            key={token.symbol}
            type="button"
            onClick={() => toggleToken(token.symbol)}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedTokens.includes(token.symbol)
                ? "border-indigo-500 bg-indigo-500/10"
                : "border-slate-600 hover:border-slate-500"
            }`}
          >
            <div className={`w-12 h-12 ${token.color} rounded-full flex items-center justify-center mx-auto mb-2`}>
              <span className="text-white font-bold">{token.symbol}</span>
            </div>
            <p className="font-medium">{token.symbol}</p>
          </button>
        ))}
      </div>
    </div>
  )
}
