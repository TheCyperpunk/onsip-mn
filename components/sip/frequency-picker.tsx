"use client"

interface FrequencyPickerProps {
  frequency: string
  onFrequencyChange: (frequency: string) => void
}

export function FrequencyPicker({ frequency, onFrequencyChange }: FrequencyPickerProps) {
  const frequencies = ["1 day", "1 week", "1 month", "custom"]

  return (
    <div>
      <h3 className="text-lg font-medium mb-4">Frequency</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {frequencies.map((freq) => (
          <button
            key={freq}
            type="button"
            onClick={() => onFrequencyChange(freq)}
            className={`py-3 px-4 rounded-lg border-2 transition-all ${
              frequency === freq ? "border-indigo-500 bg-indigo-500/10" : "border-slate-600 hover:border-slate-500"
            }`}
          >
            {freq}
          </button>
        ))}
      </div>
    </div>
  )
}
