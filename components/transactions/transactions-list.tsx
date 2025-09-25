"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowUpRight, ArrowDownLeft, CreditCard, Download, RefreshCw } from "lucide-react"

interface TransactionsListProps {
  transactions: any[]
  currentUserId: string
}

export function TransactionsList({ transactions, currentUserId }: TransactionsListProps) {
  const [filter, setFilter] = useState("all")

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getTransactionType = (transaction: any) => {
    if (transaction.transaction_type === "transfer") {
      return transaction.sender_id === currentUserId ? "sent" : "received"
    }
    return transaction.transaction_type
  }

  const getOtherParty = (transaction: any) => {
    if (transaction.transaction_type === "transfer") {
      return transaction.sender_id === currentUserId ? transaction.receiver : transaction.sender
    }
    return null
  }

  const getTransactionIcon = (transaction: any) => {
    const type = getTransactionType(transaction)
    switch (type) {
      case "sent":
        return <ArrowUpRight className="h-4 w-4 text-blue-600" />
      case "received":
        return <ArrowDownLeft className="h-4 w-4 text-green-600" />
      case "deposit":
        return <Download className="h-4 w-4 text-green-600" />
      case "withdrawal":
        return <ArrowUpRight className="h-4 w-4 text-red-600" />
      case "crypto_buy":
        return <CreditCard className="h-4 w-4 text-purple-600" />
      case "crypto_sell":
        return <CreditCard className="h-4 w-4 text-orange-600" />
      default:
        return <RefreshCw className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "failed":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      case "cancelled":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  const getTransactionTitle = (transaction: any) => {
    const type = getTransactionType(transaction)
    const otherParty = getOtherParty(transaction)

    switch (type) {
      case "sent":
        return `Transfer to ${otherParty?.full_name || "Unknown"}`
      case "received":
        return `Transfer from ${otherParty?.full_name || "Unknown"}`
      case "deposit":
        return "Money Added"
      case "withdrawal":
        return "Money Withdrawn"
      case "crypto_buy":
        return "Crypto Purchase"
      case "crypto_sell":
        return "Crypto Sale"
      default:
        return "Transaction"
    }
  }

  const isPositiveTransaction = (transaction: any) => {
    const type = getTransactionType(transaction)
    return type === "received" || type === "deposit" || type === "crypto_sell"
  }

  const filteredTransactions = transactions.filter((transaction) => {
    if (filter === "all") return true
    if (filter === "transfers") return transaction.transaction_type === "transfer"
    if (filter === "crypto") return transaction.transaction_type.includes("crypto")
    return transaction.transaction_type === filter
  })

  return (
    <Card className="border-border/50">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl">All Transactions</CardTitle>
          <div className="flex space-x-2">
            {["all", "transfers", "crypto", "deposit", "withdrawal"].map((filterType) => (
              <Button
                key={filterType}
                variant={filter === filterType ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(filterType)}
                className={filter !== filterType ? "bg-transparent" : ""}
              >
                {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {filteredTransactions.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No transactions found</p>
            <p className="text-sm text-muted-foreground mt-2">
              {filter === "all" ? "Your transaction history will appear here" : `No ${filter} transactions yet`}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredTransactions.map((transaction) => {
              const otherParty = getOtherParty(transaction)
              const isPositive = isPositiveTransaction(transaction)

              return (
                <div
                  key={transaction.id}
                  className="flex items-center space-x-4 p-4 rounded-lg hover:bg-muted/50 transition-colors border border-border/30"
                >
                  <div className="relative">
                    {otherParty ? (
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={otherParty?.avatar_url || "/placeholder.svg"} />
                        <AvatarFallback className="bg-muted">{otherParty?.full_name?.[0] || "U"}</AvatarFallback>
                      </Avatar>
                    ) : (
                      <div className="h-12 w-12 bg-muted rounded-full flex items-center justify-center">
                        {getTransactionIcon(transaction)}
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-foreground">{getTransactionTitle(transaction)}</p>
                        <p className="text-sm text-muted-foreground">
                          {otherParty?.user_tag && `${otherParty.user_tag} • `}
                          {formatDate(transaction.created_at)}
                        </p>
                        <p className="text-xs text-muted-foreground font-mono mt-1">Ref: {transaction.reference_id}</p>
                      </div>
                      <div className="text-right">
                        <p className={`font-semibold text-lg ${isPositive ? "text-green-600" : "text-foreground"}`}>
                          {isPositive ? "+" : "-"}
                          {formatAmount(transaction.amount)}
                        </p>
                        <Badge variant="secondary" className={`text-xs ${getStatusColor(transaction.status)}`}>
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                    {transaction.description && (
                      <p className="text-sm text-muted-foreground mt-2 p-2 bg-muted/30 rounded">
                        {transaction.description}
                      </p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
