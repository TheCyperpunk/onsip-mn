export function ProfileHeader() {
  return (
    <div className="mb-8">
      <h1 className="text-3xl font-bold mb-4">Profile</h1>
      <div className="card">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center">
            <span className="text-xl font-bold">0x</span>
          </div>
          <div>
            <h2 className="text-xl font-semibold">Wallet Address</h2>
            <p className="text-slate-400 font-mono">0x1234567890abcdef1234567890abcdef12345678</p>
          </div>
        </div>
      </div>
    </div>
  )
}
