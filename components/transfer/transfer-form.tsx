"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { createBrowserClient } from "@supabase/ssr"
import { Search, Send, Eye, EyeOff } from "lucide-react"
import { useRouter } from "next/navigation"

interface TransferFormProps {
  wallet: any
  currentUser: any
}

export function TransferForm({ wallet, currentUser }: TransferFormProps) {
  const [userTag, setUserTag] = useState("")
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")
  const [recipient, setRecipient] = useState<any>(null)
  const [isSearching, setIsSearching] = useState(false)
  const [isTransferring, setIsTransferring] = useState(false)
  const [showBalance, setShowBalance] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const router = useRouter()
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  )

  const balance = wallet?.balance || 0
  const formattedBalance = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
  }).format(balance)

  const searchUser = async () => {
    if (!userTag.trim()) return

    setIsSearching(true)
    setError(null)
    setRecipient(null)

    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("id, full_name, user_tag, avatar_url")
        .eq("user_tag", userTag.trim())
        .single()

      if (error || !data) {
        setError("User not found. Please check the user tag and try again.")
        return
      }

      if (data.id === currentUser.id) {
        setError("You cannot send money to yourself.")
        return
      }

      setRecipient(data)
    } catch (err) {
      setError("Failed to search for user. Please try again.")
    } finally {
      setIsSearching(false)
    }
  }

  const handleTransfer = async () => {
    if (!recipient || !amount || !userTag) {
      setError("Please fill in all required fields.")
      return
    }

    const transferAmount = Number.parseFloat(amount)
    if (isNaN(transferAmount) || transferAmount <= 0) {
      setError("Please enter a valid amount.")
      return
    }

    if (transferAmount > balance) {
      setError("Insufficient balance for this transfer.")
      return
    }

    setIsTransferring(true)
    setError(null)
    setSuccess(null)

    try {
      const response = await fetch("/api/transfer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: transferAmount,
          recipient_tag: recipient.user_tag,
          description: description.trim() || null,
          currency: "NGN",
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setSuccess(data.message)

        // Reset form
        setUserTag("")
        setAmount("")
        setDescription("")
        setRecipient(null)

        // Refresh the page after a short delay
        setTimeout(() => {
          router.refresh()
        }, 2000)
      } else {
        const errorData = await response.json()
        setError(errorData.error || "Transfer failed")
      }
    } catch (err) {
      setError("Transfer failed. Please try again.")
      console.error("Transfer error:", err)
    } finally {
      setIsTransferring(false)
    }
  }

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-2xl">Send Money</CardTitle>
        <div className="flex items-center justify-between pt-4">
          <div>
            <p className="text-sm text-muted-foreground">Available Balance</p>
            <div className="flex items-center space-x-2">
              <p className="text-2xl font-bold text-foreground">{showBalance ? formattedBalance : "••••••••"}</p>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowBalance(!showBalance)}
                className="h-6 w-6 text-muted-foreground hover:text-foreground"
              >
                {showBalance ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* User Search */}
        <div className="space-y-2">
          <Label htmlFor="userTag">Recipient User Tag</Label>
          <div className="flex space-x-2">
            <Input
              id="userTag"
              placeholder="@username"
              value={userTag}
              onChange={(e) => {
                setUserTag(e.target.value)
                setRecipient(null)
                setError(null)
              }}
              className="flex-1"
            />
            <Button
              onClick={searchUser}
              disabled={isSearching || !userTag.trim()}
              variant="outline"
              className="bg-transparent"
            >
              {isSearching ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              ) : (
                <Search className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Recipient Display */}
        {recipient && (
          <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
            <div className="flex items-center space-x-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src={recipient.avatar_url || "/placeholder.svg"} />
                <AvatarFallback className="bg-primary/10 text-primary">
                  {recipient.full_name?.[0] || "U"}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-foreground">{recipient.full_name}</p>
                <p className="text-sm text-primary">{recipient.user_tag}</p>
              </div>
            </div>
          </div>
        )}

        {/* Amount Input */}
        <div className="space-y-2">
          <Label htmlFor="amount">Amount (NGN)</Label>
          <Input
            id="amount"
            type="number"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="0"
            step="0.01"
            className="text-lg"
          />
          {amount && !isNaN(Number.parseFloat(amount)) && (
            <p className="text-sm text-muted-foreground">
              You will send{" "}
              {new Intl.NumberFormat("en-NG", {
                style: "currency",
                currency: "NGN",
              }).format(Number.parseFloat(amount))}
            </p>
          )}
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label htmlFor="description">Description (Optional)</Label>
          <Textarea
            id="description"
            placeholder="What's this for?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
          />
        </div>

        {/* Error/Success Messages */}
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

        {/* Transfer Button */}
        <Button
          onClick={handleTransfer}
          disabled={!recipient || !amount || isTransferring || Number.parseFloat(amount) > balance}
          className="w-full h-12 nairapay-gradient text-white hover:opacity-90"
        >
          {isTransferring ? (
            <div className="flex items-center space-x-2">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              <span>Processing Transfer...</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Send className="h-4 w-4" />
              <span>Send Money</span>
            </div>
          )}
        </Button>

        {/* Quick Amount Buttons */}
        <div className="grid grid-cols-4 gap-2">
          {[1000, 5000, 10000, 20000].map((quickAmount) => (
            <Button
              key={quickAmount}
              variant="outline"
              size="sm"
              onClick={() => setAmount(quickAmount.toString())}
              className="bg-transparent"
              disabled={quickAmount > balance}
            >
              ₦{quickAmount.toLocaleString()}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
