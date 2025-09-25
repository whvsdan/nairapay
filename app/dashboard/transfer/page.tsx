import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { TransferForm } from "@/components/transfer/transfer-form"
import { TransferHistory } from "@/components/transfer/transfer-history"

export default async function TransferPage() {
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

  // Fetch recent transfers
  const { data: transfers } = await supabase
    .from("transactions")
    .select(`
      *,
      sender:sender_id(full_name, user_tag),
      receiver:receiver_id(full_name, user_tag)
    `)
    .eq("transaction_type", "transfer")
    .or(`sender_id.eq.${data.user.id},receiver_id.eq.${data.user.id}`)
    .order("created_at", { ascending: false })
    .limit(10)

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader user={data.user} profile={profile} />

      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Send Money</h1>
            <p className="text-muted-foreground mt-2">Transfer money using user tags</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <TransferForm wallet={wallet} currentUser={data.user} />
          </div>
          <div>
            <TransferHistory transfers={transfers || []} currentUserId={data.user.id} />
          </div>
        </div>
      </main>
    </div>
  )
}
