import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-slate-800 border-t border-slate-700 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4 text-indigo-400">OnChain SIP</h3>
            <p className="text-slate-400 text-sm">Automated crypto investment platform on BNB Chain</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4">Resources</h4>
            <div className="space-y-2">
              <Link href="#" className="block text-slate-400 hover:text-white text-sm">
                GitHub
              </Link>
              <Link href="#" className="block text-slate-400 hover:text-white text-sm">
                BNB Testnet Explorer
              </Link>
              <Link href="#" className="block text-slate-400 hover:text-white text-sm">
                FAQs
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4">Legal</h4>
            <div className="space-y-2">
              <Link href="#" className="block text-slate-400 hover:text-white text-sm">
                Terms of Service
              </Link>
              <Link href="#" className="block text-slate-400 hover:text-white text-sm">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-8 text-center">
          <p className="text-slate-400 text-sm">© 2024 OnChain SIP. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
