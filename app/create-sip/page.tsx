import { CreateSIPForm } from "@/components/sip/create-sip-form"

export default function CreateSIP() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">Create SIP</h1>
          <p className="text-slate-400">Set up your automated crypto investment plan</p>
        </div>

        <CreateSIPForm />
      </div>
    </div>
  )
}
