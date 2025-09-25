import { createServerClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const supabase = await createServerClient()

    // Get current user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get user crypto wallets
    const { data: cryptoWallets, error } = await supabase
      .from("crypto_wallets")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })

    if (error) {
      return NextResponse.json({ error: "Failed to fetch crypto wallets" }, { status: 500 })
    }

    return NextResponse.json({ cryptoWallets })
  } catch (error) {
    console.error("Crypto wallets fetch error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerClient()
    const { cryptocurrency, amount, type, price_per_unit } = await request.json()

    // Get current user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get or create crypto wallet
    let { data: cryptoWallet, error: walletError } = await supabase
      .from("crypto_wallets")
      .select("*")
      .eq("user_id", user.id)
      .eq("cryptocurrency", cryptocurrency)
      .single()

    if (walletError && walletError.code === "PGRST116") {
      // Create new crypto wallet if it doesn't exist
      const { data: newWallet, error: createError } = await supabase
        .from("crypto_wallets")
        .insert({
          user_id: user.id,
          cryptocurrency: cryptocurrency,
          balance: 0,
          wallet_address: `${cryptocurrency.toLowerCase()}_${user.id}_${Date.now()}`,
        })
        .select()
        .single()

      if (createError) {
        return NextResponse.json({ error: "Failed to create crypto wallet" }, { status: 500 })
      }
      cryptoWallet = newWallet
    }

    // Update crypto wallet balance
    const newBalance = type === "buy" ? cryptoWallet.balance + amount : cryptoWallet.balance - amount

    if (newBalance < 0) {
      return NextResponse.json({ error: "Insufficient crypto balance" }, { status: 400 })
    }

    const { error: updateError } = await supabase
      .from("crypto_wallets")
      .update({ balance: newBalance })
      .eq("id", cryptoWallet.id)

    if (updateError) {
      return NextResponse.json({ error: "Failed to update crypto wallet" }, { status: 500 })
    }

    // Create transaction record
    const { data: transaction, error: transactionError } = await supabase
      .from("transactions")
      .insert({
        sender_id: type === "sell" ? user.id : null,
        recipient_id: type === "buy" ? user.id : null,
        amount: amount * price_per_unit,
        currency: "NGN",
        description: `${type.toUpperCase()} ${amount} ${cryptocurrency}`,
        status: "completed",
        type: `crypto_${type}`,
      })
      .select()
      .single()

    if (transactionError) {
      return NextResponse.json({ error: "Transaction record failed" }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      transaction,
      message: `Successfully ${type === "buy" ? "bought" : "sold"} ${amount} ${cryptocurrency}`,
    })
  } catch (error) {
    console.error("Crypto transaction error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
