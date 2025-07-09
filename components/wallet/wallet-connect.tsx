"use client"

import { useState } from "react"
import { WalletIcon } from "@heroicons/react/24/outline"

export function WalletConnect() {
  const [isConnected, setIsConnected] = useState(false)
  const [address, setAddress] = useState("")

  const connectWallet = async () => {
    // Mock wallet connection
    setIsConnected(true)
    setAddress("0x1234...5678")
  }

  const disconnectWallet = () => {
    setIsConnected(false)
    setAddress("")
  }

  if (isConnected) {
    return (
      <div className="card flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center">
            <WalletIcon className="w-5 h-5" />
          </div>
          <div>
            <p className="font-medium">Wallet Connected</p>
            <p className="text-slate-400 text-sm">{address}</p>
          </div>
        </div>
        <button onClick={disconnectWallet} className="btn-secondary">
          Disconnect
        </button>
      </div>
    )
  }

  return (
    <div className="card text-center">
      <WalletIcon className="w-16 h-16 text-slate-400 mx-auto mb-4" />
      <h3 className="text-lg font-semibold mb-2">Connect Your Wallet</h3>
      <p className="text-slate-400 mb-6">Connect your wallet to start creating SIP plans</p>
      <button onClick={connectWallet} className="btn-primary">
        Connect Wallet
      </button>
    </div>
  )
}
