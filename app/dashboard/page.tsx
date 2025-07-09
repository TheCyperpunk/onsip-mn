import { WalletConnect } from "@/components/wallet/wallet-connect"
import { WalletSummary } from "@/components/dashboard/wallet-summary"
import { ActiveSIPs } from "@/components/dashboard/active-sips"
import { TransactionHistory } from "@/components/dashboard/transaction-history"

export default function Dashboard() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-slate-400">Manage your automated crypto investments</p>
      </div>

      <div className="mb-8">
        <WalletConnect />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2">
          <WalletSummary />
        </div>
        <div>
          <ActiveSIPs />
        </div>
      </div>

      <TransactionHistory />
    </div>
  )
}
