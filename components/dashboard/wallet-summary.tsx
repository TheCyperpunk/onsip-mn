export function WalletSummary() {
  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-6">Wallet Summary</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <p className="text-slate-400 text-sm mb-1">Net Worth</p>
          <p className="text-2xl font-bold text-emerald-400">$12,450.32</p>
        </div>

        <div>
          <p className="text-slate-400 text-sm mb-1">Total Invested</p>
          <p className="text-2xl font-bold">$10,000.00</p>
        </div>

        <div>
          <p className="text-slate-400 text-sm mb-1">Total Profit/Loss</p>
          <p className="text-2xl font-bold text-emerald-400">+$2,450.32 (+24.5%)</p>
        </div>

        <div>
          <p className="text-slate-400 text-sm mb-1">Active SIPs</p>
          <p className="text-2xl font-bold">3</p>
        </div>
      </div>
    </div>
  )
}
