export function CurrentPosition() {
  const positions = [
    { token: "BTC", amount: "0.25", value: "$12,500", growth: "+15.2%", positive: true },
    { token: "ETH", amount: "2.5", value: "$8,750", growth: "+8.7%", positive: true },
    { token: "SOL", amount: "50", value: "$3,200", growth: "-2.1%", positive: false },
    { token: "BNB", amount: "15", value: "$4,500", growth: "+12.3%", positive: true },
  ]

  return (
    <div className="lg:col-span-2">
      <div className="card">
        <h2 className="text-xl font-semibold mb-6">Current Position</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {positions.map((position) => (
            <div key={position.token} className="bg-slate-700 rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-medium">{position.token}</h3>
                <span className={`text-sm ${position.positive ? "text-emerald-400" : "text-red-400"}`}>
                  {position.growth}
                </span>
              </div>
              <p className="text-slate-400 text-sm mb-1">
                {position.amount} {position.token}
              </p>
              <p className="text-lg font-semibold">{position.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
