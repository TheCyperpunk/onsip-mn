import { Hero } from "@/components/home/hero"
import { Features } from "@/components/home/features"
import { SupportedTokens } from "@/components/home/supported-tokens"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Features />
      <SupportedTokens />
    </div>
  )
}
