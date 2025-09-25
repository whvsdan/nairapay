"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Plus, Minus, CreditCard, Banknote, Eye, EyeOff } from "lucide-react"
import Link from "next/link"
import { createBrowserClient } from "@supabase/ssr"

interface Wallet {
  id: string
  balance: number
  currency: string
}

export default function WalletPage() {
  const [wallet, setWallet] = useState<Wallet | null>(null)
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState(false)
  const [showBalance, setShowBalance] = useState(true)
  const [amount, setAmount] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const router = useRouter()

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  )

  useEffect(() => {
    fetchWallet()
  }, [])

  const fetchWallet = async () => {
    try {
      const response = await fetch("/api/wallet?currency=NGN")
      if (response.ok) {
        const data = await response.json()
        setWallet(data.wallet)
      }
    } catch (error) {
      console.error("Error fetching wallet:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleTransaction = async (type: "deposit" | "withdrawal") => {
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      setError("Please enter a valid amount")
      return
    }

    if (type === "withdrawal" && wallet && Number(amount) > wallet.balance) {
      setError("Insufficient balance for withdrawal")
      return
    }

    setProcessing(true)
    setError(null)
    setSuccess(null)

    try {
      const response = await fetch("/api/wallet", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: Number(amount),
          type: type,
          description: `Wallet ${type}`,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setSuccess(data.message)
        setAmount("")
        await fetchWallet() // Refresh wallet data
      } else {
        const errorData = await response.json()
        setError(errorData.error || "Transaction failed")
      }
    } catch (error) {
      setError("Transaction failed. Please try again.")
    } finally {
      setProcessing(false)
    }
  }

  const formattedBalance = wallet
    ? new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
      }).format(wallet.balance)
    : "₦0.00"

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading wallet...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold">Wallet Management</h1>
              <p className="text-muted-foreground">Add money or withdraw from your wallet</p>
            </div>
          </div>

          {/* Wallet Overview */}
          <Card className="nairapay-card text-white mb-8">
            <CardContent className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-gray-300 text-sm mb-2">Current Balance</p>
                  <div className="flex items-center space-x-3">
                    <p className="text-4xl font-bold">{showBalance ? formattedBalance : "••••••••"}</p>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setShowBalance(!showBalance)}
                      className="text-gray-300 hover:text-white h-8 w-8"
                    >
                      {showBalance ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-gray-300 text-sm">Currency</p>
                  <p className="text-xl font-semibold">Nigerian Naira (NGN)</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Transaction Tabs */}
          <Tabs defaultValue="deposit" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="deposit" className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Add Money
              </TabsTrigger>
              <TabsTrigger value="withdrawal" className="flex items-center gap-2">
                <Minus className="h-4 w-4" />
                Withdraw
              </TabsTrigger>
            </TabsList>

            <TabsContent value="deposit">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Add Money to Wallet
                  </CardTitle>
                  <CardDescription>Fund your NairaPay wallet using various payment methods</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="deposit-amount">Amount (NGN)</Label>
                    <Input
                      id="deposit-amount"
                      type="number"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      min="0"
                      step="0.01"
                      className="text-lg h-12"
                    />
                  </div>

                  {/* Quick Amount Buttons */}
                  <div className="grid grid-cols-4 gap-2">
                    {[1000, 5000, 10000, 50000].map((quickAmount) => (
                      <Button
                        key={quickAmount}
                        variant="outline"
                        size="sm"
                        onClick={() => setAmount(quickAmount.toString())}
                        className="bg-transparent"
                      >
                        ₦{quickAmount.toLocaleString()}
                      </Button>
                    ))}
                  </div>

                  {error && (
                    <div className="p-3 text-sm text-destructive-foreground bg-destructive/10 border border-destructive/20 rounded-md">
                      {error}
                    </div>
                  )}

                  {success && (
                    <div className="p-3 text-sm text-green-700 bg-green-50 border border-green-200 rounded-md dark:text-green-400 dark:bg-green-950 dark:border-green-800">
                      {success}
                    </div>
                  )}

                  <Button
                    onClick={() => handleTransaction("deposit")}
                    disabled={processing || !amount || Number(amount) <= 0}
                    className="w-full h-12 nairapay-gradient text-white hover:opacity-90"
                  >
                    {processing ? "Processing..." : `Add ₦${amount || "0"} to Wallet`}
                  </Button>

                  <div className="text-xs text-muted-foreground text-center">
                    * In a real application, this would integrate with payment providers like Paystack or Flutterwave
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="withdrawal">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Banknote className="h-5 w-5" />
                    Withdraw Money
                  </CardTitle>
                  <CardDescription>Withdraw funds from your NairaPay wallet to your bank account</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="withdrawal-amount">Amount (NGN)</Label>
                    <Input
                      id="withdrawal-amount"
                      type="number"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      min="0"
                      max={wallet?.balance || 0}
                      step="0.01"
                      className="text-lg h-12"
                    />
                    <p className="text-xs text-muted-foreground">Available balance: {formattedBalance}</p>
                  </div>

                  {/* Quick Amount Buttons */}
                  <div className="grid grid-cols-4 gap-2">
                    {[1000, 5000, 10000, wallet?.balance || 0].map((quickAmount, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        onClick={() => setAmount(quickAmount.toString())}
                        className="bg-transparent"
                        disabled={quickAmount > (wallet?.balance || 0)}
                      >
                        {index === 3 ? "All" : `₦${quickAmount.toLocaleString()}`}
                      </Button>
                    ))}
                  </div>

                  {error && (
                    <div className="p-3 text-sm text-destructive-foreground bg-destructive/10 border border-destructive/20 rounded-md">
                      {error}
                    </div>
                  )}

                  {success && (
                    <div className="p-3 text-sm text-green-700 bg-green-50 border border-green-200 rounded-md dark:text-green-400 dark:bg-green-950 dark:border-green-800">
                      {success}
                    </div>
                  )}

                  <Button
                    onClick={() => handleTransaction("withdrawal")}
                    disabled={processing || !amount || Number(amount) <= 0 || Number(amount) > (wallet?.balance || 0)}
                    className="w-full h-12 nairapay-gradient text-white hover:opacity-90"
                  >
                    {processing ? "Processing..." : `Withdraw ₦${amount || "0"}`}
                  </Button>

                  <div className="text-xs text-muted-foreground text-center">
                    * Withdrawals are processed within 24 hours to your registered bank account
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
