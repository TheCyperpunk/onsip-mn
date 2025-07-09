import { ManageSIPs } from "@/components/sip/manage-sips"

export default function ManageSIP() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Manage SIPs</h1>
        <p className="text-slate-400">Control your active investment plans</p>
      </div>

      <ManageSIPs />
    </div>
  )
}
