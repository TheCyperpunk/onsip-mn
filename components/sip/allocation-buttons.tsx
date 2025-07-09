"use client"

interface AllocationButtonsProps {
  selectedTokens: string[]
  allocations: Record<string, number>
  onAllocationsChange: (allocations: Record<string, number>) => void
}

export function AllocationButtons({ selectedTokens, allocations, onAllocationsChange }: AllocationButtonsProps) {
  const quickAllocations = [25, 50, 75, 100]

  const setQuickAllocation = (percentage: number) => {
    if (selectedTokens.length === 0) return

    const equalShare = Math.floor(percentage / selectedTokens.length)
    const newAllocations: Record<string, number> = {}

    selectedTokens.forEach((token) => {
      newAllocations[token] = equalShare
    })

    onAllocationsChange(newAllocations)
  }

  return (
    <div>
      <h3 className="text-lg font-medium mb-4">Allocation</h3>

      <div className="grid grid-cols-4 gap-3 mb-6">
        {quickAllocations.map((percentage) => (
          <button
            key={percentage}
            type="button"
            onClick={() => setQuickAllocation(percentage)}
            className="btn-secondary py-3"
          >
            {percentage}%
          </button>
        ))}
      </div>

      {selectedTokens.length > 0 && (
        <div className="space-y-3">
          {selectedTokens.map((token) => (
            <div key={token} className="flex items-center justify-between">
              <span className="font-medium">{token}</span>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  value={allocations[token] || 0}
                  onChange={(e) =>
                    onAllocationsChange({
                      ...allocations,
                      [token]: Number.parseInt(e.target.value) || 0,
                    })
                  }
                  className="input-field w-20 text-center"
                  min="0"
                  max="100"
                />
                <span className="text-slate-400">%</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
