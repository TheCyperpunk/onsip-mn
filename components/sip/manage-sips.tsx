"use client"

import { PlayIcon, PauseIcon, XMarkIcon, ArrowDownTrayIcon } from "@heroicons/react/24/outline"
import toast from "react-hot-toast"

export function ManageSIPs() {
  const sips = [
    {
      id: 1,
      tokens: { ETH: 40, BTC: 30, SOL: 20, BNB: 10 },
      amount: "$500",
      frequency: "Weekly",
      nextExecution: "2 days, 14 hours",
      totalInvested: "$2,500",
      status: "active",
    },
    {
      id: 2,
      tokens: { BTC: 50, ETH: 50 },
      amount: "$1000",
      frequency: "Monthly",
      nextExecution: "12 days, 8 hours",
      totalInvested: "$5,000",
      status: "active",
    },
    {
      id: 3,
      tokens: { SOL: 100 },
      amount: "$200",
      frequency: "Daily",
      nextExecution: "Paused",
      totalInvested: "$1,200",
      status: "paused",
    },
  ]

  const handleAction = (action: string, sipId: number) => {
    toast.success(`SIP ${action} successfully`)
  }

  return (
    <div className="space-y-6">
      {sips.map((sip) => (
        <div key={sip.id} className="card">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold mb-2">SIP #{sip.id}</h3>
              <div className="flex items-center space-x-4 text-sm text-slate-400">
                <span>
                  {sip.amount} • {sip.frequency}
                </span>
                <span
                  className={`px-2 py-1 rounded ${
                    sip.status === "active" ? "bg-emerald-600/20 text-emerald-400" : "bg-yellow-600/20 text-yellow-400"
                  }`}
                >
                  {sip.status}
                </span>
              </div>
            </div>

            <div className="flex space-x-2 mt-4 lg:mt-0">
              {sip.status === "active" ? (
                <button
                  onClick={() => handleAction("paused", sip.id)}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <PauseIcon className="w-4 h-4" />
                  <span>Pause</span>
                </button>
              ) : (
                <button
                  onClick={() => handleAction("resumed", sip.id)}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <PlayIcon className="w-4 h-4" />
                  <span>Resume</span>
                </button>
              )}

              <button
                onClick={() => handleAction("funds withdrawn from", sip.id)}
                className="btn-secondary flex items-center space-x-2"
              >
                <ArrowDownTrayIcon className="w-4 h-4" />
                <span>Withdraw</span>
              </button>

              <button
                onClick={() => handleAction("cancelled", sip.id)}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
              >
                <XMarkIcon className="w-4 h-4" />
                <span>Cancel</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-medium mb-3">Token Breakdown</h4>
              <div className="space-y-2">
                {Object.entries(sip.tokens).map(([token, percentage]) => (
                  <div key={token} className="flex justify-between text-sm">
                    <span>{token}</span>
                    <span>{percentage}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">Investment Details</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Total Invested</span>
                  <span>{sip.totalInvested}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Frequency</span>
                  <span>{sip.frequency}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">Next Execution</h4>
              <p className="text-sm text-slate-400">{sip.nextExecution}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
