"use client"

import { useState } from "react"

export function TransactionHistory() {
  const [showMobile, setShowMobile] = useState(false)

  const transactions = [
    { date: "2024-01-15", type: "Swap", token: "ETH", amount: "$500.00" },
    { date: "2024-01-14", type: "Deposit", token: "USDT", amount: "$1,000.00" },
    { date: "2024-01-10", type: "Swap", token: "BTC", amount: "$300.00" },
    { date: "2024-01-08", type: "Swap", token: "SOL", amount: "$200.00" },
  ]

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Transaction History</h2>
        <button className="md:hidden btn-secondary" onClick={() => setShowMobile(!showMobile)}>
          {showMobile ? "Hide" : "Show"} Transactions
        </button>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left py-3 text-slate-400">Date</th>
              <th className="text-left py-3 text-slate-400">Type</th>
              <th className="text-left py-3 text-slate-400">Token</th>
              <th className="text-right py-3 text-slate-400">Amount</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx, index) => (
              <tr key={index} className="border-b border-slate-700/50">
                <td className="py-3">{tx.date}</td>
                <td className="py-3">
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      tx.type === "Swap" ? "bg-indigo-600/20 text-indigo-400" : "bg-emerald-600/20 text-emerald-400"
                    }`}
                  >
                    {tx.type}
                  </span>
                </td>
                <td className="py-3">{tx.token}</td>
                <td className="py-3 text-right">{tx.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className={`md:hidden space-y-3 ${showMobile ? "block" : "hidden"}`}>
        {transactions.map((tx, index) => (
          <div key={index} className="bg-slate-700 rounded-lg p-4">
            <div className="flex justify-between items-start mb-2">
              <span className="font-medium">{tx.token}</span>
              <span className="text-slate-400 text-sm">{tx.date}</span>
            </div>
            <div className="flex justify-between items-center">
              <span
                className={`px-2 py-1 rounded text-xs ${
                  tx.type === "Swap" ? "bg-indigo-600/20 text-indigo-400" : "bg-emerald-600/20 text-emerald-400"
                }`}
              >
                {tx.type}
              </span>
              <span className="font-medium">{tx.amount}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
