export function ActiveSIPs() {
  const sips = [
    {
      id: 1,
      allocations: { ETH: 40, BTC: 30, SOL: 20, BNB: 10 },
      frequency: "Weekly",
      nextExecution: "2 days",
      totalInvested: "$2,500",
    },
    {
      id: 2,
      allocations: { BTC: 50, ETH: 50 },
      frequency: "Monthly",
      nextExecution: "12 days",
      totalInvested: "$5,000",
    },
  ]

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-6">Active SIPs</h2>

      <div className="space-y-4">
        {sips.map((sip) => (
          <div key={sip.id} className="bg-slate-700 rounded-lg p-4">
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-medium">SIP #{sip.id}</h3>
              <span className="text-emerald-400 text-sm">{sip.frequency}</span>
            </div>

            <div className="space-y-2 mb-3">
              {Object.entries(sip.allocations).map(([token, percentage]) => (
                <div key={token} className="flex justify-between text-sm">
                  <span>{token}</span>
                  <span>{percentage}%</span>
                </div>
              ))}
            </div>

            <div className="text-sm text-slate-400">
              <p>Next: {sip.nextExecution}</p>
              <p>Invested: {sip.totalInvested}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
