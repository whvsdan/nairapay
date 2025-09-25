import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { CryptoOverview } from "@/components/crypto/crypto-overview"
import { CryptoWallets } from "@/components/crypto/crypto-wallets"
import { CryptoTransactions } from "@/components/crypto/crypto-transactions"
import { CryptoMarket } from "@/components/crypto/crypto-market"

export default async function CryptoPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  // Fetch user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  // Fetch crypto wallets
  const { data: cryptoWallets } = await supabase.from("crypto_wallets").select("*").eq("user_id", data.user.id)

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader user={data.user} profile={profile} />

      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Crypto Wallet</h1>
            <p className="text-muted-foreground mt-2">Manage your cryptocurrency portfolio</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <CryptoOverview cryptoWallets={cryptoWallets || []} />
            <CryptoWallets cryptoWallets={cryptoWallets || []} userId={data.user.id} />
          </div>

          <div className="space-y-8">
            <CryptoMarket />
            <CryptoTransactions userId={data.user.id} />
          </div>
        </div>
      </main>
    </div>
  )
}
