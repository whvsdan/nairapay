import { createServerClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerClient()
    const { amount, recipient_tag, description, currency = "NGN" } = await request.json()

    // Get current user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get sender profile
    const { data: senderProfile, error: senderError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single()

    if (senderError || !senderProfile) {
      return NextResponse.json({ error: "Sender profile not found" }, { status: 404 })
    }

    // Get recipient profile by user_tag
    const { data: recipientProfile, error: recipientError } = await supabase
      .from("profiles")
      .select("*")
      .eq("user_tag", recipient_tag)
      .single()

    if (recipientError || !recipientProfile) {
      return NextResponse.json({ error: "Recipient not found" }, { status: 404 })
    }

    // Check if sender has sufficient balance
    const { data: senderWallet, error: walletError } = await supabase
      .from("wallets")
      .select("*")
      .eq("user_id", user.id)
      .eq("currency", currency)
      .single()

    if (walletError || !senderWallet || senderWallet.balance < amount) {
      return NextResponse.json({ error: "Insufficient balance" }, { status: 400 })
    }

    // Create transaction record
    const { data: transaction, error: transactionError } = await supabase
      .from("transactions")
      .insert({
        sender_id: user.id,
        recipient_id: recipientProfile.id,
        amount: amount,
        currency: currency,
        description: description,
        status: "completed",
        type: "transfer",
      })
      .select()
      .single()

    if (transactionError) {
      return NextResponse.json({ error: "Transaction failed" }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      transaction,
      message: `Successfully sent ${currency} ${amount.toLocaleString()} to @${recipient_tag}`,
    })
  } catch (error) {
    console.error("Transfer error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
