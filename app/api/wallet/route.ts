import { createServerClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const supabase = await createServerClient()
    const { searchParams } = new URL(request.url)
    const currency = searchParams.get("currency") || "NGN"

    // Get current user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get user wallet
    const { data: wallet, error } = await supabase
      .from("wallets")
      .select("*")
      .eq("user_id", user.id)
      .eq("currency", currency)
      .single()

    if (error) {
      return NextResponse.json({ error: "Wallet not found" }, { status: 404 })
    }

    return NextResponse.json({ wallet })
  } catch (error) {
    console.error("Wallet fetch error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerClient()
    const { amount, type, description } = await request.json()

    // Get current user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Create transaction for wallet funding/withdrawal
    const { data: transaction, error } = await supabase
      .from("transactions")
      .insert({
        sender_id: type === "deposit" ? null : user.id,
        recipient_id: type === "deposit" ? user.id : null,
        amount: amount,
        currency: "NGN",
        description: description || `Wallet ${type}`,
        status: "completed",
        type: type,
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: "Transaction failed" }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      transaction,
      message: `Wallet ${type} successful`,
    })
  } catch (error) {
    console.error("Wallet transaction error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
