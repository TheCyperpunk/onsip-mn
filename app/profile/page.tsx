import { ProfileHeader } from "@/components/profile/profile-header"
import { CurrentPosition } from "@/components/profile/current-position"
import { TransactionTable } from "@/components/profile/transaction-table"

export default function Profile() {
  return (
    <div className="container mx-auto px-4 py-8">
      <ProfileHeader />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <CurrentPosition />
      </div>

      <TransactionTable />
    </div>
  )
}
