"use client"

import { useState } from "react"

export function TransactionTable() {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const transactions = [
    { date: "2024-01-15", token: "ETH", type: "Swap", amount: "$500.00", hash: "0xabc123..." },
    { date: "2024-01-14", token: "USDT", type: "Deposit", amount: "$1,000.00", hash: "0xdef456..." },
    { date: "2024-01-10", token: "BTC", type: "Swap", amount: "$300.00", hash: "0xghi789..." },
    { date: "2024-01-08", token: "SOL", type: "Swap", amount: "$200.00", hash: "0xjkl012..." },
    { date: "2024-01-05", token: "BNB", type: "Swap", amount: "$150.00", hash: "0xmno345..." },
    { date: "2024-01-03", token: "USDT", type: "Deposit", amount: "$2,000.00", hash: "0xpqr678..." },
    { date: "2024-01-01", token: "ETH", type: "Swap", amount: "$750.00", hash: "0xstu901..." },
  ]

  const totalPages = Math.ceil(transactions.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedTransactions = transactions.slice(startIndex, startIndex + itemsPerPage)

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-6">Transaction History</h2>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left py-3 text-slate-400">Date</th>
              <th className="text-left py-3 text-slate-400">Token</th>
              <th className="text-left py-3 text-slate-400">Type</th>
              <th className="text-right py-3 text-slate-400">Amount</th>
              <th className="text-left py-3 text-slate-400">Hash</th>
            </tr>
          </thead>
          <tbody>
            {paginatedTransactions.map((tx, index) => (
              <tr key={index} className="border-b border-slate-700/50 hover:bg-slate-700/30">
                <td className="py-4">{tx.date}</td>
                <td className="py-4 font-medium">{tx.token}</td>
                <td className="py-4">
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      tx.type === "Swap"
                        ? "bg-indigo-600/20 text-indigo-400"
                        : tx.type === "Deposit"
                          ? "bg-emerald-600/20 text-emerald-400"
                          : "bg-red-600/20 text-red-400"
                    }`}
                  >
                    {tx.type}
                  </span>
                </td>
                <td className="py-4 text-right font-medium">{tx.amount}</td>
                <td className="py-4">
                  <a href="#" className="text-indigo-400 hover:text-indigo-300 font-mono text-sm">
                    {tx.hash}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3">
        {paginatedTransactions.map((tx, index) => (
          <div key={index} className="bg-slate-700 rounded-lg p-4">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="font-medium">{tx.token}</p>
                <p className="text-slate-400 text-sm">{tx.date}</p>
              </div>
              <span
                className={`px-2 py-1 rounded text-xs ${
                  tx.type === "Swap"
                    ? "bg-indigo-600/20 text-indigo-400"
                    : tx.type === "Deposit"
                      ? "bg-emerald-600/20 text-emerald-400"
                      : "bg-red-600/20 text-red-400"
                }`}
              >
                {tx.type}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-medium">{tx.amount}</span>
              <a href="#" className="text-indigo-400 hover:text-indigo-300 font-mono text-xs">
                {tx.hash}
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-2 mt-6 pt-6 border-t border-slate-700">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="btn-secondary disabled:opacity-50"
          >
            Previous
          </button>

          <span className="text-slate-400">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="btn-secondary disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}
