import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { TransactionsList } from "@/components/transactions/transactions-list"
import { TransactionFilters } from "@/components/transactions/transaction-filters"

export default async function TransactionsPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  // Fetch user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  // Fetch all transactions
  const { data: transactions } = await supabase
    .from("transactions")
    .select(`
      *,
      sender:sender_id(full_name, user_tag, avatar_url),
      receiver:receiver_id(full_name, user_tag, avatar_url)
    `)
    .or(`sender_id.eq.${data.user.id},receiver_id.eq.${data.user.id}`)
    .order("created_at", { ascending: false })

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader user={data.user} profile={profile} />

      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Transaction History</h1>
            <p className="text-muted-foreground mt-2">View all your financial activity</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <TransactionFilters />
          </div>
          <div className="lg:col-span-3">
            <TransactionsList transactions={transactions || []} currentUserId={data.user.id} />
          </div>
        </div>
      </main>
    </div>
  )
}
