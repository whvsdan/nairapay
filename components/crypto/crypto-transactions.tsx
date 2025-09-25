"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, ArrowDownLeft, RefreshCw } from "lucide-react"

interface CryptoTransactionsProps {
  userId: string
}

export function CryptoTransactions({ userId }: CryptoTransactionsProps) {
  const mockTransactions = [
    {
      id: "1",
      type: "buy",
      cryptocurrency: "BTC",
      amount: 0.001,
      value: 89.42,
      status: "completed",
      timestamp: "2025-01-09T10:30:00Z",
      hash: "0x1234...5678",
    },
    {
      id: "2",
      type: "sell",
      cryptocurrency: "ETH",
      amount: 0.05,
      value: 162.04,
      status: "completed",
      timestamp: "2025-01-08T15:45:00Z",
      hash: "0x9876...5432",
    },
    {
      id: "3",
      type: "send",
      cryptocurrency: "USDT",
      amount: 50.0,
      value: 50.0,
      status: "pending",
      timestamp: "2025-01-08T09:15:00Z",
      hash: "0xabcd...efgh",
    },
  ]

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "buy":
        return <ArrowDownLeft className="h-4 w-4 text-green-600" />
      case "sell":
        return <ArrowUpRight className="h-4 w-4 text-red-600" />
      case "send":
        return <ArrowUpRight className="h-4 w-4 text-blue-600" />
      case "receive":
        return <ArrowDownLeft className="h-4 w-4 text-green-600" />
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
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-xl">Recent Crypto Transactions</CardTitle>
      </CardHeader>
      <CardContent>
        {mockTransactions.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No crypto transactions yet</p>
            <p className="text-sm text-muted-foreground mt-2">Your crypto activity will appear here</p>
          </div>
        ) : (
          <div className="space-y-4">
            {mockTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                    {getTransactionIcon(transaction.type)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <p className="font-medium text-sm capitalize">
                        {transaction.type} {transaction.cryptocurrency}
                      </p>
                      <Badge variant="secondary" className={`text-xs ${getStatusColor(transaction.status)}`}>
                        {transaction.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{formatDate(transaction.timestamp)}</p>
                    <p className="text-xs text-muted-foreground font-mono">
                      {transaction.hash.slice(0, 10)}...{transaction.hash.slice(-4)}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-sm">
                    {transaction.amount} {transaction.cryptocurrency}
                  </p>
                  <p className="text-xs text-muted-foreground">{formatCurrency(transaction.value)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
