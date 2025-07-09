"use client"

import type React from "react"

import { useState } from "react"
import { TokenSelector } from "./token-selector"
import { AmountInput } from "./amount-input"
import { AllocationButtons } from "./allocation-buttons"
import { FrequencyPicker } from "./frequency-picker"
import toast from "react-hot-toast"

export function CreateSIPForm() {
  const [selectedTokens, setSelectedTokens] = useState<string[]>([])
  const [amount, setAmount] = useState("")
  const [stablecoin, setStablecoin] = useState("USDT")
  const [allocations, setAllocations] = useState<Record<string, number>>({})
  const [frequency, setFrequency] = useState("1 week")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (selectedTokens.length === 0) {
      toast.error("Please select at least one token")
      return
    }

    if (!amount || Number.parseFloat(amount) <= 0) {
      toast.error("Please enter a valid amount")
      return
    }

    // Mock submission
    toast.success("SIP created successfully!")
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-8">
      <TokenSelector selectedTokens={selectedTokens} onSelectionChange={setSelectedTokens} />

      <AmountInput
        amount={amount}
        stablecoin={stablecoin}
        onAmountChange={setAmount}
        onStablecoinChange={setStablecoin}
      />

      <AllocationButtons
        selectedTokens={selectedTokens}
        allocations={allocations}
        onAllocationsChange={setAllocations}
      />

      <FrequencyPicker frequency={frequency} onFrequencyChange={setFrequency} />

      <div className="border-t border-slate-700 pt-6">
        <div className="bg-slate-700 rounded-lg p-4 mb-6">
          <h3 className="font-medium mb-2">Wallet Source</h3>
          <button
            type="button"
            className="w-full bg-slate-600 hover:bg-slate-500 rounded-lg py-3 px-4 text-left transition-colors"
          >
            Wallet native
          </button>
        </div>

        <button type="submit" className="btn-primary w-full text-lg py-4">
          Buy
        </button>
      </div>
    </form>
  )
}
