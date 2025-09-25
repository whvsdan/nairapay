import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { WalletOverview } from "@/components/dashboard/wallet-overview"
import { RecentTransactions } from "@/components/dashboard/recent-transactions"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { CryptoPortfolio } from "@/components/dashboard/crypto-portfolio"

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  // Fetch user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  // Fetch wallet balance
  const { data: wallet } = await supabase
    .from("wallets")
    .select("*")
    .eq("user_id", data.user.id)
    .eq("currency", "NGN")
    .single()

  // Fetch recent transactions
  const { data: transactions } = await supabase
    .from("transactions")
    .select(`
      *,
      sender:sender_id(full_name, user_tag),
      receiver:receiver_id(full_name, user_tag)
    `)
    .or(`sender_id.eq.${data.user.id},receiver_id.eq.${data.user.id}`)
    .order("created_at", { ascending: false })
    .limit(5)

  // Fetch crypto wallets
  const { data: cryptoWallets } = await supabase.from("crypto_wallets").select("*").eq("user_id", data.user.id)

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader user={data.user} profile={profile} />

      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <WalletOverview wallet={wallet} />
            <RecentTransactions transactions={transactions || []} currentUserId={data.user.id} />
          </div>

          <div className="space-y-8">
            <QuickActions />
            <CryptoPortfolio cryptoWallets={cryptoWallets || []} />
          </div>
        </div>
      </main>
    </div>
  )
}
