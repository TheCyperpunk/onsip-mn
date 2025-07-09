"use client"

import { ChevronDownIcon } from "@heroicons/react/24/outline"

interface AmountInputProps {
  amount: string
  stablecoin: string
  onAmountChange: (amount: string) => void
  onStablecoinChange: (stablecoin: string) => void
}

export function AmountInput({ amount, stablecoin, onAmountChange, onStablecoinChange }: AmountInputProps) {
  return (
    <div>
      <h3 className="text-lg font-medium mb-4">Deposit Amount</h3>
      <div className="flex gap-4">
        <div className="flex-1">
          <input
            type="number"
            value={amount}
            onChange={(e) => onAmountChange(e.target.value)}
            placeholder="0.00"
            className="input-field w-full text-2xl"
          />
        </div>
        <div className="relative">
          <select
            value={stablecoin}
            onChange={(e) => onStablecoinChange(e.target.value)}
            className="input-field pr-10 appearance-none cursor-pointer"
          >
            <option value="USDT">USDT</option>
            <option value="BUSD">BUSD</option>
            <option value="USDC">USDC</option>
          </select>
          <ChevronDownIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
        </div>
      </div>
    </div>
  )
}
